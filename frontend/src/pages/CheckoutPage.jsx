import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItems, selectCartTotal, clearCart } from "../store/cartSlice";

const API_BASE = "http://localhost:3000"; // change to your deployed URL in production

// ─── helpers ─────────────────────────────────────────────────────────────────

function Icon({ d, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function getAuthToken() {
  // Read the JWT stored after login — adjust key name if yours differs
  return localStorage.getItem("token") ?? sessionStorage.getItem("token") ?? "";
}

// ─── Step indicator ───────────────────────────────────────────────────────────
function Steps({ current }) {
  const steps = ["Shipping", "Payment", "Review"];
  return (
    <ol className="flex items-center gap-0 mb-10">
      {steps.map((label, i) => {
        const idx    = i + 1;
        const done   = idx < current;
        const active = idx === current;
        return (
          <li key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors
                ${done   ? "bg-indigo-600 border-indigo-600 text-white"       : ""}
                ${active ? "bg-white      border-indigo-600 text-indigo-600"  : ""}
                ${!done && !active ? "bg-white border-gray-200 text-gray-400" : ""}
              `}>
                {done ? "✓" : idx}
              </div>
              <span className={`text-[11px] font-semibold ${active ? "text-indigo-600" : done ? "text-indigo-400" : "text-gray-400"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 mb-5 ${done ? "bg-indigo-400" : "bg-gray-200"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

// ─── Input field ──────────────────────────────────────────────────────────────
function Field({ label, id, type = "text", placeholder, value, onChange, required, colSpan = "" }) {
  return (
    <div className={colSpan}>
      <label htmlFor={id} className="block text-xs font-semibold text-gray-600 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        id={id} type={type} placeholder={placeholder}
        value={value} onChange={(e) => onChange(e.target.value)} required={required}
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition placeholder-gray-400"
      />
    </div>
  );
}

// ─── Order summary sidebar ────────────────────────────────────────────────────
function OrderSummary({ items, subtotal }) {
  const tax   = subtotal * 0.1;
  const total = subtotal + tax;
  const count = items.reduce((s, i) => s + i.quantity, 0);
  return (
    <aside className="lg:w-80 flex-shrink-0">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
        <h2 className="text-sm font-bold text-gray-900 mb-4">
          Order Summary <span className="font-normal text-gray-400 text-xs">({count} items)</span>
        </h2>
        <ul className="flex flex-col gap-3 mb-5 max-h-60 overflow-y-auto pr-1">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-800 line-clamp-1">{item.title}</p>
                <p className="text-[10px] text-gray-400">qty {item.quantity}</p>
              </div>
              <p className="text-xs font-bold text-gray-900 flex-shrink-0">
                ₹{(item.finalPrice * item.quantity).toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-100 pt-4 flex flex-col gap-2 text-sm text-gray-500">
          <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-gray-800">₹{subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span className="text-green-600 font-semibold">Free</span></div>
          <div className="flex justify-between"><span>Tax (10%)</span><span className="font-semibold text-gray-800">₹{tax.toFixed(2)}</span></div>
          <div className="flex justify-between pt-3 border-t border-gray-100">
            <span className="font-bold text-gray-900">Total</span>
            <span className="text-lg font-extrabold text-indigo-600">₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Step 1 — Shipping ────────────────────────────────────────────────────────
function ShippingForm({ data, setData, onNext }) {
  const set = (key) => (val) => setData((d) => ({ ...d, [key]: val }));
  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext(); }} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-5">Shipping Information</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="First Name" id="fname" placeholder="John"     value={data.firstName} onChange={set("firstName")} required />
        <Field label="Last Name"  id="lname" placeholder="Doe"      value={data.lastName}  onChange={set("lastName")}  required />
        <Field label="Email"      id="email" type="email" placeholder="john@example.com" value={data.email}   onChange={set("email")}   required colSpan="sm:col-span-2" />
        <Field label="Phone"      id="phone" type="tel"  placeholder="+91 98765 43210"   value={data.phone}   onChange={set("phone")}   required colSpan="sm:col-span-2" />
        <Field label="Address"    id="addr"  placeholder="123 Main Street"               value={data.address} onChange={set("address")} required colSpan="sm:col-span-2" />
        <Field label="City"       id="city"  placeholder="New Delhi" value={data.city}    onChange={set("city")}    required />
        <Field label="State"      id="state" placeholder="Delhi"     value={data.state}   onChange={set("state")}   required />
        <Field label="PIN Code"   id="pin"   placeholder="110001"    value={data.pin}     onChange={set("pin")}     required />
        <Field label="Country"    id="country" placeholder="India"   value={data.country} onChange={set("country")} required />
      </div>
      <div className="mt-6">
        <p className="text-xs font-semibold text-gray-600 mb-3">Shipping Method</p>
        <div className="flex flex-col gap-2">
          {[
            { id: "standard",  label: "Standard Delivery", sub: "5–7 business days", price: "Free" },
            { id: "express",   label: "Express Delivery",  sub: "2–3 business days", price: "₹399" },
            { id: "overnight", label: "Overnight Delivery",sub: "Next business day",  price: "₹999" },
          ].map((opt) => (
            <label key={opt.id} className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors
              ${data.shipping === opt.id ? "border-indigo-400 bg-indigo-50" : "border-gray-200 bg-gray-50 hover:border-indigo-200"}`}>
              <input type="radio" name="shipping" value={opt.id}
                checked={data.shipping === opt.id}
                onChange={() => setData((d) => ({ ...d, shipping: opt.id }))}
                className="accent-indigo-600" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">{opt.label}</p>
                <p className="text-xs text-gray-400">{opt.sub}</p>
              </div>
              <span className={`text-sm font-bold ${opt.price === "Free" ? "text-green-600" : "text-gray-700"}`}>{opt.price}</span>
            </label>
          ))}
        </div>
      </div>
      <button type="submit" className="mt-6 w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-bold rounded-xl transition-all">
        Continue to Payment →
      </button>
    </form>
  );
}

// ─── Step 2 — Payment method selector ────────────────────────────────────────
// NOTE: Razorpay's own modal handles card/UPI/netbanking/wallet UI.
//       We only ask which method they prefer; the actual fields are in Razorpay's checkout.
function PaymentForm({ data, setData, onNext, onBack }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext(); }} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-2">Payment</h2>
      <p className="text-xs text-gray-400 mb-5">
        You'll be taken to Razorpay's secure checkout after reviewing your order.
      </p>

      <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-4 flex items-start gap-3">
        {/* Razorpay logo placeholder */}
        <div className="w-10 h-10 rounded-lg bg-[#072654] flex items-center justify-center flex-shrink-0 text-white text-xs font-black">Rp</div>
        <div>
          <p className="text-sm font-bold text-gray-800">Razorpay Secure Checkout</p>
          <p className="text-xs text-gray-500 mt-0.5">Supports Cards, UPI, Net Banking, Wallets &amp; EMI</p>
          <div className="flex gap-2 mt-2 flex-wrap">
            {["Visa", "Mastercard", "UPI", "Paytm", "PhonePe"].map((b) => (
              <span key={b} className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-500">{b}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button type="button" onClick={onBack}
          className="flex-1 py-3 border border-gray-200 text-sm font-bold text-gray-600 rounded-xl hover:bg-gray-50 transition-all">
          ← Back
        </button>
        <button type="submit"
          className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-bold rounded-xl transition-all">
          Review Order →
        </button>
      </div>
    </form>
  );
}

// ─── Step 3 — Review + Place Order ───────────────────────────────────────────
function ReviewStep({ shipping, items, subtotal, onBack, onPlaceOrder, placing, error }) {
  const tax   = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-6">
      <h2 className="text-base font-bold text-gray-900">Review Your Order</h2>

      <section>
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Delivery To</p>
        <p className="text-sm font-semibold text-gray-800">{shipping.firstName} {shipping.lastName}</p>
        <p className="text-xs text-gray-500">{shipping.address}, {shipping.city}, {shipping.state} — {shipping.pin}</p>
        <p className="text-xs text-gray-500">{shipping.country}</p>
        <p className="text-xs text-gray-500 mt-1">{shipping.email} · {shipping.phone}</p>
      </section>

      <section className="border-t border-gray-100 pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
          Items ({items.reduce((s, i) => s + i.quantity, 0)})
        </p>
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between text-sm">
              <span className="text-gray-700 line-clamp-1 flex-1 mr-4">
                {item.title} <span className="text-gray-400">×{item.quantity}</span>
              </span>
              <span className="font-semibold text-gray-900 flex-shrink-0">
                ₹{(item.finalPrice * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-gray-100 pt-4 flex flex-col gap-1.5 text-sm text-gray-500">
        <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>Tax (10%)</span><span>₹{tax.toFixed(2)}</span></div>
        <div className="flex justify-between pt-2 border-t border-gray-100 font-bold text-gray-900">
          <span>Grand Total</span>
          <span className="text-indigo-600 text-lg">₹{total.toFixed(2)}</span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-600 font-medium">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <button type="button" onClick={onBack}
          className="flex-1 py-3 border border-gray-200 text-sm font-bold text-gray-600 rounded-xl hover:bg-gray-50 transition-all">
          ← Back
        </button>
        <button type="button" onClick={onPlaceOrder} disabled={placing}
          className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2">
          {placing ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Preparing…
            </>
          ) : "Pay with Razorpay →"}
        </button>
      </div>
    </div>
  );
}

// ─── Load Razorpay script ─────────────────────────────────────────────────────
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload  = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

// ─── CheckoutPage ─────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const navigate  = useNavigate();
  const dispatch  = useDispatch();
  const items     = useSelector(selectCartItems);
  const subtotal  = useSelector(selectCartTotal);

  const [step, setStep]     = useState(1);
  const [placing, setPlacing] = useState(false);
  const [payError, setPayError] = useState("");

  const [shipping, setShipping] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", pin: "", country: "India",
    shipping: "standard",
  });

  // Empty cart guard
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 font-sans">
        <p className="text-gray-500 font-semibold">Your cart is empty.</p>
        <Link to="/" className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-colors">
          Browse Products
        </Link>
      </div>
    );
  }

  // ── Main payment flow ──────────────────────────────────────────────────────
  async function handlePlaceOrder() {
    setPlacing(true);
    setPayError("");

    try {
      // 1 — Load Razorpay SDK
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error("Failed to load Razorpay SDK. Check your internet connection.");

      const token = getAuthToken();
      const totalWithTax = +(subtotal * 1.1).toFixed(2);

      // 2 — Create order on backend → get razorpayOrderId + key
      const createRes = await fetch(`${API_BASE}/api/orders/v1/create`, {
        method: "POST",
        headers: {
          "Content-Type":  "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: items.map((i) => ({
            name:     i.title,
            quantity: i.quantity,
            price:    i.finalPrice,
          })),
          totalAmount: totalWithTax,
          currency:    "INR",
          shippingAddress: {
            fullName: `${shipping.firstName} ${shipping.lastName}`,
            email:    shipping.email,
            address:  shipping.address,
            city:     shipping.city,
            zip:      shipping.pin,
            country:  shipping.country,
          },
        }),
      });

      const createData = await createRes.json();
      if (!createRes.ok) throw new Error(createData.message ?? "Order creation failed");

      const { razorpayOrderId, amount, currency, key } = createData.order;

      // 3 — Open Razorpay checkout modal
      await new Promise((resolve, reject) => {
        const options = {
          key,
          amount,          // in paise
          currency,
          name:        "ShopXX",
          description: "Purchase from ShopXX",
          order_id:    razorpayOrderId,
          prefill: {
            name:    `${shipping.firstName} ${shipping.lastName}`,
            email:   shipping.email,
            contact: shipping.phone,
          },
          theme: { color: "#7c3aed" },

          // ── Success handler ──────────────────────────────────
          handler: async (response) => {
            try {
              const {
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
              } = response;

              // 4 — Verify payment on backend
              const verifyRes = await fetch(`${API_BASE}/api/orders/v1/verify-payment`, {
                method:  "POST",
                headers: {
                  "Content-Type":  "application/json",
                  "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({
                  razorpayOrderId:  razorpay_order_id,
                  razorpayPaymentId: razorpay_payment_id,
                  razorpaySignature: razorpay_signature,
                }),
              });

              const verifyData = await verifyRes.json();
              if (!verifyRes.ok) throw new Error(verifyData.message ?? "Payment verification failed");

              // 5 — Clear cart and redirect
              dispatch(clearCart());
              navigate("/order-success", {
                state: { orderId: verifyData.order._id, paymentId: razorpay_payment_id },
              });
              resolve();
            } catch (err) {
              reject(err);
            }
          },

          modal: {
            ondismiss: () => reject(new Error("Payment cancelled by user")),
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on("payment.failed", (resp) => {
          reject(new Error(resp.error?.description ?? "Payment failed"));
        });
        rzp.open();
      });

    } catch (err) {
      setPayError(err.message);
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Minimal header */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link to="/" className="text-xl font-black tracking-tight text-gray-900">
            Shop<span className="text-indigo-500">XX</span>
          </Link>
          <Link to="/cart" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-indigo-600 transition-colors">
            <Icon d="M19 12H5M12 5l-7 7 7 7" className="w-3.5 h-3.5" />
            Back to Cart
          </Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <Steps current={step} />

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            {step === 1 && <ShippingForm data={shipping} setData={setShipping} onNext={() => setStep(2)} />}
            {step === 2 && <PaymentForm  onNext={() => setStep(3)} onBack={() => setStep(1)} />}
            {step === 3 && (
              <ReviewStep
                shipping={shipping}
                items={items}
                subtotal={subtotal}
                onBack={() => setStep(2)}
                onPlaceOrder={handlePlaceOrder}
                placing={placing}
                error={payError}
              />
            )}
          </div>
          <OrderSummary items={items} subtotal={subtotal} />
        </div>
      </div>
    </div>
  );
}
