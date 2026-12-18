const Task = require("../models/Task");
const Subject = require("../models/Subject");
async function getAllTasks(req, res) {
  try {
    const { status, priority, subject, search, from, to, sort = "newest" } = req.query;
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
    const filter = { user: req.user.id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (subject) filter.subject = subject;
    if (search) filter.$text = { $search: search };
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
      if (Object.values(filter.createdAt).some(date => Number.isNaN(date.getTime()))) {
        return res.status(400).json({ success: false, message: "Invalid date range" });
      }
    }
    let sortOption = { createdAt: -1 };
    if (sort === "oldest") sortOption = { createdAt: 1 };
    if (sort === "priority") sortOption = { priority: -1, createdAt: -1 };
    const totalTasks = await Task.countDocuments(filter);
    const tasks = await Task.find(filter).sort(sortOption).skip((page - 1) * limit).limit(limit).populate("subject", "name color");
    return res.status(200).json({
      success: true,
      count: tasks.length,
      pagination: {
        totalTasks,
        currentPage: page,
        totalPages: Math.ceil(totalTasks / limit),
        limit
      },
      tasks
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch tasks", error: error.message });
  }
}
async function getTaskById(req, res) {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id }).populate("subject", "name color");
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, task });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }
}
async function createTask(req, res) {
  try {
    const { title, description, subject, status, priority, dueDate } = req.body;
    if (subject) {
      const existingSubject = await Subject.findOne({ _id: subject, user: req.user.id });
      if (!existingSubject) {
        return res.status(400).json({ success: false, message: "Invalid subject" });
      }
    }
    const task = await Task.create({
      title,
      description,
      subject: subject || null,
      status,
      priority,
      dueDate,
      user: req.user.id
    });
    await task.populate("subject", "name color");
    return res.status(201).json({ success: true, message: "Task created successfully", task });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res.status(500).json({ success: false, message: "Failed to create task", error: error.message });
  }
}
async function updateTask(req, res) {
  try {
    const allowedFields = ["title", "description", "subject", "status", "priority", "dueDate"];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    if (updates.subject) {
      const existingSubject = await Subject.findOne({ _id: updates.subject, user: req.user.id });
      if (!existingSubject) {
        return res.status(400).json({ success: false, message: "Invalid subject" });
      }
    }
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updates,
      { new: true, runValidators: true }
    ).populate("subject", "name color");
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, message: "Task updated successfully", task });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res.status(500).json({ success: false, message: "Failed to update task", error: error.message });
  }
}
async function deleteTask(req, res) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }
}
module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
