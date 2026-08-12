import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { User, Mail, Lock, Link as LinkIcon, BookOpen, ArrowRight, CheckCircle2, LineChart, Eye, EyeOff } from 'lucide-react';
import api from '../../api/axios';
import ImageLink from '../../components/ImageLink';

const BecomeInstructor = () => {
    const settings = useSettings();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        portfolio: '',
        expertise: ''
    });

    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            await api.post('/auth/lecturer/register', formData);
            setStatus('success');
        } catch (error) {
            console.error("Application submission failed", error);
            setStatus('error');
            setErrorMessage(error.response?.data?.message || 'Failed to submit application. Please try again.');
        }
    };

    if (status === 'success') {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-slate-900 border border-slate-800 p-10 rounded-3xl max-w-lg shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-400"></div>
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h2 className="text-3xl font-black text-white mb-4">Application Received!</h2>
                    <p className="text-slate-400 mb-8 leading-relaxed">
                        Thank you for your interest in teaching on {settings.platform_name}. Our admin team will manually review your application and expertise. Keep an eye on your email for the approval notification!
                    </p>
                    <Link to="/" className="inline-flex items-center justify-center bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors">
                        Return to Homepage
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
            {/* Left side - Information */}
            <div className="md:w-5/12 p-8 md:p-16 flex flex-col justify-center relative overflow-hidden bg-emerald-950/20 border-r border-slate-800/50">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none"></div>

                <Link to="/" className="flex items-center space-x-2 mb-12 relative z-10 w-fit">
                    <div className="w-8 h-8 rounded-lg  overflow-hidden flex items-center justify-center">
                        <ImageLink />
                    </div>
                    <span className="text-2xl font-bold text-white tracking-tight">{settings.platform_name}</span>
                </Link>

                <div className="relative z-10">
                    <span className="inline-flex items-center px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                        Mentor Program
                    </span>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                        Inspire the <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Next Generation</span>
                    </h1>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-md">
                        Join our community of expert educators. Build courses, sell digital products, and earn revenue through our Triple-Lock system.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-slate-900 rounded-lg text-emerald-400 mt-1 border border-slate-800">
                                <BookOpen size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold">Total Creative Control</h3>
                                <p className="text-slate-500 text-sm mt-1">Design your curriculum and upload video lessons seamlessly.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-slate-900 rounded-lg text-emerald-400 mt-1 border border-slate-800">
                                <LineChart size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold">Predictable Retainers</h3>
                                <p className="text-slate-500 text-sm mt-1">Earn consistent income from the premium subscriber pool.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Form */}
            <div className="md:w-7/12 p-8 md:p-16 flex items-center justify-center bg-slate-950">
                <div className="w-full max-w-xl">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-white mb-2">Apply as a Mentor</h2>
                        <p className="text-slate-400">Fill out your details below. We review all applications within 48 hours.</p>
                    </div>

                    {status === 'error' && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl text-sm mb-6 font-medium">
                            {errorMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-300 ml-1">Full Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <User size={18} className="text-slate-500" />
                                    </div>
                                    <input
                                        type="text" name="name" required placeholder="John Doe"
                                        value={formData.name} onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-300 ml-1">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail size={18} className="text-slate-500" />
                                    </div>
                                    <input
                                        type="email" name="email" required placeholder="john@example.com"
                                        value={formData.email} onChange={handleChange}
                                        className="w-full pl-11 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Requested Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock size={18} className="text-slate-500" />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'} name="password" required placeholder="To be used upon approval"
                                    value={formData.password} onChange={handleChange}
                                    className="w-full pl-11 pr-12 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-emerald-400 focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <p className="text-xs text-slate-500 ml-1">You will use this password to log in once your account is activated.</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">Portfolio or LinkedIn URL</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <LinkIcon size={18} className="text-slate-500" />
                                </div>
                                <input
                                    type="url" name="portfolio" required placeholder="https://linkedin.com/..."
                                    value={formData.portfolio} onChange={handleChange}
                                    className="w-full pl-11 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 ml-1">What do you intend to teach?</label>
                            <textarea
                                name="expertise" required rows="4" placeholder="Briefly describe your areas of expertise..."
                                value={formData.expertise} onChange={handleChange}
                                className="w-full px-4 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit" disabled={status === 'loading'}
                            className={`w-full py-4 mt-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${status === 'loading' ? 'bg-emerald-500/50 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400 hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20'
                                }`}
                        >
                            {status === 'loading' ? 'Submitting Application...' : 'Submit Form'}
                            {status !== 'loading' && <ArrowRight size={18} />}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BecomeInstructor;
