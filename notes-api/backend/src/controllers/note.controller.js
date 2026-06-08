// src/controllers/note.controller.js
const Note = require("../models/Note.model");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create a new note
// @route   POST /api/v1/notes
// @access  Private (user, admin)
// ─────────────────────────────────────────────────────────────────────────────
const createNote = asyncHandler(async (req, res) => {
  const { title, content } = req.body;

  const note = await Note.create({
    title,
    content,
    userId: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Note created successfully",
    data: { note },
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all notes (admin gets all; user gets own)
// @route   GET /api/v1/notes
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const getNotes = asyncHandler(async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { userId: req.user._id };

  // Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Search by title
  if (req.query.search) {
    filter.title = { $regex: req.query.search, $options: "i" };
  }

  const [notes, total] = await Promise.all([
    Note.find(filter)
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Note.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      notes,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single note by ID
// @route   GET /api/v1/notes/:id
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const getNoteById = asyncHandler(async (req, res, next) => {
  const note = await Note.findById(req.params.id).populate("userId", "name email");

  if (!note) {
    return next(new AppError("Note not found", 404));
  }

  // Authorization: user can only access their own notes
  if (
    req.user.role !== "admin" &&
    note.userId._id.toString() !== req.user._id.toString()
  ) {
    return next(new AppError("Not authorized to access this note", 403));
  }

  res.status(200).json({
    success: true,
    data: { note },
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update a note
// @route   PUT /api/v1/notes/:id
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const updateNote = asyncHandler(async (req, res, next) => {
  let note = await Note.findById(req.params.id);

  if (!note) {
    return next(new AppError("Note not found", 404));
  }

  // Authorization: user can only update their own notes
  if (
    req.user.role !== "admin" &&
    note.userId.toString() !== req.user._id.toString()
  ) {
    return next(new AppError("Not authorized to update this note", 403));
  }

  const { title, content } = req.body;

  note = await Note.findByIdAndUpdate(
    req.params.id,
    { title, content },
    {
      new: true,          // Return updated document
      runValidators: true, // Run schema validators on update
    }
  );

  res.status(200).json({
    success: true,
    message: "Note updated successfully",
    data: { note },
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Delete a note
// @route   DELETE /api/v1/notes/:id
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const deleteNote = asyncHandler(async (req, res, next) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return next(new AppError("Note not found", 404));
  }

  // Authorization: user can only delete their own notes
  if (
    req.user.role !== "admin" &&
    note.userId.toString() !== req.user._id.toString()
  ) {
    return next(new AppError("Not authorized to delete this note", 403));
  }

  await Note.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Note deleted successfully",
    data: null,
  });
});

module.exports = { createNote, getNotes, getNoteById, updateNote, deleteNote };
