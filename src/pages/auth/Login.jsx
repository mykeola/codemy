import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { CheckSquare, UserCircle, Loader, AlertCircle, Eye, EyeOff } from 'lucide-react';
import ImageLink from '../../components/ImageLink';
import { GoogleLogin } from '@react-oauth/google';

const Login = () => {
    const { login, googleLogin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const settings = useSettings();

    // 1. Smart Default: If URL contains 'lecturer', default to lecturer role
    const isLecturerRoute = location.pathname.includes('/lecturer');
    const [role, setRole] = useState(isLecturerRoute ? 'lecturer' : 'student');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Update role if user navigates back and forth
    useEffect(() => {
        if (location.pathname.includes('/admin')) setRole('admin');
        else if (location.pathname.includes('/lecturer')) setRole('lecturer');
    }, [location.pathname]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!email || !password) {
            setError("Please enter both email and password.");
            setLoading(false);
            return;
        }

        // Pass the selected role to AuthContext
        const success = await login(email, password, role);

        if (success) {
            // Handle Redirects
            if (role === 'admin' || role === 'super_admin') {
                navigate('/admin/dashboard', { replace: true });
            }
            else if (role === 'lecturer') {
                navigate('/lecturer/dashboard', { replace: true });
            }
            else {
                // Students return to previous page or dashboard
                const destination = location.state?.from || '/dashboard';
                navigate(destination, { replace: true });
            }
        } else {
            setError(`Invalid ${role} credentials. Please try again.`);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800/50 w-full max-w-md p-6 md:p-8 relative z-10">

                {/* Header */}
                <div className="text-center mb-6">
                    <Link to="/" className="inline-flex items-center space-x-2 justify-center mb-4 py-1.5 px-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                        <div className="w-8 h-8 flex items-center justify-center">
                            <ImageLink />
                        </div>
                        <span className="text-2xl font-black text-white tracking-tight">{settings?.platform_name || 'Edupath'}</span>
                    </Link>
                    <h2 className="text-xl font-black text-white">
                        {role === 'lecturer' ? 'Instructor Login' : role === 'admin' ? 'Admin Access' : 'Welcome Back'}
                    </h2>
                </div>

                {error && (
                    <div className="bg-red-500/10 text-red-400 p-3 rounded-xl text-xs mb-5 flex items-center gap-2 font-bold border border-red-500/20">
                        <AlertCircle size={14} /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Role Selector */}
                    <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Login as:</label>
                        <div className="relative">
                            <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition text-sm text-white bg-slate-950 appearance-none cursor-pointer font-bold"
                            >
                                <option value="student">Student Account</option>
                                <option value="lecturer">Instructor / Lecturer</option>
                                <option value="admin">Platform Admin</option>
                            </select>
                        </div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-3">
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="w-full px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                            required
                        />
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="w-full px-5 py-3 pr-12 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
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

                    {/* Checkbox & Forgot Password */}
                    <div className="flex items-center justify-between text-xs py-1">
                        <label className="flex items-center space-x-2 cursor-pointer group">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${rememberMe ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-slate-950 border-slate-800 group-hover:border-emerald-500'}`}>
                                {rememberMe && <CheckSquare size={12} fill="currentColor" />}
                            </div>
                            <input type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} className="hidden" />
                            <span className="text-slate-500 font-bold group-hover:text-emerald-400 transition-colors">Remember me</span>
                        </label>
                        <Link to="/forgot-password" className="text-slate-500 hover:text-emerald-400 font-bold transition-colors">
                            Forgot password?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3.5 rounded-xl font-black text-white transition-all shadow-lg shadow-emerald-500/10 flex justify-center items-center gap-2 text-sm
                            ${loading ? 'bg-emerald-500/50 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400 hover:-translate-y-0.5 shadow-emerald-500/20'}`}
                    >
                        {loading && <Loader className="animate-spin" size={16} />}
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>

                    {/* Google Login for Students Only */}
                    {role === 'student' && (
                        <div>
                            <div className="relative my-4">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-800"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-slate-900 text-slate-600 font-bold uppercase tracking-widest text-[9px]">Or</span>
                                </div>
                            </div>

                            <div className="flex justify-center scale-95">
                                <GoogleLogin
                                    onSuccess={async (credentialResponse) => {
                                        setLoading(true);
                                        const success = await googleLogin(credentialResponse.credential);
                                        if (success) {
                                            const destination = location.state?.from || '/dashboard';
                                            navigate(destination, { replace: true });
                                        } else {
                                            setError("Google login failed. Please try again.");
                                        }
                                        setLoading(false);
                                    }}
                                    onError={() => {
                                        setError("Google authentication failed.");
                                    }}
                                    useOneTap
                                    theme="filled_blue"
                                    shape="circle"
                                    width="100%"
                                />
                            </div>
                        </div>
                    )}
                </form>

                {/* Footer Links */}
                <div className="text-center mt-6 text-xs font-bold text-slate-500 space-y-3">
                    <div>
                        Don't have an account?
                        <Link to="/register" className="text-emerald-400 hover:text-white transition-colors ml-1.5">Sign Up for Free</Link>
                    </div>

                    <div className="pt-2 border-t border-slate-800/50">
                        Interested in teaching?
                        <Link to="/become-instructor" className="text-emerald-400/80 hover:text-emerald-400 transition-colors ml-1.5">
                            Join as Educator
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Login;