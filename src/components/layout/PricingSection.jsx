import React, { useState } from 'react';
import { Check, Sparkles, GraduationCap, Star, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
// import { useSettings } from '../../context/SettingsContext';

const PricingSection = ({ settings = { platform_name: "Codemy" } }) => {
    const frequencies = ["monthly", "yearly"];
    const [selectedFrequency, setSelectedFrequency] = useState(frequencies[0]);
    const { user } = useAuth(); // Safely pulls user data if authenticated


    // const settings = useSettings();

    // Derived prices from settings
    const monthlyPrice = settings.monthly_subscription_price || 4990;
    const yearlyPrice = settings.yearly_subscription_price || 49900;
    const savings = (monthlyPrice * 12) - yearlyPrice;
    const pricePerMonthYearly = Math.round(yearlyPrice / 12);

    // Dynamic Routing Logic
    const getHref = (tierType) => {
        if (!user) {
            if (tierType === 'free') return "/register?plan=free";
            if (tierType === 'premium') return "/register?plan=premium";
            if (tierType === 'lecturer') return "/become-instructor";
        }

        if (user?.role === 'student') {
            if (tierType === 'free') return "/dashboard";
            if (tierType === 'premium') return "/subscribe";
            if (tierType === 'lecturer') return "/become-instructor";
        }

        if (user?.role === 'lecturer') {
            if (tierType === 'lecturer') return "/lecturer/dashboard";
            // To prevent mentors from buying courses directly, they must register as students
            if (tierType === 'premium') return "/register?plan=premium";
            if (tierType === 'free') return "/register?plan=free";
        }

        if (user?.role === 'admin' || user?.role === 'super_admin') {
            return "/admin/dashboard";
        }

        return "/register";
    };

    // Dynamic Button Text Logic
    const getCtaText = (tierType) => {
        if (!user) {
            if (tierType === 'free') return "Create Free Account";
            if (tierType === 'premium') return "Subscribe Now";
            if (tierType === 'lecturer') return "Become a Mentor";
        }

        if (user?.role === 'student') {
            if (tierType === 'free') return "Go to Dashboard";
            if (tierType === 'premium') return "Upgrade Subscription";
            if (tierType === 'lecturer') return "Become a Mentor";
        }

        if (user?.role === 'lecturer') {
            if (tierType === 'lecturer') return "Go to Dashboard";
            if (tierType === 'premium') return "Create Student Profile";
            if (tierType === 'free') return "Create Student Profile";
        }

        if (user?.role === 'admin' || user?.role === 'super_admin') {
            return "Access Admin Panel";
        }

        return "Get Started";
    };

    const tiers = [
        {
            name: "Free Account",
            price: { monthly: "₦0", yearly: "₦0" },
            description: "Start your learning journey and explore standalone courses on the marketplace.",
            features: [
                "Access to 10 free courses monthly",
                "Pay-as-you-go access to courses",
                "Access to free ebooks and study materials",
                "Additionally Purchase digital products & E-books",
                "Basic community access",
                "Track individual course progress"
            ],
            cta: getCtaText('free'),
            href: getHref('free'),
            highlight: false,
            icon: <GraduationCap className="h-6 w-6 text-emerald-400" />
        },
        {
            name: "Premium Subscriber",
            price: { monthly: monthlyPrice.toLocaleString(), yearly: yearlyPrice.toLocaleString() },
            description: "Get unlimited access to our curated subscription pool of premium courses.",
            features: [
                "Instant lock-in to 100+ curated courses",
                "Generate verifiable certificates",
                "Access to premium webinars",
                "Priority community support",
                "Exclusive study resources",
                "Access mentor notes, presentations & all learning materials",
                "30 minutes access to business consultation with mentors"
            ],
            cta: getCtaText('premium'),
            href: getHref('premium'),
            highlight: true,
            icon: <Star className="h-6 w-6 text-emerald-950" />
        },
        {
            name: "Mentor",
            price: { monthly: "Partner", yearly: "Partner" },
            description: "Monetize your expertise. Build courses, sell digital products, and earn revenue.",
            features: [
                "Keep 75% on direct sales",
                "Earn retainers from the subscription pool",
                "Host and monetize live webinars",
                "Sell digital products seamlessly",
                "Real-time earning analytics"
            ],
            cta: getCtaText('lecturer'),
            href: getHref('lecturer'),
            highlight: false,
            icon: <LineChart className="h-6 w-6 text-emerald-400" />
        }
    ];

    return (
        <section className="py-24 px-6 bg-slate-950 border-t border-slate-800/50 overflow-hidden relative">
            <div className="absolute top-0 w-full h-full -z-10 opacity-30 pointer-events-none">
                <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
                <div className="text-center space-y-4 relative z-10">
                    <span className="inline-flex items-center px-4 py-1.5 bg-slate-900 border border-slate-800 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                        <Sparkles size={14} className="mr-2" />
                        Simple Pricing
                    </span>
                    <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter">
                        Plans for <br className="sm:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400">
                            Every Journey
                        </span>
                    </h2>
                    <p className="text-slate-400 max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed mt-6 font-medium">
                        Whether you want to learn at your own pace, get unlimited access, or teach others, we have a plan designed for your goals.
                    </p>

                    <div className="mx-auto flex w-fit rounded-full bg-slate-900 border border-slate-800 p-1.5 mt-8">
                        {frequencies.map((freq) => (
                            <button
                                key={freq}
                                onClick={() => setSelectedFrequency(freq)}
                                className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all uppercase tracking-widest flex items-center ${selectedFrequency === freq
                                    ? "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                                    : "text-slate-400 hover:text-white"
                                    }`}
                            >
                                {freq}
                                {freq === "yearly" && (
                                    <span className={`ml-2 text-[10px] px-2 py-0.5 rounded-full ${selectedFrequency === freq ? 'bg-white/20 text-white' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                        - ₦{savings.toLocaleString()}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid w-full gap-8 md:grid-cols-3 max-w-6xl mx-auto relative z-10">
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={`relative flex flex-col p-8 sm:p-10 rounded-[2.5rem] border transition-all duration-300 ${tier.highlight
                                ? "bg-gradient-to-b from-emerald-500 to-emerald-700 text-white border-emerald-400/50 shadow-[0_0_50px_rgba(16,185,129,0.2)] scale-100 md:scale-105 z-10"
                                : "bg-slate-900/50 backdrop-blur-sm text-white border-slate-800 shadow-xl hover:border-emerald-500/30"
                                }`}
                        >
                            {tier.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-slate-950 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-xl whitespace-nowrap">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8 flex-shrink-0">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className={`p-3 rounded-2xl ${tier.highlight ? "bg-white/10" : "bg-slate-800 border border-slate-700"}`}>
                                        {tier.icon}
                                    </div>
                                    <h3 className={`text-xl font-bold ${tier.highlight ? "text-emerald-50" : "text-white"}`}>
                                        {tier.name}
                                    </h3>
                                </div>

                                <div className="flex items-baseline gap-1 mb-4">
                                    {tier.price[selectedFrequency] === 'Partner' ? (
                                        <span className="text-4xl font-black">Free to Join</span>
                                    ) : (
                                        <>
                                            <span className="text-5xl font-black tracking-tight">{tier.price[selectedFrequency]}</span>
                                            {tier.price[selectedFrequency] !== '₦0' && (
                                                <span className={`text-sm uppercase font-bold tracking-widest ${tier.highlight ? "text-emerald-100/70" : "text-slate-500"}`}>
                                                    /{selectedFrequency === "monthly" ? "mo" : "yr"}
                                                </span>
                                            )}
                                        </>
                                    )}
                                </div>
                                <p className={`text-sm leading-relaxed ${tier.highlight ? "text-emerald-100/90" : "text-slate-400"}`}>
                                    {tier.description}
                                </p>
                            </div>

                            <div className="space-y-4 mb-10 flex-grow">
                                {tier.features.map((feature) => (
                                    <div key={feature} className="flex items-start gap-4">
                                        <div className={`mt-1 flex-shrink-0 p-1 rounded-full ${tier.highlight ? "bg-white/20 text-white" : "bg-emerald-500/10 text-emerald-400"}`}>
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                        <span className={`text-sm font-medium leading-relaxed ${tier.highlight ? "text-emerald-50" : "text-slate-300"}`}>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                to={tier.href}
                                className={`w-full py-4 text-center block rounded-2xl font-bold uppercase tracking-widest text-sm transition-all active:scale-95 ${tier.highlight
                                    ? "bg-slate-950 text-white hover:bg-slate-900 shadow-xl shadow-slate-900/50"
                                    : "bg-slate-800 text-white hover:bg-emerald-500 border border-slate-700 hover:border-emerald-500"
                                    }`}
                            >
                                {tier.cta}
                            </Link>
                        </div>
                    ))}
                </div>

                <p className="text-slate-500 text-sm font-medium mt-4 relative z-10 text-center max-w-2xl">
                    All payments are securely processed via Paystack. Mentors are paid out automatically via our Triple-Lock revenue sharing system.
                </p>
            </div>
        </section>
    );
};

export default PricingSection;