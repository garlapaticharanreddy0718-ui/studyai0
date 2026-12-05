const filterTasks=(tasks,criteria)=>{
    if (typeof criteria !== "function") {
        throw new TypeError("Criteria must be a function");
    }
    return tasks.filter(task=>criteria(task))
}
const sortTasks=(tasks,key,order="asc")=>{
    const allowedKeys = ["priority", "dueDate", "title"];
    if (!allowedKeys.includes(key)) {
        throw new Error("Invalid sorting key");
    }
    if (order !== "asc" && order !== "desc") {
        throw new Error("Order must be asc or desc");
    }
    const sortedTasks=[...tasks];
    sortedTasks.sort((a,b)=>{
        if(order=="asc"){
            return a[key]>b[key] ? 1:-1;
        }
        else{
            return a[key]<b[key] ?1:-1;
        }
    });
    return sortedTasks;
}
const createTaskIdGenerator=()=>{
    let counter=0;
    return()=>{
        counter++;
        return `task-${String(counter).padStart(3, "0")}`;
    }
}
const taskStats = (tasks) => {
    const stats = {
        byStatus: {},
        byPriority: {}
    };
    tasks.forEach(task => {
        if (typeof task.status !== "string" ||typeof task.priority !== "string") {
            throw new Error("Invalid task status or priority");
        }
        stats.byStatus[task.status] =(stats.byStatus[task.status] || 0) + 1;
        stats.byPriority[task.priority] =(stats.byPriority[task.priority] || 0) + 1;
    });
    return stats;
};
const formatTaskForDisplay = (task) => {
    return `Task: ${task.title}
Subject: ${task.subject}
Status: ${task.status}
Priority: ${task.priority}
Due Date: ${task.dueDate}`;
};
module.exports = {filterTasks,sortTasks,createTaskIdGenerator,taskStats,formatTaskForDisplay};