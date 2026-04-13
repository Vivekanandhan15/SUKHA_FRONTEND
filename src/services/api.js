// services/api.js — Centralized Axios instance with JWT auth support
import axios from "axios";

// ─── Base URL ──────────────────────────────────────────────────────────────────
// Uses deployed backend URL in production, falls back to localhost
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

// ─── Axios Instance ───────────────────────────────────────────────────────────
const API = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request Interceptor — Attach JWT Token ───────────────────────────────────
// Every outgoing request automatically gets the saved auth token if it exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("sukha_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("[API] Request setup error:", error.message);
    return Promise.reject(error);
  }
);

// ─── Response Interceptor — Handle Auth Errors Globally ──────────────────────
API.interceptors.response.use(
  // Success — pass response through
  (response) => response,

  // Error — inspect status and handle accordingly
  (error) => {
    const status = error?.response?.status;
    const url    = error?.config?.url || "";

    if (status === 401) {
      // Token expired or invalid — clear stored token
      localStorage.removeItem("sukha_token");
      // Redirect to login only if inside admin (avoid loop on login page itself)
      const onAdminPage  = window.location.pathname.startsWith("/admin");
      const onLoginPage  = window.location.pathname === "/admin/login";
      if (onAdminPage && !onLoginPage) {
        window.location.href = "/admin/login";
      }
    }

    if (status === 404) {
      console.warn(`[API] 404 Not Found: ${url}`);
    }

    if (status >= 500) {
      console.error(
        `[API] Server Error ${status}:`,
        error.response?.data?.message || "Unknown server error"
      );
    }

    return Promise.reject(error);
  }
);

// ─── Token Helpers ────────────────────────────────────────────────────────────

/** Save JWT token to localStorage after successful login */
export const setAuthToken = (token) => {
  if (token) localStorage.setItem("sukha_token", token);
};

/** Remove JWT token on logout */
export const clearAuthToken = () => {
  localStorage.removeItem("sukha_token");
};

/** Read raw token from storage */
export const getAuthToken = () => {
  return localStorage.getItem("sukha_token");
};

/** Quick check: is a token present in storage? */
export const isAuthenticated = () => {
  const token = getAuthToken();
  return Boolean(token && token.length > 0);
};

// ─── Export Default Axios Instance ───────────────────────────────────────────
export default API;
