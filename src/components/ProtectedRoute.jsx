import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, token, logout } = useAuth();

    // 1. Check if user is logged in
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // 2. Safety Check: Token exists but User data is missing/cleared
    if (!user) {
        logout(); 
        return <Navigate to="/login" replace />;
    }

    // 3. Role Check
    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        
        // Redirect logic: Send them to their specific dashboard based on their actual role
        if (user.role === 'admin') {
            return <Navigate to="/admin/dashboard" replace />;
        }
        if (user.role === 'lecturer') {
            return <Navigate to="/lecturer/dashboard" replace />;
        }
        
        // Default (Student)
        return <Navigate to="/dashboard" replace />;
    }

    // 4. Render content
    return children ? children : <Outlet />;
};

export default ProtectedRoute;