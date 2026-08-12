import { useState } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import ImageLink from '../../components/ImageLink';
import { CheckCircle, Loader, Eye, EyeOff } from 'lucide-react';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const plan = searchParams.get('plan');
    const settings = useSettings();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [terms, setTerms] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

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
            if (location.state?.from) {
                navigate(location.state.from, { replace: true });
            } else if (plan === 'premium') {
                navigate('/subscribe', { replace: true });
            } else {
                navigate('/dashboard', { replace: true });
            }
        } else {
            setError(result.message);
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800/50 w-full max-w-md p-8 md:p-10 relative z-10">

                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 justify-center mb-6 py-2 px-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                        <div className="w-10 h-10 flex items-center justify-center">
                            <ImageLink />
                        </div>
                        <span className="text-3xl font-black text-white tracking-tight">{settings.platform_name}</span>
                    </Link>
                    <h2 className="text-2xl font-black text-white">
                        {plan === 'premium' ? 'Create Premium Account' : 'Create Free Account'}
                    </h2>
                    {plan === 'premium' && (
                        <p className="text-sm text-slate-400 mt-2 font-medium">
                            Signup now to unlock the complete subscription pool.
                        </p>
                    )}
                </div>

                {/* Error Display */}
                {error && (
                    <div className="bg-red-500/10 text-red-400 p-4 rounded-xl text-sm mb-6 text-center font-bold border border-red-500/20">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-bold text-slate-300 mb-2 ml-1">Your Name:</label>
                            <input
                                id="name" type="text" placeholder="Harry" value={name} onChange={e => setName(e.target.value)}
                                className="w-full px-5 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-slate-300 mb-2 ml-1">Email Address:</label>
                            <input
                                id="email" type="email" placeholder="name@example.com" value={email} onChange={e => setEmail(e.target.value)}
                                className="w-full px-5 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-bold text-slate-300 mb-2 ml-1">Password:</label>
                            <div className="relative">
                                <input
                                    id="password" type={showPassword ? 'text' : 'password'} placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)}
                                    className="w-full px-5 py-3.5 pr-12 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-emerald-400 focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 p-1">
                        <label className="flex items-center space-x-3 cursor-pointer group">
                            <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${terms ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-slate-950 border-slate-800 group-hover:border-emerald-500'}`}>
                                {terms && <CheckCircle size={14} className="text-white" />}
                            </div>
                            <input
                                type="checkbox" id="terms" checked={terms} onChange={() => setTerms(!terms)}
                                className="hidden"
                            />
                            <span className="text-sm text-slate-400 font-medium group-hover:text-slate-300 transition-colors">
                                I Accept <a href="#" className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors">Terms And Condition</a>
                            </span>
                        </label>
                    </div>

                    <button
                        type="submit" disabled={loading}
                        className={`w-full py-4 rounded-xl font-black text-white transition-all shadow-lg shadow-emerald-500/10 flex justify-center items-center gap-2
                            ${loading ? 'bg-emerald-500/50 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400 hover:-translate-y-0.5 shadow-emerald-500/20'}`}
                    >
                        {loading && <Loader size={18} className="animate-spin" />}
                        {loading ? 'Creating Account...' : 'Sign Up Now'}
                    </button>
                </form>

                <div className="text-center mt-8 text-sm font-bold text-slate-500">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        state={{ from: location.state?.from }}
                        className="text-emerald-400 hover:text-white transition-colors ml-1"
                    >
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;