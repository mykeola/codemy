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
        <div className="font-sans text-slate-600 bg-white">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <div className="bg-slate-50 pt-32 pb-12 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-dark mb-4">Get in Touch</h1>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                        Have questions about our courses or need support? We'd love to hear from you.
                    </p>
                </div>
            </div>

            {/* --- CONTENT SECTION --- */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* LEFT: Contact Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h3 className="text-xl font-bold text-dark mb-6">Contact Information</h3>
                            
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Email Us</h4>
                                        <p className="text-sm text-slate-500 mt-1">support@edupath.com</p>
                                        <p className="text-sm text-slate-500">sales@edupath.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Call Us</h4>
                                        <p className="text-sm text-slate-500 mt-1">+234 800 123 4567</p>
                                        <p className="text-sm text-slate-500">Mon - Fri, 9am - 5pm</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark">Visit Us</h4>
                                        <p className="text-sm text-slate-500 mt-1">
                                            123 Education Lane,<br />
                                            Lagos, Nigeria.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                            <h3 className="text-xl font-bold text-dark mb-6">Send us a Message</h3>

                            {status === 'success' && (
                                <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3">
                                    <CheckCircle size={20} />
                                    <span>Message sent successfully! We'll get back to you soon.</span>
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-xl flex items-center gap-3">
                                    <AlertCircle size={20} />
                                    <span>Something went wrong. Please try again later.</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                        <input 
                                            type="text" 
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                        <input 
                                            type="email" 
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                                    <input 
                                        type="text" 
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                        placeholder="How can we help?"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                                    <textarea 
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition resize-none"
                                        placeholder="Type your message here..."
                                    ></textarea>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="w-full md:w-auto px-8 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-violet-700 transition shadow-lg shadow-violet-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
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