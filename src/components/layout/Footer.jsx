import { useSettings } from '../../context/SettingsContext';
import { Link } from 'react-router-dom';

const Footer = () => {
    const settings = useSettings();
    return (
        <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800/50 relative overflow-hidden">
            {/* Soft background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[150px]" />
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[150px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                <div className="space-y-6">
                    <Link to="/" className="flex items-center space-x-2 group w-fit">
                        <div className="w-8 h-8 flex items-center justify-center bg-emerald-500/10 rounded-lg border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-all duration-300">
                            <img 
                                src={"/codemy-logo-transparent.png"} 
                                className="w-full h-full p-1.5 object-contain group-hover:scale-110 transition-transform duration-300" 
                                alt={`${settings.platform_name || 'Codemy'} Logo`} 
                            />
                        </div>
                        <span className="text-xl font-black tracking-tight text-white group-hover:text-emerald-400 transition-colors duration-300">
                            {settings.platform_name || 'Codemy'}
                        </span>
                    </Link>
                    <p className="text-sm leading-relaxed text-slate-500">
                        Empowering students worldwide with accessible, high-quality education and premium tools from top instructors.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-6 tracking-wide">Company</h4>
                    <ul className="space-y-4 text-sm font-medium">
                        <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-emerald-400 transition-colors">Services</a></li>
                        <li><a href="#" className="hover:text-emerald-400 transition-colors">Team</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-6 tracking-wide">Resources</h4>
                    <ul className="space-y-4 text-sm font-medium">
                        <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
                        <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-6 tracking-wide">Newsletter</h4>
                    <p className="text-xs text-slate-500 mb-4">Subscribe to get the latest updates and courses directly to your inbox.</p>
                    <div className="space-y-3">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
                        />
                        <button className="w-full bg-emerald-500 text-white font-bold py-3 rounded-xl hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20 text-sm tracking-wide">
                            Subscribe Now
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="mt-16 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-600 relative z-10">
                    <div>
                        © {new Date().getFullYear()} {settings.platform_name || 'Codemy'}. All rights reserved.
                    </div>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-emerald-400 transition-colors">Twitter</a>
                        <a href="#" className="hover:text-emerald-400 transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-emerald-400 transition-colors">GitHub</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;