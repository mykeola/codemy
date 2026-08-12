import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, ShoppingCart, ChevronDown, User as UserIcon, Activity, LayoutDashboard } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isToolsOpen, setIsToolsOpen] = useState(false);
    const settings = useSettings();

    // --- CONNECT TO CONTEXTS ---
    const { cartItems, setIsCartOpen } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getDashboardPath = () => {
        if (!user) return '/login';
        
        switch (user.role) {
            case 'admin':
            case 'super_admin':
                return '/admin/dashboard';
            case 'lecturer':
                return '/lecturer/dashboard';
            case 'student':
            default:
                return '/dashboard';
        }
    };

    const handleProfileClick = () => {
        navigate(getDashboardPath());
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled
            ? 'bg-slate-950/80 backdrop-blur-md shadow-lg shadow-black/20 py-3 border-b border-white/10'
            : 'bg-transparent py-5 border-b border-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">

                {/* --- 1. LOGO --- */}
                <Link to="/" className="flex items-center space-x-2 group">
                    <div className="w-10 h-10 flex items-center justify-center bg-emerald-500/10 rounded-xl border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-all duration-300">
                        <img 
                            src={"/codemy-logo-transparent.png"} 
                            className="w-full h-full p-2 object-contain group-hover:scale-110 transition-transform duration-300" 
                            alt={`${settings.platform_name || 'Codemy'} Logo`} 
                        />
                    </div>
                    <span className="text-2xl font-black tracking-tight text-white group-hover:text-emerald-400 transition-colors duration-300">
                        {settings.platform_name || 'Codemy'}
                    </span>
                </Link>

                {/* --- 2. CENTER LINKS --- */}
                <div className="hidden lg:flex items-center space-x-6 font-medium text-slate-300 text-sm">
                    <Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link>
    <Link to="/courses" className="hover:text-emerald-400 transition-colors">Courses</Link>
    <Link to="/marketplace" className="hover:text-emerald-400 transition-colors">Store</Link>
    <Link to="/mentors" className="hover:text-emerald-400 transition-colors">Mentors</Link>
    <Link to="/webinars" className="hover:text-emerald-400 transition-colors">Webinars</Link>

    {/* 🔽 TOOLS DROPDOWN */}
    <div className="relative group">
        <button className="hover:text-emerald-400 transition-colors flex items-center gap-1">
            Tools
            <svg 
                className="w-4 h-4 mt-[2px] group-hover:rotate-180 transition-transform duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
        </button>

        <div className="absolute left-0 mt-3 w-52 bg-white text-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-slate-100">
            
            <Link 
                to="/plant-scanner" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                AI Plant Scanner
            </Link>

            <Link 
                to="https://drive.google.com/file/d/1daleoKKaPQdFJhzU1u-8xy36Am62iE1f/view?usp=sharing" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Marketing & Communication
            </Link>

            <Link 
                to="https://drive.google.com/file/d/15516hjx4yYah8nj3WH2W_2V6OtKoPjqD/view" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Carbon Balance Calculator for Value Chain
            </Link>

            <Link 
                to="https://drive.google.com/file/d/1leU8UXcQeraOmb_mX0asgqVl6sJ7JeWu/view" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Biodiversity Integrated, Assessment & Computation Tool
            </Link>

            <Link 
                to="/idea-valuation" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Idea Valuation
            </Link>

            <Link 
                to="/business-testing" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Business Testing
            </Link>

            <Link 
                to="/market-research" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Market Research & Analysis
            </Link>

            <Link 
                to="/business-finance" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Business Finance
            </Link>

            <Link 
                to="/business-plan" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Business Plan Generator
            </Link>

            <Link 
                to="/business-model-canvas" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Business Model Canvas
            </Link>

            <Link 
                to="/pitchdeck" 
                className="block px-4 py-2 hover:bg-slate-100 text-sm">
                Pitch Deck Generator
            </Link>            

        </div>
    </div>

    <Link to="/plant-scanner" className="hover:text-emerald-400 transition-colors">Scanner</Link>
    <Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link>

                    {user && (
                        <Link 
                            to={getDashboardPath()} 
                            className="bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-lg font-bold text-xs hover:bg-emerald-500/20 transition-all border border-emerald-500/20 flex items-center gap-2"
                        >
                            <LayoutDashboard size={14} /> 
                            {user.role === 'admin' || user.role === 'super_admin' ? 'Admin Panel' : user.role === 'lecturer' ? 'Mentor Panel' : 'Dashboard'}
                        </Link>
                    )}
                </div>

                {/* --- 3. RIGHT ICONS --- */}
                <div className="hidden md:flex items-center space-x-5">

                    {/* Quota Indicator (Students Only) */}
                    {user && user.role === 'student' && user.quota_status && (
                        <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-900/50 rounded-xl border border-white/5 group hover:border-emerald-500/30 transition-all duration-300">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                <Activity size={16} className="group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider leading-none">Limit Left</span>
                                <span className="text-sm font-black text-white leading-none mt-1">
                                    {user.quota_status.remaining}
                                    <span className="text-[10px] text-slate-500 font-normal ml-1">/ {user.quota_status.limit}</span>
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Cart Icon (Now Dynamic) */}
                    <button
                        onClick={() => setIsCartOpen(true)} // Open Drawer
                        className="relative w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-slate-300 shadow-md border border-slate-800 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300"
                    >
                        <ShoppingCart size={18} />
                        {cartItems.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-emerald-500 text-xs font-bold text-white w-5 h-5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                                {cartItems.length}
                            </span>
                        )}
                    </button>

                    {/* Profile Avatar Logic */}
                    <button
                        onClick={handleProfileClick}
                        className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-800 hover:border-emerald-500 transition-all duration-300 flex items-center justify-center bg-slate-900 text-slate-400"
                    >
                        {user ? (
                            <img
                                src={user.avatar_url || user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=10b981&color=fff`}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <UserIcon size={18} />
                        )}
                    </button>
                    {!user && (
                        <button
                            onClick={() => navigate('/login')}
                            className="px-5 py-2 text-sm font-bold bg-emerald-500 text-white rounded-full hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                        >
                            Sign In
                        </button>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-300 hover:text-emerald-400 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 absolute w-full left-0 px-6 py-6 flex flex-col space-y-5 shadow-2xl h-screen">
                    <Link to="/" className="text-lg text-slate-300 font-semibold hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/courses" className="text-lg text-slate-300 font-semibold hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Courses</Link>
                    <Link to="/marketplace" className="text-lg text-slate-300 font-semibold hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Store</Link>
                    <Link to="/mentors" className="text-lg text-slate-300 font-semibold hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Mentors</Link>
                    <Link to="/webinars" className="text-lg text-slate-300 font-semibold hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Webinars</Link>
                    
                    {/* MOBILE TOOLS DROP-DOWN */}
                    <div className="flex flex-col space-y-3">
                        <button 
                            onClick={() => setIsToolsOpen(!isToolsOpen)}
                            className="text-lg text-slate-300 font-semibold hover:text-emerald-400 transition-colors flex items-center justify-between w-full"
                        >
                            Tools
                            <ChevronDown size={20} className={`transform transition-transform duration-200 ${isToolsOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {isToolsOpen && (
                            <div className="pl-4 flex flex-col space-y-3 border-l border-emerald-500/20 ml-1">
                                <Link to="/plant-scanner" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>AI Plant Scanner</Link>
                                <Link to="https://drive.google.com/file/d/1daleoKKaPQdFJhzU1u-8xy36Am62iE1f/view?usp=sharing" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Marketing & Communication</Link>
                                <Link to="https://drive.google.com/file/d/15516hjx4yYah8nj3WH2W_2V6OtKoPjqD/view" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Carbon Balance Calculator</Link>
                                <Link to="https://drive.google.com/file/d/1leU8UXcQeraOmb_mX0asgqVl6sJ7JeWu/view" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Biodiversity tool</Link>
                                <Link to="/idea-valuation" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Idea Valuation</Link>
                                <Link to="/business-testing" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Business Testing</Link>
                                <Link to="/market-research" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Market Research & Analysis</Link>
                                <Link to="/business-finance" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Business Finance</Link>
                                <Link to="/business-plan" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Business Plan Generator</Link>
                                <Link to="/business-model-canvas" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Business Model Canvas</Link>
                                <Link to="/pitchdeck" className="text-base text-slate-400 hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Pitch Deck Generator</Link>
                            </div>
                        )}
                    </div>
                    <Link to="/contact" className="text-lg text-slate-300 font-semibold hover:text-emerald-400 transition-colors" onClick={() => setIsOpen(false)}>Contact</Link>
                    
                    <div className="pt-4 mt-2 border-t border-slate-800 flex flex-col gap-4">
                        {user && user.role === 'student' && user.quota_status && (
                            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                        <Activity size={20} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Course Quota</span>
                                        <span className="text-white font-black">{user.quota_status.remaining} Left this month</span>
                                    </div>
                                </div>
                                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md">
                                    {user.quota_status.limit} Total
                                </span>
                            </div>
                        )}
                        {user ? (
                            <button onClick={() => { setIsOpen(false); handleProfileClick(); }} className="w-full py-3 bg-slate-900 border border-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-2">
                                <LayoutDashboard size={18} /> 
                                {user.role === 'admin' || user.role === 'super_admin' ? 'Go to Admin Panel' : user.role === 'lecturer' ? 'Go to Mentor Panel' : 'Go to Student Dashboard'}
                            </button>
                        ) : (
                            <button onClick={() => { setIsOpen(false); navigate('/login'); }} className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20">
                                Sign In / Register
                            </button>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;