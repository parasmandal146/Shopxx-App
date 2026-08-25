import crypto       from "crypto";
import bcrypt       from "bcryptjs";
import User         from "../../models/user.model.js";
import asyncHandler from "../../utils/asyncHandler.utils.js";
import ApiError     from "../../utils/errorHandler.utils.js";

// POST /api/auth/v1/reset-password/:token
// Body: { password }
export const resetPassword = asyncHandler(async (req, res) => {
  const { token }    = req.params;
  const { password } = req.body;

  if (!token)    throw new ApiError(400, "Reset token is required");
  if (!password) throw new ApiError(400, "New password is required");
  if (password.length < 6) throw new ApiError(400, "Password must be at least 6 characters");

  // Hash the token from URL to compare with DB
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    passwordResetToken:   hashedToken,
    passwordResetExpires: { $gt: Date.now() },  // not expired
  });

  if (!user) throw new ApiError(400, "Reset link is invalid or has expired");

  user.password             = await bcrypt.hash(password, 12);
  user.passwordResetToken   = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  res.status(200).json({ success: true, message: "Password reset successfully. You can now log in." });
});
