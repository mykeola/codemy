import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, ShoppingCart, ChevronDown, User as UserIcon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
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

    const handleProfileClick = () => {
        if (user) {
            // Redirect based on role
            if (user.role === 'lecturer') navigate('/lecturer/dashboard');
            else if (user.role === 'admin') navigate('/admin/dashboard');
            else navigate('/dashboard');
        } else {
            navigate('/login');
        }
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white py-4 border-b border-slate-100'}`}>
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                
                {/* --- 1. LOGO --- */}
                <Link to="/" className="flex items-center space-x-2">
                    <div className="w-8 h-8 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-primary" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                        </svg>
                    </div>
                    <span className="text-2xl font-bold text-dark tracking-tight">
                        {settings.platform_name}
                    </span>
                </Link>

                {/* --- 2. CENTER LINKS --- */}
                <div className="hidden md:flex items-center space-x-8 font-medium text-slate-700">
                    <Link to="/" className="hover:text-primary transition">Home</Link>
                    <Link to="/courses" className="hover:text-primary transition">Courses</Link>
                    <Link to="/marketplace" className="hover:text-primary transition">Marketplace</Link>
                    <Link to="/webinars" className="hover:text-primary transition">Live Classes</Link>
                    <Link to="/plant-scanner" className="hover:text-primary transition">Scanner</Link>
                    <Link to="/contact" className="hover:text-primary transition">Contact</Link>
                </div>

                {/* --- 3. RIGHT ICONS --- */}
                <div className="hidden md:flex items-center space-x-5">
                    
                    {/* Cart Icon (Now Dynamic) */}
                    <button 
                        onClick={() => setIsCartOpen(true)} // Open Drawer
                        className="relative w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-md hover:bg-violet-700 transition"
                    >
                        <ShoppingCart size={20} />
                        {cartItems.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-xs font-bold text-white w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                                {cartItems.length}
                            </span>
                        )}
                    </button>

                    {/* Profile Avatar Logic */}
                    <button 
                        onClick={handleProfileClick}
                        className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 hover:border-primary transition flex items-center justify-center bg-slate-50 text-slate-400"
                    >
                        {user ? (
                            <img 
                                src={user.avatar_url || user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`} 
                                alt="Profile" 
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <UserIcon size={20} />
                        )}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-dark" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 px-4 py-4 flex flex-col space-y-4 shadow-xl">
                    <Link to="/" className="text-slate-600 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/courses" className="text-slate-600 font-medium" onClick={() => setIsOpen(false)}>Courses</Link>
                    <Link to="/marketplace" className="text-slate-600 font-medium" onClick={() => setIsOpen(false)}>Marketplace</Link>
                    <Link to="/webinars" className="text-slate-600 font-medium" onClick={() => setIsOpen(false)}>Live Classes</Link>
                    <Link to="/login" className="text-primary font-bold" onClick={() => setIsOpen(false)}>Login / Dashboard</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;