const { createDatabase } = require("./database");
const { tasks } = require("./sampleData");

const db = createDatabase(tasks);
console.log("Initial Tasks:", db.getAllTasks());
console.log("Get Task:", db.getTask(1));
console.log("Added Task:", db.addTask({
    title: "Learn Arrays",
    subject: "JavaScript",
    priority: "high",
    status: "pending",
    dueDate: "2026-12-08"
}));
console.log("Updated Task:", db.updateTask(1, {
    status: "completed"
}));
console.log("Deleted Task:", db.deleteTask(2));
console.log("Final Tasks:", db.getAllTasks());
console.log("Pending Tasks:",db.getAllTasks({ status: "pending" }));
console.log("High Priority Tasks:",db.getAllTasks({ priority: "high" }));
console.log("Sorted Tasks:",db.getAllTasks({sortBy: "priority",order: "asc"}));