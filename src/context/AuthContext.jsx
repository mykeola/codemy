import { createContext, useState, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));

    // Login Function
    const login = async (email, password, type = 'student') => {
        try {
            // Determine endpoint based on user type
            const endpoint = type === 'admin' ? '/admin/login' : '/login';
            
            const response = await api.post(endpoint, { email, password });
            
            const { token, role } = response.data;

            // Save to storage
            localStorage.setItem('token', token);
            setToken(token);
            setUser({ email, role });

            return true;
        } catch (error) {
            console.error("Login failed", error);
            return false;
        }
    };

    // Logout Function
    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);