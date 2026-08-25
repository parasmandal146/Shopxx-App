import rateLimit from "express-rate-limit";   // fixed: rateLimit not ratelimit

// Login — strict: 5 attempts per 15 min
export const loginLimitter = rateLimit({
  windowMs: 15 * 60 * 1000,                  // fixed: windowMs not windownMS
  max: 5,
  message: { success: false, message: "Too many login attempts. Please try again in 15 minutes." },
  standardHeaders: true,
  legacyHeaders:   false,
});

// Get all users — 100 per 15 min
export const getAllUsersLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: "Too many requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders:   false,
});

// Update profile — 20 per 15 min
export const updateProfileLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: "Too many update requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders:   false,
});

// Delete profile — 5 per 15 min
export const deleteProfileLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: "Too many delete requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders:   false,
});
