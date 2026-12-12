
const mockTasks = [
  {
    id: 1,
    title: "Complete JavaScript Assignment",
    subject: "JavaScript",
    status: "Pending",
    priority: "High",
    dueDate: "2026-12-15",
  },
  {
    id: 2,
    title: "Study React Hooks",
    subject: "React",
    status: "In-Progress",
    priority: "Medium",
    dueDate: "2026-12-16",
  },
  {
    id: 3,
    title: "Practice DSA Problems",
    subject: "DSA",
    status: "Completed",
    priority: "High",
    dueDate: "2026-12-17",
  },
];

export const getTasks = async () => {
  return mockTasks;
};

export const createTask = async (data) => {
  const newTask = {
    id: Date.now(),
    ...data,
  };

  mockTasks.push(newTask);
  return newTask;
};

export const updateTask = async (id, data) => {
  const index = mockTasks.findIndex(
    (task) => task.id === id
  );

  if (index === -1) {
    throw new Error("Task not found");
  }

  mockTasks[index] = {
    ...mockTasks[index],
    ...data,
  };

  return mockTasks[index];
};

export const deleteTask = async (id) => {
  const index = mockTasks.findIndex(
    (task) => task.id === id
  );

  if (index === -1) {
    throw new Error("Task not found");
  }

  mockTasks.splice(index, 1);

  return { message: "Task deleted successfully" };
};
