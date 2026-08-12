import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader, CheckCircle, AlertCircle } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import api from '../../api/axios';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error' | null

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        try {
            await api.post('/contact', formData);
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
        } catch (error) {
            console.error("Contact form error:", error);
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="font-sans text-slate-400 bg-slate-950 min-h-screen">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <div className="relative pt-32 pb-16 overflow-hidden border-b border-slate-800/50">
                <div className="absolute top-0 w-full h-full -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]" />
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />
                </div>

                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <span className="inline-flex items-center px-4 py-1.5 bg-slate-900 border border-slate-800 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm mb-6">
                        Support Center
                    </span>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Touch</span>
                    </h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Have questions about our platform, need technical support, or want to discuss a partnership? We're here to help.
                    </p>
                </div>
            </div>

            {/* --- CONTENT SECTION --- */}
            <section className="py-24 relative">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">

                    {/* LEFT: Contact Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-800 shadow-xl">
                            <h3 className="text-2xl font-bold text-white mb-8">Contact Info</h3>

                            <div className="space-y-8">
                                <div className="flex items-start space-x-5">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-500/20">
                                        <Mail size={22} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">Email Us</h4>
                                        <p className="text-sm text-slate-400 mt-1"><a href="mailto:codemybio@gmail.com">codemybio@gmail.com</a></p>
                                        <p className="text-sm text-slate-400 mt-1"><a href="mailto:cofarms84@gmail.com">cofarms84@gmail.com</a></p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-5">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-500/20">
                                        <Phone size={22} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">Call Us</h4>
                                        <p className="text-sm text-slate-400 mt-1"><a href="tel:+2348155064363">+234 815 506 4363</a></p>
                                        <p className="text-sm text-slate-400 mt-1">Mon - Fri, 9am - 5pm</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-5">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-500/20">
                                        <MapPin size={22} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">Visit Us</h4>
                                        <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                                            Plot 3680 Erie Cres, off Nile<br />
                                            St, Maitama, Abuja.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-slate-900/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-slate-800 shadow-xl">
                            <h3 className="text-2xl font-bold text-white mb-8">Send us a Message</h3>

                            {status === 'success' && (
                                <div className="mb-8 bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 p-5 rounded-2xl flex items-center gap-4">
                                    <CheckCircle size={24} className="shrink-0" />
                                    <span className="font-medium">Message sent successfully! We'll get back to you within 24 hours.</span>
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="mb-8 bg-red-500/10 border border-red-500/50 text-red-400 p-5 rounded-2xl flex items-center gap-4">
                                    <AlertCircle size={24} className="shrink-0" />
                                    <span className="font-medium">Something went wrong. Please try again later.</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-300 mb-2 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-300 mb-2 ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2 ml-1">Subject</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                                        placeholder="How can we help?"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2 ml-1">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        className="w-full px-5 py-4 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none font-medium text-base"
                                        placeholder="Type your message here..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full md:w-auto px-10 py-4 mt-2 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-3 disabled:bg-emerald-500/50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader className="animate-spin" size={20} /> Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={20} /> Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;