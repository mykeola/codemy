import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Loader, AlertCircle, CheckCircle } from 'lucide-react';
import ImageLink from '../../components/ImageLink';
import { useSettings } from '../../context/SettingsContext';
import api from '../../api/axios';

const ResetPassword = () => {
    const settings = useSettings();
    const navigate = useNavigate();
    const location = useLocation();

    // Extract params from URL: ?token=xxx&email=xxx&role=xxx
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get('token');
    const email = queryParams.get('email');
    const role = queryParams.get('role');

    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        // Basic validation that URL contains required params
        if (!token || !email || !role) {
            setError("Invalid or missing reset token. Please request a new password reset link.");
        }
    }, [token, email, role]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (password !== passwordConfirmation) {
            setError("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post('/auth/reset-password', {
                email,
                role,
                token,
                password,
                password_confirmation: passwordConfirmation
            });

            setMessage(response.data.message || 'Password successfully reset!');
            
            // Redirect to login after a short delay
            setTimeout(() => {
                navigate('/login', { replace: true });
            }, 3000);

        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.errors?.password?.[0] || 'Failed to reset password. The link might be expired.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800/50 w-full max-w-md p-6 md:p-8 relative z-10">
                
                {/* Header */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center space-x-2 justify-center mb-4 py-1.5 px-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                        <div className="w-8 h-8 flex items-center justify-center">
                            <ImageLink />
                        </div>
                        <span className="text-2xl font-black text-white tracking-tight">{settings?.platform_name || 'Edupath'}</span>
                    </div>
                    <h2 className="text-xl font-black text-white">Create New Password</h2>
                    <p className="text-slate-400 text-sm mt-2">
                        For <span className="text-emerald-400 font-bold">{email}</span> ({role})
                    </p>
                </div>

                {error && (
                    <div className="bg-red-500/10 text-red-400 p-3 rounded-xl text-xs mb-5 flex items-center gap-2 font-bold border border-red-500/20">
                        <AlertCircle size={14} className="shrink-0" /> 
                        <span>{error}</span>
                    </div>
                )}

                {message && (
                    <div className="bg-emerald-500/10 text-emerald-400 p-3 rounded-xl text-xs mb-5 flex flex-col gap-1 font-bold border border-emerald-500/20">
                        <div className="flex items-center gap-2">
                            <CheckCircle size={14} className="shrink-0" /> 
                            <span>{message}</span>
                        </div>
                        <span className="text-[10px] text-emerald-500/70 ml-5">Redirecting to login...</span>
                    </div>
                )}

                {/* Only show form if we have the params and haven't succeeded yet */}
                {!message && (!token || !email || !role) ? (
                    <div className="mt-6 text-center">
                        <button 
                            onClick={() => navigate('/forgot-password')}
                            className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-700 transition"
                        >
                            Request New Link
                        </button>
                    </div>
                ) : !message ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        
                        {/* New Password */}
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="New Password"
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

                        {/* Confirm Password */}
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Confirm New Password"
                                value={passwordConfirmation}
                                onChange={e => setPasswordConfirmation(e.target.value)}
                                className="w-full px-5 py-3 pr-12 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3.5 rounded-xl font-black text-white transition-all shadow-lg shadow-emerald-500/10 flex justify-center items-center gap-2 text-sm mt-2
                                ${loading ? 'bg-emerald-500/50 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400 hover:-translate-y-0.5 shadow-emerald-500/20'}`}
                        >
                            {loading && <Loader className="animate-spin" size={16} />}
                            {loading ? 'Resetting Password...' : 'Save New Password'}
                        </button>
                    </form>
                ) : null}

            </div>
        </div>
    );
};

export default ResetPassword;
