import { useState } from 'react';
import { CheckCircle, Crown, Loader, ShieldCheck, Zap } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const Subscribe = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubscribe = async () => {
        setLoading(true);
        setError(null);

        try {
            // 1. Call the Backend to Initialize Payment
            const response = await api.post('/subscription/subscribe');

            // 2. Redirect to Paystack
            if (response.data.payment_url) {
                window.location.href = response.data.payment_url;
            } else {
                setError("Failed to initialize payment gateway.");
            }

        } catch (err) {
            console.error("Subscription error:", err);
            setError(err.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="font-sans text-slate-600 bg-slate-50 min-h-screen flex flex-col">
            <Navbar />

            <div className="flex-grow flex items-center justify-center py-20 px-4">
                <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 items-center">
                    
                    {/* LEFT COLUMN: Value Proposition */}
                    <div className="space-y-6">
                        <div className="inline-flex items-center space-x-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full font-bold text-sm">
                            <Crown size={16} />
                            <span>Premium Membership</span>
                        </div>
                        
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                            Unlock Unlimited <br /> 
                            <span className="text-primary">Learning Potential</span>
                        </h1>
                        
                        <p className="text-lg text-slate-500">
                            Get access to our entire library of premium courses, earn verified certificates, and accelerate your career growth.
                        </p>

                        <div className="space-y-4 pt-4">
                            {[
                                "Access to 100+ Premium Courses",
                                "Unlimited Certificate Downloads",
                                "Exclusive Live Workshops",
                                "Priority Instructor Support",
                                "Cancel Anytime"
                            ].map((benefit, index) => (
                                <div key={index} className="flex items-center space-x-3">
                                    <div className="bg-emerald-100 p-1 rounded-full text-emerald-600">
                                        <CheckCircle size={16} />
                                    </div>
                                    <span className="font-medium text-slate-700">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Pricing Card */}
                    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden relative">
                        {/* Best Value Badge */}
                        <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                            BEST VALUE
                        </div>

                        <div className="p-8 text-center border-b border-slate-50">
                            <h3 className="text-slate-500 font-bold uppercase tracking-wider text-sm mb-2">Monthly Plan</h3>
                            <div className="flex items-center justify-center text-slate-900">
                                <span className="text-2xl font-bold align-top mt-1">₦</span>
                                <span className="text-6xl font-extrabold mx-1">4,990</span>
                                <span className="text-slate-400 self-end mb-2 font-medium">/mo</span>
                            </div>
                        </div>

                        <div className="p-8 bg-slate-50/50">
                            {error && (
                                <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-lg text-center">
                                    {error}
                                </div>
                            )}

                            <button
                                onClick={handleSubscribe}
                                disabled={loading}
                                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-violet-700 transition shadow-lg shadow-violet-200 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Loader className="animate-spin mr-2" /> Processing...
                                    </>
                                ) : (
                                    <>
                                        <Zap className="mr-2 fill-current" /> Subscribe Now
                                    </>
                                )}
                            </button>

                            <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-slate-400">
                                <ShieldCheck size={14} />
                                <span>Secure payment via Paystack</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Subscribe;