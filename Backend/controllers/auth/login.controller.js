import bcrypt      from "bcryptjs";
import jwt         from "jsonwebtoken";
import User        from "../../models/user.model.js";
import asyncHandler from "../../utils/asyncHandler.utils.js";
import ApiError    from "../../utils/errorHandler.utils.js";

// POST /api/auth/v1/login
// Body: { email, password }
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // ── Validation ────────────────────────────────────────────────────────────
  if (!email?.trim()) throw new ApiError(400, "Email is required");
  if (!password)      throw new ApiError(400, "Password is required");

  // ── Find user (include password field — it's select:false in schema) ──────
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

  // Use the same error for "not found" and "wrong password" — prevents user enumeration
  const invalidMsg = "Invalid email or password";
  if (!user) throw new ApiError(401, invalidMsg);

  // ── Compare password ──────────────────────────────────────────────────────
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new ApiError(401, invalidMsg);

  // ── Sign JWT ──────────────────────────────────────────────────────────────
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN ?? "7d" }
  );

  res.status(200).json({
    success: true,
    message: "Login successful",
    token,
    user: {
      id:       user._id,
      username: user.username,
      email:    user.email,
      role:     user.role,
      avatar:   user.avatar,
    },
  });
});
