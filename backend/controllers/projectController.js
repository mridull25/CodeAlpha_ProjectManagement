//controllers/projectController.js
const Project = require('../models/Project');

exports.createProject = async (req, res) => {
  try {
    const project = new Project({
      name: req.body.name,
      members: [req.user.id]
    });
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user.id });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};