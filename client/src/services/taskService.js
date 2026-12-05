import apiClient from "./api.js";
export const getTasks = async () => {
    return await apiClient("/tasks");
};
export const createTask = async (data) => {
    return await apiClient("/tasks", {
        method: "POST",
        body: JSON.stringify(data)
    });
};
export const updateTask = async (id, data) => {
    return await apiClient(`/tasks/${id}`, {
        method: "PUT",
        body: JSON.stringify(data)
    });
};
export const deleteTask = async (id) => {
    return await apiClient(`/tasks/${id}`, {
        method: "DELETE"
    });
};
