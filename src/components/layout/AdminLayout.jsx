import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, ShoppingCart, Users, FileText, Settings, 
    Bell, Search, Menu, Globe, Moon, Maximize, ChevronDown, 
    Layers, Image, MapPin, LogOut, ShoppingBag, Video, X
} from 'lucide-react';

import SidebarProfile from '../SidebarProfile'; 

const AdminLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
    const [openMenus, setOpenMenus] = useState({ ecommerce: true }); 
    const location = useLocation();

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

    const toggleMenu = (menu) => {
        setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
    };

    return (
        <div className="flex h-screen bg-[#F2F7FB] font-sans text-slate-600 overflow-hidden">
            
            {/* --- BACKDROP (Mobile/Tablet Only) --- */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* --- SIDEBAR --- */}
            <aside className={`
                ${isSidebarOpen ? 'translate-x-0 w-[260px]' : '-translate-x-full w-[260px] lg:translate-x-0 lg:w-20'} 
                bg-white border-r border-slate-100 transition-all duration-300 flex flex-col fixed lg:relative h-full z-50
            `}>
                
                {/* Logo */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-slate-50 flex-shrink-0">
                    <div className="flex items-center space-x-2 text-primary">
                        <div className="bg-primary p-1.5 rounded-lg text-white">
                            <span className="font-bold text-xl uppercase tracking-tighter">Admin</span>
                        </div>
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="text-2xl font-black tracking-tight text-slate-800">Panel</span>}
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
                    
                    {/* Section: Main Home */}
                    <p className={`text-[10px] font-black tracking-widest text-slate-400 uppercase mb-3 mt-2 ${!(isSidebarOpen || window.innerWidth < 1024) && 'hidden'}`}>Main Home</p>
                    <Link to="/admin/dashboard" className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 mb-4 ${location.pathname === '/admin/dashboard' ? 'bg-primary text-white shadow-lg shadow-violet-200' : 'text-slate-500 hover:bg-slate-50 hover:text-primary'}`}>
                        <LayoutDashboard size={20} />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Dashboard</span>}
                    </Link>

                    {/* Section: All Page */}
                    <p className={`text-[10px] font-black tracking-widest text-slate-400 uppercase mb-3 mt-4 ${!(isSidebarOpen || window.innerWidth < 1024) && 'hidden'}`}>Management</p>
                    
                    {/* Ecommerce (Courses) */}
                    <div>
                        <Link to="/admin/courses"
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${location.pathname.startsWith('/admin/courses') ? 'bg-violet-50 text-primary font-bold' : 'text-slate-500 hover:text-primary hover:bg-slate-50'}`}
                        >
                            <div className="flex items-center">
                                <ShoppingCart size={20} />
                                {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Courses</span>}
                            </div>
                        </Link>
                    </div>

                    {/* MARKETPLACE */}
                    <div className="mt-1">
                        <Link 
                            to="/admin/products" 
                            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${location.pathname.startsWith('/admin/products') ? 'bg-violet-50 text-primary font-bold' : 'text-slate-500 hover:text-primary hover:bg-slate-50'}`}
                        >
                            <ShoppingBag size={20} />
                            {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Marketplace</span>}
                        </Link>
                    </div>

                    <Link 
                        to="/admin/webinars" 
                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 mt-1 ${location.pathname.startsWith('/admin/webinars') ? 'bg-violet-50 text-primary font-bold' : 'text-slate-500 hover:text-primary hover:bg-slate-50'}`}
                    >
                        <Video size={20} />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Live Webinars</span>}
                    </Link>

                    <Link 
                        to="/admin/users" 
                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 mt-1 ${location.pathname.startsWith('/admin/users') ? 'bg-violet-50 text-primary font-bold' : 'text-slate-500 hover:text-primary hover:bg-slate-50'}`}
                    >
                        <Users size={20} />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Users & Roles</span>}
                    </Link>

                    <Link 
                        to="/admin/reports" 
                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 mt-1 ${location.pathname.startsWith('/admin/reports') ? 'bg-violet-50 text-primary font-bold' : 'text-slate-500 hover:text-primary hover:bg-slate-50'}`}
                    >
                        <FileText size={20} />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Reports</span>}
                    </Link>

                    <Link 
                        to="/plant-scanner" 
                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 mt-1 ${location.pathname === '/plant-scanner' ? 'bg-violet-50 text-primary font-bold' : 'text-slate-500 hover:text-primary hover:bg-slate-50'}`}
                    >
                        <Globe size={20} />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">Scanner</span>}
                    </Link>

                    <p className={`text-[10px] font-black tracking-widest text-slate-400 uppercase mb-3 mt-6 ${!(isSidebarOpen || window.innerWidth < 1024) && 'hidden'}`}>Settings</p>
                    <Link 
                        to="/admin/settings" 
                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${location.pathname === '/admin/settings' ? 'bg-violet-50 text-primary font-bold' : 'text-slate-500 hover:text-primary hover:bg-slate-50'}`}
                    >
                        <Settings size={20} />
                        {(isSidebarOpen || window.innerWidth < 1024) && <span className="ml-3 font-medium">System Config</span>}
                    </Link>
                </nav>

                <SidebarProfile isOpen={isSidebarOpen || window.innerWidth < 1024} />
            </aside>

            {/* --- MAIN CONTENT WRAPPER --- */}
            <div className="flex-1 flex flex-col h-full overflow-hidden transition-all duration-300">
                
                {/* HEADER */}
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-4 md:px-8 shrink-0 sticky top-0 z-20">
                    <div className="flex items-center space-x-4">
                        <button 
                            onClick={() => setSidebarOpen(!isSidebarOpen)} 
                            className="p-2 rounded-lg bg-[#F9F9FC] text-slate-500 hover:text-primary hover:bg-slate-100 transition-colors"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="relative hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search everything..." 
                                className="pl-10 pr-4 py-2.5 rounded-xl bg-[#F9F9FC] border-none focus:ring-0 w-48 md:w-80 text-sm text-slate-600 placeholder:text-slate-400"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 md:space-x-5">
                        <button className="p-2 text-slate-400 hover:text-primary relative transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        
                        <div className="flex items-center space-x-3 pl-3 md:pl-4 border-l border-slate-100">
                             <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border-2 border-white shadow-sm overflow-hidden">
                                <img src="https://ui-avatars.com/api/?name=Admin&background=4f46e5&color=fff" alt="Admin" className="w-full h-full object-cover" />
                             </div>
                        </div>
                    </div>
                </header>

                {/* CONTENT */}
                <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-[#F2F7FB] custom-scrollbar">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;