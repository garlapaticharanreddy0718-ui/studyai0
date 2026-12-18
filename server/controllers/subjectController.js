const Subject = require("../models/Subject");
async function createSubject(req, res) {
  try {
    const { name, description, color } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: "Subject name is required" });
    }
    const subject = await Subject.create({
      name,
      description,
      color,
      user: req.user.id
    });
    return res.status(201).json({ success: true, message: "Subject created successfully", subject });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Subject already exists" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res.status(500).json({ success: false, message: "Failed to create subject", error: error.message });
  }
}
async function getSubjects(req, res) {
  try {
    const subjects = await Subject.find({ user: req.user.id }).sort({ name: 1 });
    return res.status(200).json({ success: true, count: subjects.length, subjects });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch subjects", error: error.message });
  }
}
async function updateSubject(req, res) {
  try {
    const allowedFields = ["name", "description", "color"];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    const subject = await Subject.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updates,
      { new: true, runValidators: true }
    );
    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }
    return res.status(200).json({ success: true, message: "Subject updated successfully", subject });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Subject name already exists" });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res.status(500).json({ success: false, message: "Failed to update subject", error: error.message });
  }
}
async function deleteSubject(req, res) {
  try {
    const subject = await Subject.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }
    return res.status(200).json({ success: true, message: "Subject deleted successfully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid subject ID" });
  }
}
module.exports = { createSubject, getSubjects, updateSubject, deleteSubject };
