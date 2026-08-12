import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, BookOpen, FileText, Calendar, MessageSquare, 
    Settings, LogOut, Menu, Search, Bell, User, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';


const DashboardLayout = () => {
    // Default to true on desktop, false on mobile
    const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
    const { user, logout } = useAuth();
    const location = useLocation();
    const settings = useSettings();

    // Close sidebar on navigation for mobile/tablet
    useEffect(() => {
        if (window.innerWidth < 1024) {
            setSidebarOpen(false);
        }
    }, [location.pathname]);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setSidebarOpen(true);
            } else {
                setSidebarOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const menuItems = [
        { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: BookOpen, label: "My Courses", path: "/my-courses" },
        { icon: Calendar, label: "Webinars", path: "/webinars" },
        { icon: MessageSquare, label: "Messages", path: "/messages" },
        { icon: User, label: "Library", path: "/library" },
        { icon: Settings, label: "My Profile", path: "/profile" },
    ];

    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-600 overflow-hidden">
            
            {/* --- BACKDROP (Mobile/Tablet Only) --- */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* --- SIDEBAR --- */}
            <aside className={`
                ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 lg:translate-x-0 lg:w-20'} 
                bg-white border-r border-slate-100 transition-all duration-300 flex flex-col fixed lg:relative h-full z-40 
            `}>
                {/* Logo */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-slate-50">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-primary p-1.5 rounded-lg text-white">
                            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        {(isSidebarOpen || window.innerWidth < 1024) && (
                            <span className="text-xl font-bold text-dark">{settings.platform_name}</span>
                        )}
                    </Link>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        const showLabel = isSidebarOpen || window.innerWidth < 1024;
                        
                        return (
                            <Link 
                                key={item.path} 
                                to={item.path}
                                className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                                    isActive 
                                    ? 'bg-primary text-white shadow-lg shadow-violet-200/50' 
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
                                }`}
                                title={!showLabel ? item.label : ""}
                            >
                                <item.icon size={20} className={isActive ? 'animate-pulse' : ''} />
                                {showLabel && <span className="ml-3 font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-50">
                    <button onClick={logout} className="flex items-center w-full px-4 py-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all group">
                        <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* --- MAIN CONTENT WRAPPER --- */}
            <div className={`flex-1 flex flex-col h-full overflow-hidden`}>
                
                {/* TOP HEADER */}
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-4 md:px-8 shrink-0 sticky top-0 z-20">
                    {/* Left: Toggle & Search */}
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={() => setSidebarOpen(!isSidebarOpen)} 
                            className="p-2 rounded-lg bg-slate-50 text-slate-500 hover:text-primary hover:bg-slate-100 transition-colors"
                        >
                            <Menu size={20} />
                        </button>
                        <div className="relative hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input 
                                type="text" 
                                placeholder="Search courses..." 
                                className="pl-10 pr-4 py-2 rounded-full bg-slate-50 border-none focus:ring-2 focus:ring-primary/20 w-48 md:w-64 text-sm"
                            />
                        </div>
                    </div>

                    {/* Right: Actions & Profile */}
                    <div className="flex items-center space-x-3 md:space-x-6">
                        <button className="relative p-2 rounded-lg text-slate-500 hover:text-primary hover:bg-slate-50 transition">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        
                        <div className="flex items-center space-x-3 border-l border-slate-100 pl-3 md:pl-6">
                            <div className="text-right hidden sm:block">
                                <h4 className="text-sm font-bold text-dark">{user?.name || "Student User"}</h4>
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Student</p>
                            </div>
                            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100">
                                <img 
                                    src={user?.avatar_url || user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=6366f1&color=fff`} 
                                    alt="Profile" 
                                    className="w-full h-full object-cover" 
                                />
                            </div>
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;