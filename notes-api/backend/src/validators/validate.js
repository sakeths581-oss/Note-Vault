// src/validators/validate.js
const { validationResult } = require("express-validator");

/**
 * Middleware to check express-validator results.
 * Call this AFTER your validation chain middlewares.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }

  next();
};

module.exports = validate;
