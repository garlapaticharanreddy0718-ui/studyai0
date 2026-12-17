let tasks = [];
let nextId = 1;
exports.getAllTasks = (req, res) => {
  const { status, priority, sort } = req.query;
  let result = tasks.filter(task => task.userId === req.user.id);
  if (status) {
    result = result.filter(task => task.status === status);
  }
  if (priority) {
    result = result.filter(task => task.priority === priority);
  }
  if (sort === "newest") {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  res.json({
    success: true,
    count: result.length,
    data: result
  });
};
exports.getTaskById = (req, res) => {
  const task = tasks.find(task => task.id === parseInt(req.params.id) && task.userId === req.user.id);
  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }
  res.json({
    success: true,
    data: task
  });
};
exports.createTask = (req, res) => {
  const { title, subject, priority, description } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }
  const newTask = {
    id: nextId++,
    userId: req.user.id,
    title: title.trim(),
    subject: subject || "General",
    priority: priority || "medium",
    description: description || "",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  tasks.push(newTask);
  res.status(201).json({
    success: true,
    data: newTask
  });
};
exports.updateTask = (req, res) => {
  const taskIndex = tasks.findIndex(task => task.id === parseInt(req.params.id) && task.userId === req.user.id);
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }
  const allowedFields = ["title", "subject", "priority", "description", "status"];
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  res.json({
    success: true,
    data: tasks[taskIndex]
  });
};
exports.deleteTask = (req, res) => {
  const taskIndex = tasks.findIndex(task => task.id === parseInt(req.params.id) && task.userId === req.user.id);
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }
  tasks.splice(taskIndex, 1);
  res.status(204).send();
};