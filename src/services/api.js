import axios from "axios";

console.log("API BASE URL 👉", process.env.REACT_APP_API_URL);


const API = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
});

// attach token automatically
API.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;
