import axios from "axios";

const http = axios.create({
  baseURL: "ec2-13-60-18-209.eu-north-1.compute.amazonaws.com",
  headers: {
    "Content-type": "application/json",
  },
});

http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default http;