import axios from 'axios';

// 1. Point to your Laravel Backend
const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api`, // Make sure this matches your Laravel port
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// 2. Automatically attach the Login Token to every request
api.interceptors.request.use((config) => {
    // We assume you stored the token in localStorage when the user logged in
    const token = localStorage.getItem('token') || localStorage.getItem('auth_token');
    
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;