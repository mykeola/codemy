const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-white text-xl font-bold mb-4">Edupath</h3>
                    <p className="text-sm leading-relaxed">
                        Empowering students worldwide with accessible, high-quality education from top instructors.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-emerald-400">About Us</a></li>
                        <li><a href="#" className="hover:text-emerald-400">Services</a></li>
                        <li><a href="#" className="hover:text-emerald-400">Team</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Resources</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-emerald-400">Blog</a></li>
                        <li><a href="#" className="hover:text-emerald-400">Terms</a></li>
                        <li><a href="#" className="hover:text-emerald-400">Privacy</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Newsletter</h4>
                    <input 
                        type="email" 
                        placeholder="Your email" 
                        className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-700 focus:outline-none focus:border-emerald-500 mb-2" 
                    />
                    <button className="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700">Subscribe</button>
                </div>
            </div>
            <div className="text-center mt-12 pt-8 border-t border-slate-800 text-sm">
                © {new Date().getFullYear()} Edupath. Design by SwiftMint.
            </div>
        </footer>
    );
};

export default Footer;