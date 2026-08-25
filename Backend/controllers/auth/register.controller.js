import bcrypt      from "bcryptjs";
import jwt         from "jsonwebtoken";
import User        from "../../models/user.model.js";
import asyncHandler from "../../utils/asyncHandler.utils.js";
import ApiError    from "../../utils/errorHandler.utils.js";

// POST /api/auth/v1/register
// Body: { username, email, password }
export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  // ── Validation ────────────────────────────────────────────────────────────
  if (!username?.trim()) throw new ApiError(400, "Username is required");
  if (!email?.trim())    throw new ApiError(400, "Email is required");
  if (!password)         throw new ApiError(400, "Password is required");
  if (password.length < 6) throw new ApiError(400, "Password must be at least 6 characters");

  // ── Duplicate check ───────────────────────────────────────────────────────
  const existing = await User.findOne({
    $or: [
      { email:    email.trim().toLowerCase() },
      { username: username.trim() },
    ],
  });
  if (existing) {
    throw new ApiError(
      409,
      existing.email === email.trim().toLowerCase()
        ? "An account with this email already exists"
        : "Username is already taken"
    );
  }

  // ── Hash password ─────────────────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash(password, 12);

  // ── Create user ───────────────────────────────────────────────────────────
  const user = await User.create({
    username: username.trim(),
    email:    email.trim().toLowerCase(),
    password: hashedPassword,
  });

  // ── Sign JWT ──────────────────────────────────────────────────────────────
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN ?? "7d" }
  );

  res.status(201).json({
    success: true,
    message: "Account created successfully",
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
