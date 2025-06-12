import axios from "axios";
import https from "https"; // For Node.js environment only

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  httpsAgent: new https.Agent({ rejectUnauthorized: false }), // Bypass SSL check
  headers: {
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle global error responses here
    if (error.response && error.response.status === 401) {
      // Handle unauthorized access
      console.log("Unauthorized access. Redirecting to login...");
      // You might want to redirect to a login page here
    }
    return Promise.reject(error);
  },
);

export const API_PORT = process.env.NEXT_PUBLIC_BACKEND_URL;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export { axiosInstance };
