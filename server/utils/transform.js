const transformTask = ({ id, title, subject, status, priority, dueDate }) => {
    return {id,title,subject,status,priority,dueDate};
};
const transformTasks = (tasks = []) => {
    return tasks.map(task => transformTask(task));
};
module.exports = {transformTask,transformTasks};