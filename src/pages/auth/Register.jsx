import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom'; // <--- Added useLocation
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const location = useLocation(); // <--- 1. Get the baton (saved URL)
    const settings = useSettings();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [terms, setTerms] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // 1. Frontend Validation
        if (!terms) {
            setError("You must accept the Terms and Conditions.");
            setLoading(false);
            return;
        }

        // 2. Call the Backend
        const result = await register(name, email, password);

        if (result.success) {
            // 3. CHECK: Where should we go?
            // If we have a saved location (like a course page), go there.
            // Otherwise, go to the dashboard.
            const destination = location.state?.from || '/dashboard';
            navigate(destination, { replace: true });
        } else {
            setError(result.message);
        }
        
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-md p-8 md:p-10">
                
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 justify-center mb-6">
                        <div className="w-10 h-10 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-primary" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                            </svg>
                        </div>
                        <span className="text-3xl font-bold text-dark tracking-tight">{settings.platform_name}</span>
                    </Link>
                    <h2 className="text-2xl font-bold text-dark">Signup</h2>
                </div>

                {/* Error Display */}
                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm mb-6 text-center font-medium border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-dark mb-2">Your Name:</label>
                        <input 
                            id="name" type="text" placeholder="Harry" value={name} onChange={e => setName(e.target.value)}
                            className="w-full px-4 py-3 rounded-md border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition text-slate-700"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-dark mb-2">Email Address:</label>
                        <input 
                            id="email" type="email" placeholder="name@example.com" value={email} onChange={e => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-md border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition text-slate-700"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-dark mb-2">Password:</label>
                        <input 
                            id="password" type="password" placeholder="Password:" value={password} onChange={e => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-md border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition text-slate-700"
                            required
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        <input 
                            type="checkbox" id="terms" checked={terms} onChange={() => setTerms(!terms)}
                            className="w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary"
                        />
                        <label htmlFor="terms" className="text-sm text-slate-600">
                            I Accept <a href="#" className="text-primary hover:underline">Terms And Condition</a>
                        </label>
                    </div>
                    <button 
                        type="submit" disabled={loading}
                        className={`w-full py-3.5 rounded-md font-bold text-white transition shadow-lg shadow-violet-200 ${loading ? 'bg-violet-400 cursor-not-allowed' : 'bg-primary hover:bg-violet-700'}`}
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <div className="text-center mt-8 text-sm font-medium text-slate-600">
                    Already have an account?{' '}
                    <Link 
                        to="/login" 
                        state={{ from: location.state?.from }} // <--- 4. Pass the baton back to Login if they switch
                        className="text-dark font-bold hover:text-primary transition ml-1"
                    >
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;