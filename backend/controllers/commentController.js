//controllers/commentController.js
const Comment = require('../models/Comment');
const User = require('../models/User');

// Add Comment
exports.addComment = async (req, res) => {
  try {
    const { taskId, text } = req.body;

    const comment = new Comment({
      taskId,
      userId: req.user.id,
      text,
    });

    await comment.save();
    const populatedComment = await Comment.findById(comment._id).populate('userId', 'name email');
    res.status(201).json(populatedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Comments by Task ID
exports.getCommentsByTask = async (req, res) => {
  try {
    const comments = await Comment.find({ taskId: req.params.taskId }).populate('userId', 'name email');
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};