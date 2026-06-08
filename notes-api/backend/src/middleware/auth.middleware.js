// src/middleware/auth.middleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User.model");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

/**
 * protect - Verifies JWT and attaches user to request.
 * Usage: router.get("/route", protect, handler)
 */
const protect = asyncHandler(async (req, res, next) => {
  let token;

  // 1. Extract token from Authorization header (Bearer <token>)
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new AppError("Not authorized. No token provided.", 401));
  }

  // 2. Verify token signature and expiry
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next(new AppError("Token has expired. Please log in again.", 401));
    }
    return next(new AppError("Invalid token. Please log in again.", 401));
  }

  // 3. Check if user still exists in DB (handles deleted user edge case)
  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return next(new AppError("User belonging to this token no longer exists.", 401));
  }

  // 4. Attach user to request object for downstream use
  req.user = currentUser;
  next();
});

module.exports = { protect };
