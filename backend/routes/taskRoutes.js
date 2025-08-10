//routes/taskRoutes.js
const express = require('express');
const {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  assignTask,
} = require('../controllers/taskController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/tasks - Create new task
router.post('/', protect, createTask);

// GET /api/tasks/:projectId - Get all tasks for a project
router.get('/:projectId', protect, getTasksByProject);

// PUT /api/tasks/:taskId/status - Update task status (To-Do, In Progress, Done)
router.put('/:taskId/status', protect, updateTaskStatus);

// PUT /api/tasks/:taskId/assign - Assign task to a user
router.put('/:taskId/assign', protect, assignTask);

module.exports = router;