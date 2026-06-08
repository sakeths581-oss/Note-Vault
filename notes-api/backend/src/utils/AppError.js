// src/utils/AppError.js

/**
 * Custom operational error class.
 * Extends Error with statusCode and isOperational flag.
 * Used to distinguish known errors from unexpected ones.
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Our known errors
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
