const {getTaskById,createTask,getDashboardData} =require("./taskService");
const testService = async () => {
    try {
        // 1. Get task by ID
        console.log("Fetching Task...");
        const task = await getTaskById(1);
        console.log("Fetched Task:", task);
        // 2. Create a new task
        console.log("Creating Task...");
        const newTask = await createTask({
            title: "Learn Async JavaScript",
            subject: "JavaScript",
            priority: "high",
            status: "pending",
            dueDate: "2026-12-10"
        });
        console.log("Created Task:", newTask);
        // 3. Get dashboard data
        console.log("Fetching Dashboard...");
        const dashboard = await getDashboardData(1);
        console.log("Dashboard Data:", dashboard);
    } 
    catch (error) {
        console.error("Error:", error.message);
    }
};
testService();