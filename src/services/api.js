import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://employee-ai-standard-gemini-v2.onrender.com",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  }
});

api.interceptors.response.use(
  response => response,
  error => {
    const serverMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.response?.data?.detail;

    if (serverMessage) {
      return Promise.reject(new Error(serverMessage));
    }

    if (error.code === "ECONNABORTED") {
      return Promise.reject(new Error("The backend request timed out."));
    }

    if (!error.response) {
      return Promise.reject(
        new Error("Cannot connect to the backend. Make sure Spring Boot is running.")
      );
    }

    return Promise.reject(
      new Error(`Request failed with status ${error.response.status}.`)
    );
  }
);

export const employeeApi = {
  getAll: () => api.get("/api/employees"),
  getSummary: () => api.get("/api/employees/summary"),
  getById: id => api.get(`/api/employees/${id}`),
  search: query =>
    api.get("/api/employees/search", {
      params: { q: query }
    }),
  create: employee => api.post("/api/employees", employee),
  update: (id, employee) => api.put(`/api/employees/${id}`, employee),
  remove: id => api.delete(`/api/employees/${id}`)
};

export const aiApi = {
  ask: question =>
    api.post("/api/ai/ask", {
      question
    })
};

export default api;
