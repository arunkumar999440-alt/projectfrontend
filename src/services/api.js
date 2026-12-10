
import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL;
const defaultApiUrl = typeof window !== "undefined" && window.location.hostname === "localhost"
  ? "http://localhost:5000/api"
  : "https://projectbackend-1-5xgn.onrender.com/api";
const apiRoot = (configuredApiUrl || defaultApiUrl).replace(/\/+$/, "");
const apiBaseUrl = /\/api$/i.test(apiRoot) ? apiRoot : `${apiRoot}/api`;

const api = axios.create({
  baseURL: apiBaseUrl,

  withCredentials: true,

  headers: {
    "Content-Type": "application/json"
  }
});

export default api;


