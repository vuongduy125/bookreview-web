import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://localhost:7208/api",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;