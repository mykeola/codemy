import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
    LayoutDashboard, Video, BarChart2, LogOut, Menu, 
    BookOpen, FileQuestion, UploadCloud, X, Calendar, 
    Settings, MessageSquare
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const LecturerLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/lecturer/login');
    };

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
        { icon: LayoutDashboard, label: "Overview", path: "/lecturer/dashboard" },
        { icon: BarChart2, label: "Earnings", path: "/lecturer/earnings" },
        { icon: Video, label: "My Courses", path: "/lecturer/courses" },
        { icon: UploadCloud, label: "Digital Store", path: "/lecturer/products" },
        { icon: FileQuestion, label: "My Quizzes", path: "/lecturer/quizzes" },
        { icon: MessageSquare, label: "Messages", path: "/lecturer/messages" },
        { icon: Calendar, label: "Webinars", path: "/webinars" },
        { icon: Settings, label: "My Profile", path: "/lecturer/profile" },
    ];

    const isActive = (path) => {
        if (path === '/lecturer/dashboard') return location.pathname === path;
        return location.pathname.startsWith(path);
    };

    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-600 overflow-hidden">
            
            {/* BACKDROP (Mobile/Tablet Only) */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside className={`
                ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 lg:translate-x-0 lg:w-20'} 
                bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col fixed lg:relative h-full z-40
            `}>
                
                {/* Logo Area */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800 shrink-0">
                     <span className="text-xl font-bold text-white tracking-tight">
                        {(isSidebarOpen || window.innerWidth < 1024) ? 'Mentor Portal' : 'MP'}
                     </span>
                     <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
                        <X size={20} />
                     </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">
                    {menuItems.map((item) => {
                        const active = isActive(item.path);
                        const showLabel = isSidebarOpen || window.innerWidth < 1024;

                        return (
                            <Link 
                                key={item.path} 
                                to={item.path}
                                className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${
                                    active 
                                        ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/40' 
                                        : 'hover:bg-slate-800 hover:text-white'
                                }`}
                                title={!showLabel ? item.label : ""}
                            >
                                <item.icon size={20} className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                                {showLabel && <span className="ml-3 font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-800">
                    <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-slate-400 hover:text-white hover:bg-red-500/10 rounded-lg transition group">
                        <LogOut size={20} className="group-hover:text-red-400 transition-colors" />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT WRAPPER */}
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                
                {/* Top Header */}
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 sticky top-0 z-10 shadow-sm">
                    <button 
                        onClick={() => setSidebarOpen(!isSidebarOpen)} 
                        className="text-slate-500 hover:text-primary transition p-2 rounded-lg bg-slate-50 hover:bg-slate-100"
                    >
                        <Menu size={24} />
                    </button>
                    
                    <div className="flex items-center space-x-3 md:space-x-4">
                        <div className="text-right hidden sm:block">
                            <h4 className="text-sm font-bold text-slate-800">{user?.name || 'Mentor'}</h4>
                            <p className="text-[10px] text-slate-500 font-black tracking-widest uppercase bg-slate-100 px-2 py-0.5 rounded-full inline-block">Mentor</p>
                        </div>
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-violet-100 flex items-center justify-center border-2 border-white shadow-sm ring-2 ring-violet-50 overflow-hidden">
                            <img 
                                src={user?.avatar_url || user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=7c3aed&color=fff`} 
                                alt="Profile" 
                                className="w-full h-full object-cover" 
                            />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-50 custom-scrollbar">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default LecturerLayout;