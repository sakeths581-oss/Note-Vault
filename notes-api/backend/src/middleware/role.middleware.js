// src/middleware/role.middleware.js
const AppError = require("../utils/AppError");

/**
 * authorize - Restricts access to specific roles.
 * Must be used AFTER protect middleware.
 *
 * Usage: router.get("/admin-only", protect, authorize("admin"), handler)
 * Usage: router.get("/both", protect, authorize("admin", "user"), handler)
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    // req.user is set by protect middleware
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(
          `Access denied. Role '${req.user.role}' is not authorized for this action.`,
          403
        )
      );
    }
    next();
  };
};

module.exports = { authorize };
