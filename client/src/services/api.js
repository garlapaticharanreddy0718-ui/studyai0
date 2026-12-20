const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
async function apiClient(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}
export const authAPI = {
  register: (userData) => apiClient("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  }),
  login: (credentials) => apiClient("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  }),
  getMe: (token) => apiClient("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
};
export const taskAPI = {
  getTasks: (token) => apiClient("/tasks", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }),
  createTask: (taskData, token) => apiClient("/tasks", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(taskData)
  }),
  updateTask: (id, updates, token) => apiClient(`/tasks/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(updates)
  }),
  deleteTask: (id, token) => apiClient(`/tasks/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
};
export default apiClient;
