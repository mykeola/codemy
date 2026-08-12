import { useState, useEffect } from 'react';
import { CheckCircle, Crown, Loader, ShieldCheck, Zap } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const Subscribe = () => {
    const settings = useSettings();
    const [plan, setPlan] = useState('monthly'); // 'monthly' or 'yearly'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Derived prices from settings
    const monthlyPrice = settings.monthly_subscription_price || 4990;
    const yearlyPrice = settings.yearly_subscription_price || 49900;
    const savings = (monthlyPrice * 12) - yearlyPrice;
    const pricePerMonthYearly = Math.round(yearlyPrice / 12);

    const handleSubscribe = async () => {
        setLoading(true);
        setError(null);

        try {
            // 1. Call the Backend to Initialize Payment
            const response = await api.post('/subscription/subscribe', { plan });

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

    const benefits = plan === 'monthly' ? [
        "Access to 100+ Premium Courses",
        "Unlimited Certificate Downloads",
        "Exclusive Live Workshops",
        "Priority Instructor Support",
        "Cancel Anytime"
    ] : [
        "Everything in Monthly Plan",
        `Save ₦${savings.toLocaleString()} compared to monthly`,
        "Early Access to New Courses",
        "Quarterly Career Coaching",
        "VIP Support Access"
    ];

    return (
        <div className="font-sans text-slate-600 bg-slate-50 min-h-screen flex flex-col">
            <Navbar />

            <div className="flex-grow flex items-center justify-center py-20 px-4">
                <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center">
                    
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
                            {plan === 'monthly' 
                                ? "Get flexible monthly access to our entire library. Cancel anytime with no commitments." 
                                : "The ultimate learning journey. Commit to your growth and save more with our annual plan."}
                        </p>

                        <div className="space-y-4 pt-4">
                            {benefits.map((benefit, index) => (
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
                    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative">
                        {/* Plan Toggle */}
                        <div className="p-2 bg-slate-100 m-6 rounded-2xl flex relative h-14">
                            <button 
                                onClick={() => setPlan('monthly')}
                                className={`flex-1 flex items-center justify-center font-bold text-sm rounded-xl transition-all z-10 ${plan === 'monthly' ? 'text-primary' : 'text-slate-500'}`}
                            >
                                Monthly
                            </button>
                            <button 
                                onClick={() => setPlan('yearly')}
                                className={`flex-1 flex items-center justify-center font-bold text-sm rounded-xl transition-all z-10 ${plan === 'yearly' ? 'text-primary' : 'text-slate-500'}`}
                            >
                                Yearly
                                <span className="absolute -top-3 -right-2 bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full animate-bounce shadow-lg">Save 20%</span>
                            </button>
                            <div className={`absolute top-2 bottom-2 left-2 w-[calc(50%-8px)] bg-white rounded-xl shadow-sm transition-transform duration-300 ${plan === 'yearly' ? 'translate-x-full' : 'translate-x-0'}`}></div>
                        </div>

                        <div className="p-8 text-center pt-2">
                            <h3 className="text-slate-400 font-bold uppercase tracking-wider text-xs mb-4">You Pay</h3>
                            <div className="flex items-center justify-center text-slate-900">
                                <span className="text-2xl font-bold align-top mt-2">₦</span>
                                <span className="text-7xl font-black mx-1 tracking-tighter">
                                    {plan === 'monthly' ? monthlyPrice.toLocaleString() : yearlyPrice.toLocaleString()}
                                </span>
                                <span className="text-slate-400 self-end mb-4 font-medium">/{plan === 'monthly' ? 'mo' : 'yr'}</span>
                            </div>
                            <p className="text-emerald-500 font-bold text-sm mt-4">
                                {plan === 'monthly' ? "Billed monthly" : `₦${pricePerMonthYearly.toLocaleString()} / month, billed annually`}
                            </p>
                        </div>

                        <div className="p-8 bg-slate-50/50">
                            {error && (
                                <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-lg text-center font-medium">
                                    {error}
                                </div>
                            )}

                            <button
                                onClick={handleSubscribe}
                                disabled={loading}
                                className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-violet-700 transition shadow-xl shadow-violet-200 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
                            >
                                {loading ? (
                                    <>
                                        <Loader className="animate-spin mr-2" /> Processing...
                                    </>
                                ) : (
                                    <>
                                        <Zap className="mr-2 fill-current" size={20} /> Subscribe Now
                                    </>
                                )}
                            </button>

                            <div className="mt-6 flex flex-col items-center gap-3">
                                <div className="flex items-center space-x-2 text-xs text-slate-400 font-medium tracking-wide">
                                    <ShieldCheck size={14} className="text-emerald-500" />
                                    <span>SECURE PAYMENT VIA PAYSTACK</span>
                                </div>
                                <div className="flex gap-2">
                                    <div className="w-8 h-5 bg-slate-200 rounded opacity-20"></div>
                                    <div className="w-8 h-5 bg-slate-200 rounded opacity-20"></div>
                                    <div className="w-8 h-5 bg-slate-200 rounded opacity-20"></div>
                                </div>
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