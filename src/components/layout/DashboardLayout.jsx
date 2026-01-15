import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, BookOpen, FileText, Calendar, MessageSquare, 
    Settings, LogOut, Menu, Search, Bell, User 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const DashboardLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const { user, logout } = useAuth();
    const location = useLocation();

    const menuItems = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: BookOpen, label: "My Courses", path: "/my-courses" },
        // { icon: FileText, label: "Assignments", path: "/assignments" },
        { icon: Calendar, label: "Webinars", path: "/webinars" },
        { icon: MessageSquare, label: "Messages", path: "/messages" },
        { icon: User, label: "Library", path: "/library" },
        { icon: Settings, label: "My Profile", path: "/profile" },
        

    ];

    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-600">
            
            {/* --- SIDEBAR --- */}
            <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-100 transition-all duration-300 flex flex-col fixed h-full z-20`}>
                {/* Logo */}
                <div className="h-20 flex items-center justify-center border-b border-slate-50">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-primary p-1.5 rounded-lg text-white">
                            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        {isSidebarOpen && <span className="text-xl font-bold text-dark">Edupath</span>}
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link 
                                key={item.path} 
                                to={item.path}
                                className={`flex items-center px-4 py-3 rounded-xl transition-colors ${
                                    isActive 
                                    ? 'bg-primary text-white shadow-lg shadow-violet-200' 
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
                                }`}
                            >
                                <item.icon size={20} />
                                {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-50">
                    <button onClick={logout} className="flex items-center w-full px-4 py-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition">
                        <LogOut size={20} />
                        {isSidebarOpen && <span className="ml-3 font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* --- MAIN CONTENT WRAPPER --- */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
                
                {/* TOP HEADER */}
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10">
                    {/* Left: Toggle & Search */}
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-slate-500 hover:text-primary">
                            <Menu size={24} />
                        </button>
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search here..." 
                                className="pl-10 pr-4 py-2 rounded-full bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 w-64 text-sm"
                            />
                        </div>
                    </div>

                    {/* Right: Actions & Profile */}
                    <div className="flex items-center space-x-6">
                        <button className="relative text-slate-500 hover:text-primary transition">
                            <Bell size={22} />
                            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        
                        <div className="flex items-center space-x-3 border-l border-slate-100 pl-6">
                            <div className="text-right hidden md:block">
                                <h4 className="text-sm font-bold text-dark">{user?.name || "Student User"}</h4>
                                <p className="text-xs text-slate-400">Student</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border border-slate-100">
                                <img src={user.avatar || user.avatar_url || "https://i.pravatar.cc/150?u=student"} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;