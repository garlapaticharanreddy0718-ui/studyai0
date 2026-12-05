const { tasks: sampleTasks } = require("./sampleData");
const createDatabase = (initialData) => {
    let tasks = [...initialData];
    return {
        getAllTasks: ({status,priority,sortBy,order = "asc",limit} = {}) => {
            let result = [...tasks];

            // filtering
            result = result.filter(task =>
                (!status || task.status === status) &&
                (!priority || task.priority === priority)
            );
            //Sorting
            if (sortBy) {
                result.sort((a, b) => {
                    let valueA = a[sortBy];
                    let valueB = b[sortBy];

                    if (sortBy === "priority") {
                        const priorityOrder = {
                            high: 1,
                            medium: 2,
                            low: 3
                        };

                        valueA = priorityOrder[valueA];
                        valueB = priorityOrder[valueB];
                    }

                    if (valueA < valueB) return order === "asc" ? -1 : 1;
                    if (valueA > valueB) return order === "asc" ? 1 : -1;

                    return 0;
                });
            }
            //  limiting
            if (limit !== undefined) {
                result = result.slice(0, Math.max(0, limit));
            }
            return result;
        },
        addTask: (task) => {
            const newTask = {
                ...task,
                id: `task-${String(tasks.length + 1).padStart(3, "0")}`
            };

            tasks = [...tasks, newTask];

            return newTask;
        },

        getTask: (id) => {
            return tasks.find(task => task.id === id);
        },
        updateTask: (id, updates) => {
            const index = tasks.findIndex(task => task.id === id);
            if (index === -1) return undefined;
            const updatedTask = {...tasks[index],...updates};
            tasks = tasks.map(task =>task.id === id ? updatedTask : task);
            return updatedTask;
        },

        deleteTask: (id) => {
            const task = tasks.find(task => task.id === id);
            if (!task) return undefined;
            tasks = tasks.filter(task => task.id !== id);
            return task;
        }
    };
};
const db = createDatabase(sampleTasks);
module.exports = { createDatabase,db};