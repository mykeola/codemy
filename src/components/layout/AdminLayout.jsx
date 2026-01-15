import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, ShoppingCart, Users, FileText, Settings, 
    Bell, Search, Menu, Globe, Moon, Maximize, ChevronDown, 
    Layers, Image, MapPin, LogOut, ShoppingBag, Video // <--- 1. ADDED ICON
} from 'lucide-react';

import SidebarProfile from '../SidebarProfile'; 

const AdminLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [openMenus, setOpenMenus] = useState({ ecommerce: true }); 
    const location = useLocation();

    const toggleMenu = (menu) => {
        setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
    };

    return (
        <div className="flex h-screen bg-[#F2F7FB] font-sans text-slate-600">
            
            {/* --- SIDEBAR --- */}
            <aside className={`${isSidebarOpen ? 'w-[260px]' : 'w-20'} bg-white border-r border-slate-100 transition-all duration-300 flex flex-col fixed h-full z-30`}>
                
                {/* Logo */}
                <div className="h-20 flex items-center px-6 border-b border-slate-50 flex-shrink-0">
                    <div className="flex items-center space-x-2">
                        <div className="bg-primary p-1.5 rounded-lg text-white">
                            <span className="font-bold text-xl">Ep</span>
                        </div>
                        {isSidebarOpen && <span className="text-2xl font-bold text-dark">Admin</span>}
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
                    
                    {/* Section: Main Home */}
                    <p className={`text-xs font-bold text-slate-400 uppercase mb-3 mt-2 ${!isSidebarOpen && 'hidden'}`}>Main Home</p>
                    <Link to="/admin/dashboard" className="flex items-center px-4 py-3 bg-primary text-white rounded-xl shadow-lg shadow-violet-200 transition mb-4">
                        <LayoutDashboard size={20} />
                        {isSidebarOpen && <span className="ml-3 font-medium">Dashboard</span>}
                    </Link>

                    {/* Section: All Page */}
                    <p className={`text-xs font-bold text-slate-400 uppercase mb-3 mt-4 ${!isSidebarOpen && 'hidden'}`}>All Page</p>
                    
                    {/* Collapsible: Ecommerce (Courses) */}
                    <div>
                        <Link to="/admin/courses"
                            
                            className="w-full flex items-center justify-between px-4 py-3 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition"
                        >
                            <div className="flex items-center">
                                <ShoppingCart size={20} />
                                {isSidebarOpen && <span className="ml-3 font-medium">Courses</span>}
                            </div>
                            {isSidebarOpen && <span className="ml-3 font-medium"></span>} 
                        </Link>
                    
                    </div>

                    {/* --- ✅ NEW SECTION: MARKETPLACE --- */}
                    <div className="mt-2">
                        <Link 
                            to="/admin/products" 
                            className="flex items-center px-4 py-3 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition"
                        >
                            <ShoppingBag size={20} />
                            {isSidebarOpen && <span className="ml-3 font-medium">Marketplace</span>}
                        </Link>
                    </div>

                    <Link 
                        to="/admin/webinars" 
                        className="flex items-center px-4 py-3 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition mb-1"
                    >
                        <Video size={20} />
                        {isSidebarOpen && <span className="ml-3 font-medium">Live Webinars</span>}
                    </Link>

                    <Link 
                        to="/admin/users" 
                        className="flex items-center justify-between px-4 py-3 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition mt-1"
                    >
                        <div className="flex items-center">
                            <Users size={20} />
                            {isSidebarOpen && <span className="ml-3 font-medium">Users & Roles</span>}
                        </div>
                    </Link>

                    <Link 
                        to="/admin/reports" 
                        className="flex items-center justify-between px-4 py-3 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition mt-1"
                    >
                        <div className="flex items-center">
                            <FileText size={20} />
                            {isSidebarOpen && <span className="ml-3 font-medium">Reports</span>}
                        </div>
                    </Link>

                    <Link 
                        to="/plant-scanner" 
                        className="flex items-center justify-between px-4 py-3 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition mt-1"
                    >
                        <div className="flex items-center">
                            <FileText size={20} />
                            {isSidebarOpen && <span className="ml-3 font-medium">Scanner</span>}
                        </div>
                    </Link>

                    

                    <p className={`text-xs font-bold text-slate-400 uppercase mb-3 mt-6 ${!isSidebarOpen && 'hidden'}`}>Setting</p>
                    <Link 
                        to="/admin/settings" 
                        className="flex items-center px-4 py-3 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition"
                    >
                        <Settings size={20} />
                        {isSidebarOpen && <span className="ml-3 font-medium">Settings</span>}
                    </Link>
                </nav>

                <SidebarProfile isOpen={isSidebarOpen} />
            </aside>

            {/* --- MAIN CONTENT WRAPPER --- */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-[260px]' : 'ml-20'}`}>
                
                {/* HEADER */}
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-20">
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-slate-500 hover:text-primary">
                            <Menu size={24} />
                        </button>
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input 
                                type="text" 
                                placeholder="Search here..." 
                                className="pl-10 pr-4 py-2.5 rounded-xl bg-[#F9F9FC] border-none focus:ring-0 w-80 text-sm text-slate-600 placeholder:text-slate-400"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-5">
                        <button className="text-slate-400 hover:text-primary relative">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        
                        <div className="flex items-center space-x-3 pl-4 border-l border-slate-100">
                            {/* <img src={user.avatar_url || user.avatar || "https://i.pravatar.cc/150?u=student"} alt="Profile" className="w-full h-full object-cover" /> */}

                        </div>
                    </div>
                </header>

                {/* CONTENT */}
                <main className="p-8 overflow-y-auto bg-[#F2F7FB] min-h-[calc(100vh-80px)]">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;