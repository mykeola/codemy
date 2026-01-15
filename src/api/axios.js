import axios from 'axios';

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    
    // --- DEBUGGING START ---
    console.log("Interceptor Running. Token:", token); 
    // If this prints "null", "undefined", or "[object Object]", that's the bug.
    // --- DEBUGGING END ---

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;