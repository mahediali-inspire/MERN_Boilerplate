// Shared axios instance: base URL, token header, and sign-out on 401.
import axios from "axios";

import { clearToken, loadToken } from "../utils/tokenSession.js";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = loadToken();

  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // An expired token (not a failed login attempt) sends the user back to the login page.
    if (error.response?.status === 401 && !error.config.url.endsWith("/auth/login")) {
      clearToken();
      window.location.assign("/login");
    }

    return Promise.reject(error);
  },
);

export default api;
