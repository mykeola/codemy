import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
    LayoutDashboard, Video, BarChart2, LogOut, Menu, 
    BookOpen, FileQuestion, UploadCloud, X, Calendar, Settings
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const LecturerLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/lecturer/login');
    };

    const menuItems = [
        { icon: LayoutDashboard, label: "Overview", path: "/lecturer/dashboard" },
        { icon: BarChart2, label: "Earnings", path: "/lecturer/earnings" },
        { icon: Video, label: "My Courses", path: "/lecturer/courses" },
        // Improved Path Matching: This will stay active for /lecturer/products/create
        { icon: UploadCloud, label: "Digital Store", path: "/lecturer/products" },
        { icon: FileQuestion, label: "My Quizzes", path: "/lecturer/quizzes" },
        { icon: Calendar, label: "Webinars", path: "/webinars" },
        { icon: Settings, label: "My Profile", path: "/lecturer/profile" },
    ];

    // Helper to check if a menu item is active (including sub-routes)
    const isActive = (path) => {
        if (path === '/lecturer/dashboard') return location.pathname === path;
        return location.pathname.startsWith(path);
    };

    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-600">
            {/* SIDEBAR */}
            <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col fixed h-full z-20`}>
                
                {/* Logo Area */}
                <div className="h-20 flex items-center justify-center border-b border-slate-800">
                     <span className="text-xl font-bold text-white tracking-tight">
                        {isSidebarOpen ? 'Instructor Portal' : 'IP'}
                     </span>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-6 px-3 space-y-2">
                    {menuItems.map((item) => (
                        <Link 
                            key={item.path} 
                            to={item.path}
                            className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${
                                isActive(item.path) 
                                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/20' 
                                    : 'hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <item.icon size={20} className={`${isActive(item.path) ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                            {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-800">
                    <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-slate-400 hover:text-white hover:bg-red-500/10 rounded-lg transition group">
                        <LogOut size={20} className="group-hover:text-red-400 transition-colors" />
                        {isSidebarOpen && <span className="ml-3 font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT WRAPPER */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
                
                {/* Top Header */}
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
                    <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-slate-500 hover:text-primary transition p-2 rounded-full hover:bg-slate-100">
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    
                    <div className="flex items-center space-x-4">
                        <div className="text-right hidden md:block">
                            <h4 className="text-sm font-bold text-slate-800">{user?.name || 'Instructor'}</h4>
                            <p className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded-full inline-block">Lecturer</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-bold border-2 border-white shadow-sm ring-2 ring-violet-50">
                            <img src={user.avatar_url || user.avatar || "https://i.pravatar.cc/150?u=student"} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-8 overflow-y-auto min-h-[calc(100vh-80px)] bg-slate-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default LecturerLayout;