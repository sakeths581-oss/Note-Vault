// src/validators/note.validator.js
const { body } = require("express-validator");

const validateNote = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ min: 1, max: 100 }).withMessage("Title must be 1-100 characters"),

  body("content")
    .trim()
    .notEmpty().withMessage("Content is required")
    .isLength({ max: 5000 }).withMessage("Content cannot exceed 5000 characters"),
];

module.exports = { validateNote };
