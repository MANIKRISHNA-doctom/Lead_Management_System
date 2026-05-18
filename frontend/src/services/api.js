import axios from "axios";

const api = axios.create({
  baseURL: "https://lead-management-system-u2o9.onrender.com/lead",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;