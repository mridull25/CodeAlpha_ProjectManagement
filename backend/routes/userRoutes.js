const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  getAllUsers
} = require('../controllers/userController');

const protect = require('../middleware/authMiddleware');

// @route   POST /api/users/register
router.post('/register', registerUser);

// @route   POST /api/users/login
router.post('/login', loginUser);

// @route   GET /api/users/profile
router.get('/profile', protect, getUserProfile);

// @route   GET /api/users (for adding members to projects, etc.)
router.get('/', protect, getAllUsers);

module.exports = router;