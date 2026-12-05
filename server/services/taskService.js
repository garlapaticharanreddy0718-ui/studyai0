const { db } = require("../data/database");
const { student } = require("../data/sampleData");
const { taskStats } = require("../utils/taskUtils");
const delay = (ms) => {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
};
const simulateDelay = async () => {
    const ms = Math.floor(Math.random() * 301) + 200;
    await delay(ms);
};
const getTaskById = async (id) => {
    try {
        await simulateDelay();
        const task = db.getTask(id);
        if (!task) {throw new Error("Task not found");}
        return task;
    } 
    catch (error) {
        throw error;
    }
};
const createTask = async (taskData) => {
    try {
        const { title, subject, priority, status, dueDate } = taskData || {};
        await simulateDelay();
        const newTask = db.addTask({
            title,
            subject,
            priority,
            status,
            dueDate
        });
        return newTask;
    } 
    catch (error) {
        throw error;
    }
};
const getDashboardData = async (studentId) => {
    try {
        const [studentData, tasks, stats] = await Promise.all([
            (async () => {
                await simulateDelay();
                return student;
            })(),

            (async () => {
                await simulateDelay();
                return db.getAllTasks();
            })(),

            (async () => {
                await simulateDelay();
                return taskStats(db.getAllTasks());
            })()
        ]);

        return {student: studentData,tasks,stats};
    } 
    catch (error) {
        throw error;
    }
};
module.exports = {getTaskById,createTask,getDashboardData};