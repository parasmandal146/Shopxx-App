import crypto       from "crypto";
import User         from "../../models/user.model.js";
import asyncHandler from "../../utils/asyncHandler.utils.js";
import ApiError     from "../../utils/errorHandler.utils.js";
import { sendEmail } from "../../utils/email.utils.js";

// POST /api/auth/v1/forgot-password
// Body: { email }
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email?.trim()) throw new ApiError(400, "Email is required");

  const user = await User.findOne({ email: email.trim().toLowerCase() });

  // Always respond 200 — never reveal whether the email exists (prevent enumeration)
  const successMsg = "If an account with that email exists, a reset link has been sent.";
  if (!user) return res.status(200).json({ success: true, message: successMsg });

  // Generate a random 32-byte hex token
  const resetToken  = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  const expiresAt   = Date.now() + 15 * 60 * 1000; // 15 minutes

  // Store on user document
  user.passwordResetToken   = hashedToken;
  user.passwordResetExpires = expiresAt;
  await user.save({ validateBeforeSave: false });

  // Build the reset URL pointing to the frontend
  const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";
  const resetUrl    = `${frontendUrl}/reset-password/${resetToken}`;

  const html = `
    <div style="font-family:sans-serif;max-width:500px;margin:auto;padding:32px;border:1px solid #e5e7eb;border-radius:12px">
      <h2 style="color:#111827;margin-bottom:8px">Reset your ShopXX password</h2>
      <p style="color:#6b7280;font-size:14px">
        We received a request to reset your password. Click the button below.
        This link expires in <strong>15 minutes</strong>.
      </p>
      <a href="${resetUrl}"
        style="display:inline-block;margin-top:20px;padding:12px 24px;background:#7c3aed;color:#fff;font-weight:700;border-radius:10px;text-decoration:none;font-size:14px">
        Reset Password
      </a>
      <p style="color:#9ca3af;font-size:12px;margin-top:24px">
        If you didn't request this, you can safely ignore this email.
      </p>
    </div>
  `;

  try {
    await sendEmail({ email: user.email, subject: "ShopXX — Password Reset", html });
    res.status(200).json({ success: true, message: successMsg });
  } catch (err) {
    // Clean up token if email fails
    user.passwordResetToken   = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });
    throw new ApiError(500, "Failed to send reset email. Please try again.");
  }
});
