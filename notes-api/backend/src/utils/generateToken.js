// src/utils/generateToken.js
const jwt = require("jsonwebtoken");

/**
 * Generates a signed JWT token for a user.
 * @param {string} id - MongoDB User _id
 * @returns {string} - Signed JWT
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

module.exports = generateToken;
