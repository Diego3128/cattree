import axios from "axios";
import { AuthService } from "../services/AuthService";

export const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});

axiosClient.interceptors.request.use((config)=> {
    const token = AuthService.getToken();
    if(token) config.headers.Authorization = `Bearer ${token}`;
    // console.log({config});
    return config;
})