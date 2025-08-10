//routes/commentRoutes.js
const express = require('express');
const {
  addComment,
  getCommentsByTask
} = require('../controllers/commentController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/comments - Add comment to a task
router.post('/', protect, addComment);

// GET /api/comments/:taskId - Get comments for a task
router.get('/:taskId', protect, getCommentsByTask);

module.exports = router;