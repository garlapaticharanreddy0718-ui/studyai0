const {filterTasks,sortTasks,createTaskIdGenerator,taskStats,formatTaskForDisplay} = require("./taskUtils");
const tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        subject: "JavaScript",
        status: "pending",
        priority: "high",
        dueDate: "2026-12-05"
    },
    {
        id: 2,
        title: "Build React App",
        subject: "React",
        status: "completed",
        priority: "medium",
        dueDate: "2026-12-08"
    },
    {
        id: 3,
        title: "Learn Node.js",
        subject: "Node.js",
        status: "pending",
        priority: "low",
        dueDate: "2026-12-03"
    }
];
const highPriority = filterTasks(tasks,task => task.priority === "high");
console.log("Filtered Tasks:", highPriority);
const sortedTasks = sortTasks(tasks, "title", "asc");
console.log("Sorted Tasks:", sortedTasks);
const generateId = createTaskIdGenerator();
console.log(generateId());
console.log(generateId());
console.log("Task Statistics:", taskStats(tasks));
console.log(formatTaskForDisplay(tasks[0]));
