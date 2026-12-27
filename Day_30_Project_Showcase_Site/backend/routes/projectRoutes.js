import express from "express";
import Project from "../models/Project.js";
import { pickProjectFields } from "../security.js";

const router = express.Router();

// Get all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new project
router.post("/", async (req, res) => {
  const { day, title, date, description, techStack, github, liveDemo } = req.body;

  const project = new Project({
    day,
    title,
    date,
    description,
    techStack,
    github,
    liveDemo,
  });

  try {
    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update project
router.put("/:id", async (req, res) => {
  try {
    const changes = pickProjectFields(req.body);
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ message: "No valid project fields supplied" });
    }
    const updated = await Project.findByIdAndUpdate(req.params.id, { $set: changes }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "Project not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete project
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
