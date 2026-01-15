// src/pages/lecturer/LecturerLogin.jsx

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Loader, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext'; // <--- Import Context

const LecturerLogin = () => {
    const navigate = useNavigate();
    const { login } = useAuth(); // <--- Get the login function
    
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // 🚨 CRITICAL FIX: 
        // We pass 'lecturer' as the 3rd argument. 
        // This tells AuthContext to hit '/auth/lecturer/login' and set role='lecturer'
        const success = await login(formData.email, formData.password, 'lecturer');

        if (success) {
            // Login successful, Context has updated, now we move.
            navigate('/lecturer/dashboard');
        } else {
            setError('Invalid email or password.');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                
                {/* Header Section */}
                <div className="bg-violet-900 p-8 text-center">
                    <h1 className="text-3xl font-bold text-white mb-2">Lecturer Portal</h1>
                    <p className="text-violet-200">Manage your courses and students.</p>
                </div>

                <div className="p-8">
                    {error && (
                        <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-lg flex items-start text-sm border border-red-100">
                            <AlertCircle size={18} className="mr-2 mt-0.5 shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input 
                                    type="email" 
                                    required
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition"
                                    placeholder="lecturer@edupath.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input 
                                    type="password" 
                                    required
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full bg-violet-900 text-white font-bold py-3.5 rounded-xl hover:bg-violet-800 transition shadow-lg shadow-violet-200 disabled:opacity-70 flex justify-center items-center"
                        >
                            {loading ? <Loader className="animate-spin" /> : 'Access Dashboard'}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-slate-500 text-sm">
                            Not a lecturer yet?{' '}
                            <Link to="/become-instructor" className="text-violet-700 font-bold hover:underline">
                                Apply here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LecturerLogin;