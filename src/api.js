import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

api.interceptors.request.use((config) => {
  const method = config.method?.toLowerCase();
  const endpoint = config.url?.split("?")[0] || "";
  const isPlanEndpoint = /^\/?plans(?:\/|$)/.test(endpoint);

  // Only admins may add, update or delete insurance plans
  if (
    isPlanEndpoint &&
    (method === "post" || method === "put" || method === "delete") &&
    localStorage.getItem("userRole")?.toLowerCase() !== "admin"
  ) {
    return Promise.reject(
      new Error("Only admins can add, update or delete plans.")
    );
  }

  const token = localStorage.getItem("jwtToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
