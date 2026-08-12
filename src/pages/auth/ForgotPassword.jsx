import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserCircle, Loader, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import ImageLink from '../../components/ImageLink';
import { useSettings } from '../../context/SettingsContext';
import api from '../../api/axios';

const ForgotPassword = () => {
    const settings = useSettings();
    const navigate = useNavigate();

    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        if (!email) {
            setError("Please enter your email address.");
            setLoading(false);
            return;
        }

        try {
            const response = await api.post('/auth/forgot-password', {
                email,
                role
            });

            setMessage(response.data.message || 'If an account exists, a reset link has been sent to your email.');
            // Clear email after success to prevent spamming easily
            setEmail('');
        } catch (err) {
            // Because of rate limiting and basic validation, we might still get 422 or 429
            setError(err.response?.data?.message || err.response?.data?.errors?.email?.[0] || 'An error occurred. Please try again later.');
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
                    <Link to="/" className="inline-flex items-center space-x-2 justify-center mb-4 py-1.5 px-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                        <div className="w-8 h-8 flex items-center justify-center">
                            <ImageLink />
                        </div>
                        <span className="text-2xl font-black text-white tracking-tight">{settings?.platform_name || 'Edupath'}</span>
                    </Link>
                    <h2 className="text-xl font-black text-white">Reset Password</h2>
                    <p className="text-slate-400 text-sm mt-2">
                        Enter your email address and we'll send you a link to reset your password.
                    </p>
                </div>

                {error && (
                    <div className="bg-red-500/10 text-red-400 p-3 rounded-xl text-xs mb-5 flex items-center gap-2 font-bold border border-red-500/20">
                        <AlertCircle size={14} className="shrink-0" /> 
                        <span>{error}</span>
                    </div>
                )}

                {message && (
                    <div className="bg-emerald-500/10 text-emerald-400 p-3 rounded-xl text-xs mb-5 flex items-center gap-2 font-bold border border-emerald-500/20">
                        <CheckCircle size={14} className="shrink-0" /> 
                        <span>{message}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Role Selector */}
                    <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Account Type</label>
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

                    {/* Email Input */}
                    <div>
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="w-full px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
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
                        {loading ? 'Sending Link...' : 'Send Reset Link'}
                    </button>
                </form>

                {/* Footer Links */}
                <div className="text-center mt-6 text-sm font-bold text-slate-500">
                    <button 
                        onClick={() => navigate(-1)} 
                        className="text-emerald-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
                    >
                        <ArrowLeft size={16} /> Back to Login
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ForgotPassword;
