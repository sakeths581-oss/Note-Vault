// src/controllers/user.controller.js
const User = require("../models/User.model");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all users (admin only)
// @route   GET /api/v1/users
// @access  Private/Admin
// ─────────────────────────────────────────────────────────────────────────────
const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find().select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(),
  ]);

  res.status(200).json({
    success: true,
    data: {
      users,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    },
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single user by ID (admin only)
// @route   GET /api/v1/users/:id
// @access  Private/Admin
// ─────────────────────────────────────────────────────────────────────────────
const getUserById = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return next(new AppError("User not found", 404));

  res.status(200).json({ success: true, data: { user } });
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Delete a user (admin only)
// @route   DELETE /api/v1/users/:id
// @access  Private/Admin
// ─────────────────────────────────────────────────────────────────────────────
const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new AppError("User not found", 404));

  // Prevent admin from deleting themselves
  if (user._id.toString() === req.user._id.toString()) {
    return next(new AppError("You cannot delete your own account", 400));
  }

  await User.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "User deleted successfully",
    data: null,
  });
});

module.exports = { getAllUsers, getUserById, deleteUser };
