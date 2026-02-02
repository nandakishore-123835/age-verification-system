import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/age" });

export const loginUser = (credentials) => API.post("/login", credentials);
export const registerUser = (userData) => API.post("/register", userData);
export const verifyAge = (formData) => API.post("/verify", formData);
