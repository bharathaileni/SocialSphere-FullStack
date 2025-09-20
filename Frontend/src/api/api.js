import axios from "axios";

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export const register = (formData) => API.post("/auth/register", formData);
export const login = (formData) => API.post("/auth/login", formData);
