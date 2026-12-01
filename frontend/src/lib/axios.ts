// Centralized HTTP Client

import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "../store";


// Create custom axios instance with default configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },

  // timeout after 10 seconds to prevent hanging requests
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // get token from zustand store
    const token = useAuthStore.getState().token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },

  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  // if request is successful, return the response
  (response) => {
    return response;
  },

  // if request fails, handle error globally
  (error: AxiosError) => {
    const response = error.response;
    const status = error.status;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const errorMsg = (response?.data as any)?.message || "Something went wrong!";

    // handle 400 bad request
    if (status === 400) {
      toast.error(errorMsg);
    }

    // handle 401 unauthorized (token expired or invalid)
    else if (status === 401) {
      const currentPath = window.location.pathname;
      const isPublicRoute = currentPath === "/login" || currentPath === "/signup"

      if (isPublicRoute) {
        toast.error(errorMsg);
      }
      else {
        toast.error("Session expired. Please login again.");
        // clear the user data and token from zustand
        useAuthStore.getState().logout();
        // force redirect to login page
        window.location.href = "/login";
      }
    }

    // handle 403 forbidden (trying to access another user's project)
    else if (status === 403) {
      toast.error("You do not have permission to perform this action.");
    }

    // handle 500 internal server error
    else if (status === 500) {
      toast.error("Internal server error. Please try again later.");
    }

    // for any other unhandled errors, show a generic message
    else {
      toast.error(errorMsg);
    }

    return Promise.reject(error);
  }
);

export default api;