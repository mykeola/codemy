import { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // 1. Initialize State from LocalStorage
    // Added: 24-Hour Expiry Logic on load
    const [token, setToken] = useState(() => {
        const storedTimestamp = localStorage.getItem('auth_timestamp');
        if (storedTimestamp) {
            const timeElapsed = Date.now() - parseInt(storedTimestamp, 10);
            if (timeElapsed > 24 * 60 * 60 * 1000) { // 24 Hours in milliseconds
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                localStorage.removeItem('auth_timestamp');
                return null;
            }
        }
        return localStorage.getItem('token');
    });

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        if (!localStorage.getItem('token')) return null; // If token died from 24hr limit, kill user too
        return savedUser ? JSON.parse(savedUser) : null;
    });
    
    // Loading state prevents the app from flickering "Login" page before verifying the user
    const [loading, setLoading] = useState(true); 

    // 2. LOGOUT FUNCTION (Defined early so it can be used in useEffect)
    const logout = async () => {
        try {
            // Optional: Tell backend to revoke token
            if (token && user?.role) {
                let endpoint = '';
                if (user.role === 'admin' || user.role === 'super_admin') endpoint = '/admin/logout';
                else if (user.role === 'lecturer') endpoint = '/auth/lecturer/logout';
                else endpoint = '/auth/student/logout';
                
                await api.post(endpoint);
            }
        } catch (error) {
            console.error("Logout backend call failed", error);
        } finally {
            // Always clean up the frontend
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            localStorage.removeItem('auth_timestamp');
            
            // Clear any user-specific cart data to prevent "ghost carts"
            if (user?.id) {
                localStorage.removeItem(`cart_user_${user.id}`);
            }

            setToken(null);
            setUser(null);
            // window.location.href = '/login'; // Optional: Force hard redirect
        }
    };

    // 3. ✅ VERIFY SESSION ON APP LOAD
    useEffect(() => {
        const verifyUserSession = async () => {
            // Check manual 24-Hour expiration
            const storedTimestamp = localStorage.getItem('auth_timestamp');
            if (storedTimestamp) {
                const timeElapsed = Date.now() - parseInt(storedTimestamp, 10);
                if (timeElapsed > 24 * 60 * 60 * 1000) { // 24 Hours
                    await logout(); // Wipe everything cleanly
                    setLoading(false);
                    return;
                }
            }

            if (!token || !user) {
                setLoading(false);
                return;
            }

            try {
                // Determine correct endpoint to verify token validity
                let endpoint = '';
                switch (user.role) {
                    case 'admin':
                    case 'super_admin':
                        // Admins don't have a standardized /me yet, so we use dashboard or a ping
                        endpoint = '/admin/dashboard'; 
                        break;
                    case 'lecturer':
                        endpoint = '/lecturer/profile';
                        break;
                    case 'student':
                    default:
                        endpoint = '/auth/student/me';
                        break;
                }

                // If this fails with 401, the catch block handles it
                await api.get(endpoint);
                
                // If success, we stay logged in
            } catch (error) {
                console.error("Session verification failed:", error);
                
                // If Unauthorized (401) or Forbidden (403), wipe data
                if (error.response?.status === 401 || error.response?.status === 403) {
                    await logout(); 
                }
            } finally {
                setLoading(false); // App is ready to render
            }
        };

        verifyUserSession();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Runs once on mount


    // 4. LOGIN FUNCTION
    const login = async (email, password, type = 'student') => {
        try {
            let endpoint = '';
            switch (type) {
                case 'admin': 
                    endpoint = '/admin/login'; 
                    break;
                case 'lecturer': 
                    endpoint = '/auth/lecturer/login'; 
                    break;
                case 'student': 
                default: 
                    endpoint = '/auth/student/login'; 
                    break;
            }
            
            const response = await api.post(endpoint, { email, password });

            // Extract data (Handle both wrapped 'data' and flat responses just in case)
            const responseData = response.data.data || response.data;
            const newToken = responseData.token;
            const userData = responseData.user || responseData; // Fallback if user isn't nested

            // Ensure role exists
            const userWithRole = { 
                ...userData, 
                role: userData.role || type 
            };

            // Save to Storage & State
            localStorage.setItem('token', newToken);
            localStorage.setItem('user', JSON.stringify(userWithRole)); 
            localStorage.setItem('auth_timestamp', Date.now().toString()); // Set exactly when they logged in
            
            setToken(newToken);
            setUser(userWithRole);

            return true;
        } catch (error) {
            console.error("Login failed", error);
            return false;
        }
    };

    const googleLogin = async (googleToken) => {
        try {
            const response = await api.post('/auth/student/google-login', { token: googleToken });
            const responseData = response.data.data;
            const newToken = responseData.token;
            const userData = responseData.user;

            const userWithRole = { 
                ...userData, 
                role: 'student' 
            };

            localStorage.setItem('token', newToken);
            localStorage.setItem('user', JSON.stringify(userWithRole)); 
            localStorage.setItem('auth_timestamp', Date.now().toString());

            setToken(newToken);
            setUser(userWithRole);

            return true;
        } catch (error) {
            console.error("Google Login failed", error);
            return false;
        }
    };

    // 5. REGISTER FUNCTION
    const register = async (name, email, password) => {
        try {
            const response = await api.post('/auth/student/register', { 
                name, email, password 
            });

            const { token: newToken, user: newUser } = response.data.data;
            const userWithRole = { ...newUser, role: 'student' };

            localStorage.setItem('token', newToken);
            localStorage.setItem('user', JSON.stringify(userWithRole));
            localStorage.setItem('auth_timestamp', Date.now().toString());

            setToken(newToken);
            setUser(userWithRole);

            return { success: true };
        } catch (error) {
            console.error("Registration failed", error);
            return { 
                success: false, 
                message: error.response?.data?.message || 'Registration failed' 
            };
        }
    };

    // 6. REFRESH USER FUNCTION
    const refreshUser = async () => {
        try {
            if (!user || !user.role) return;

            let endpoint = '';
            if (user.role === 'student') endpoint = '/auth/student/me';
            if (user.role === 'lecturer') endpoint = '/lecturer/profile';
            
            if (endpoint) {
                const response = await api.get(endpoint);
                const fetchedData = response.data.user || response.data;

                if (fetchedData) {
                    const updatedUser = { 
                        ...fetchedData, 
                        role: user.role 
                    };
                    localStorage.setItem('user', JSON.stringify(updatedUser));
                    setUser(updatedUser);
                }
            }
        } catch (error) {
            console.error("Could not refresh user profile", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, token, login, googleLogin, register, logout, refreshUser }}>
            {/* Wait for session verification before rendering children */}
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);