import asyncHandler from "../../utils/asyncHandler.utils.js";
import ApiError      from "../../utils/errorHandler.utils.js";
import Order         from "../../models/oder.model.js";
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../../services/payment.service.js";

// ─── POST /api/orders/v1/create ───────────────────────────────────────────────
// Body: { items, totalAmount, shippingAddress, currency? }
export const createOrder = asyncHandler(async (req, res) => {
  const { items, totalAmount, shippingAddress, currency = "INR" } = req.body;

  if (!items?.length)    throw new ApiError(400, "Order must contain at least one item");
  if (!totalAmount)      throw new ApiError(400, "totalAmount is required");
  if (!shippingAddress)  throw new ApiError(400, "shippingAddress is required");

  // 1 — Create a Razorpay order (amount must be ≥ ₹1)
  // Receipt must be ≤ 40 chars — use short timestamp + last 6 chars of user id
  const shortId  = String(req.user.id).slice(-6);
  const shortTs  = Date.now().toString().slice(-10);
  const receipt  = `rcpt_${shortTs}_${shortId}`;
  const rzpOrder = await createRazorpayOrder(totalAmount, currency, receipt);

  // 2 — Persist the order in MongoDB with status = pending
  const order = await Order.create({
    user:            req.user.id,
    items,
    totalAmount,
    shippingAddress,
    razorpayOrderId: rzpOrder.id,
    paymentStatus:   "pending",
    orderStatus:     "processing",
  });

  res.status(201).json({
    success: true,
    message: "Order created",
    order: {
      _id:            order._id,
      razorpayOrderId: rzpOrder.id,
      amount:         rzpOrder.amount,   // in paise
      currency:       rzpOrder.currency,
      key:            process.env.PAYMENT_API_KEY, // sent to frontend to open checkout
    },
  });
});

// ─── POST /api/orders/v1/verify-payment ───────────────────────────────────────
// Body: { razorpayOrderId, razorpayPaymentId, razorpaySignature }
export const verifyPayment = asyncHandler(async (req, res) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    throw new ApiError(400, "razorpayOrderId, razorpayPaymentId and razorpaySignature are required");
  }

  // 1 — Verify HMAC signature
  const isValid = verifyRazorpayPayment(razorpayOrderId, razorpayPaymentId, razorpaySignature);
  if (!isValid) throw new ApiError(400, "Payment verification failed — invalid signature");

  // 2 — Update order in DB
  const order = await Order.findOneAndUpdate(
    { razorpayOrderId },
    {
      razorpayPaymentId,
      paymentStatus: "completed",
      orderStatus:   "processing",
    },
    { new: true }
  );

  if (!order) throw new ApiError(404, "Order not found for this Razorpay order ID");

  res.status(200).json({
    success: true,
    message: "Payment verified successfully",
    order,
  });
});

// ─── GET /api/orders/v1/my-orders ─────────────────────────────────────────────
export const getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, orders });
});

// ─── GET /api/orders/v1/all  (admin) ──────────────────────────────────────────
export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate("user", "username email").sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: orders.length, orders });
});

// ─── GET /api/orders/v1/:id ───────────────────────────────────────────────────
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "username email");
  if (!order) throw new ApiError(404, "Order not found");
  res.status(200).json({ success: true, order });
});

// ─── PUT /api/orders/v1/status/:id ───────────────────────────────────────────
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus } = req.body;
  const allowed = ["processing", "shipped", "delivered", "cancelled"];
  if (!allowed.includes(orderStatus)) {
    throw new ApiError(400, `orderStatus must be one of: ${allowed.join(", ")}`);
  }
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus },
    { new: true }
  );
  if (!order) throw new ApiError(404, "Order not found");
  res.status(200).json({ success: true, message: "Order status updated", order });
});

// ─── DELETE /api/orders/v1/delete/:id ────────────────────────────────────────
export const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndDelete(req.params.id);
  if (!order) throw new ApiError(404, "Order not found");
  res.status(200).json({ success: true, message: "Order deleted" });
});
