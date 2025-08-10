// models/Task.js
const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['To-Do', 'In Progress', 'Done'], default: 'To-Do' }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);