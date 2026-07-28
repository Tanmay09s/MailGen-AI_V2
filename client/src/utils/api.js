import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Network error / offline — let callers show their own toast,
      // but flag it distinctly so the app shell can react if needed.
      error.isNetworkError = true;
      return Promise.reject(error);
    }

    if (error.response.status === 401) {
      // Token invalid or expired — clear session so the next
      // protected-route check redirects to login rather than looping.
      localStorage.removeItem("token");
      localStorage.removeItem("userInfo");
    }

    return Promise.reject(error);
  }
);

export default api;
