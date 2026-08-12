import { useEffect, useState, useRef } from 'react';
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "framer-motion";
import {
    Linkedin,
    Mail,
    MapPin,
    Sparkles,
    Twitter,
    Users,
    Loader,
    Globe,
    MessageCircle,
    ArrowUpRight,
    Lock
} from "lucide-react";
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import api from '../../api/axios';
import { Link } from 'react-router-dom';
import { getInstructorSlug } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: [0.6, 0.05, 0.01, 0.9] },
    },
};

function MentorCard({ mentor }) {
    const { user } = useAuth();
    const canViewContacts = user?.role === 'student' && user?.is_subscriber;
    const settings = useSettings();

    const [isHovered, setIsHovered] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 300, damping: 30 });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 300, damping: 30 });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        mouseX.set(x);
        mouseY.set(y);
    };

    // Social Icon Mapping
    const getSocialIcon = (platform) => {
        switch (platform.toLowerCase()) {
            case 'twitter': return Twitter;
            case 'linkedin': return Linkedin;
            case 'website': return Globe;
            default: return Mail;
        }
    };

    const socialLinks = mentor.social_links || {};
    const slug = getInstructorSlug(mentor.name, mentor.id);

    return (
        <motion.div variants={itemVariants} className="[perspective:1000px]">
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => { mouseX.set(0); mouseY.set(0); setIsHovered(false); }}
                className="group relative h-full"
            >
                <div className="relative h-full overflow-hidden rounded-[2.5rem] border border-slate-800 bg-slate-900/50 backdrop-blur-xl shadow-xl hover:shadow-emerald-500/10 transition-all duration-500 p-8 flex flex-col">
                    {/* Animated gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                        className="absolute right-6 top-6 z-10 text-emerald-400"
                    >
                        <Sparkles size={24} />
                    </motion.div>

                    <div className="relative z-10 flex flex-col h-full">
                        <Link to={`/instructor/${slug}`} className="mb-6 flex justify-center">
                            <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-slate-800 bg-emerald-500/10 shadow-inner group-hover:border-emerald-500/50 transition-colors">
                                <img
                                    src={mentor.avatar_url || mentor.avatar || `https://ui-avatars.com/api/?name=${mentor.name}&background=10b981&color=fff`}
                                    alt={mentor.name}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                        </Link>

                        <div className="text-center flex flex-col flex-1">
                            <Link to={`/instructor/${slug}`} className="hover:text-emerald-400 transition-colors">
                                <h3 className="mb-1 text-2xl font-bold tracking-tight text-white">{mentor.name}</h3>
                            </Link>
                            <span className="inline-block mb-4 px-3 py-1 bg-slate-800 text-emerald-400 border border-slate-700 rounded-full text-[10px] font-bold uppercase tracking-widest self-center">
                                Expert Mentor
                            </span>

                            {mentor.location && (
                                <div className="mb-4 flex items-center justify-center gap-1 text-xs font-bold text-slate-500 uppercase tracking-tighter">
                                    <MapPin size={12} className="text-emerald-500" />
                                    <span>{mentor.location}</span>
                                </div>
                            )}

                            <p className="mb-6 text-sm text-slate-400 leading-relaxed italic line-clamp-3">
                                {mentor.bio || "No bio available."}
                            </p>

                            <div className="mt-auto space-y-4">
                                {/* Action Buttons */}
                                <div className="flex gap-2">
                                    <Link
                                        to={`/instructor/${slug}`}
                                        className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-slate-700 transition-all"
                                    >
                                        View Profile <ArrowUpRight size={14} />
                                    </Link>
                                    {mentor.phone && canViewContacts && (
                                        <a
                                            href={`https://wa.me/${mentor.phone.replace(/\+/g, '')}?text=Hi ${mentor.name}, I found your profile on ${settings.platform_name} and would like to request a 30 minute private mentorship!`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-emerald-500/20 transition-all"
                                        >
                                            <MessageCircle size={14} /> Chat
                                        </a>
                                    )}
                                </div>

                                {/* Social Icons */}
                                {canViewContacts ? (
                                    <div className="flex justify-center gap-3">
                                        {Object.entries(socialLinks).map(([platform, url], idx) => {
                                            if (!url) return null;
                                            const Icon = getSocialIcon(platform);
                                            return (
                                                <a
                                                    key={idx}
                                                    href={url.startsWith('http') ? url : `https://${url}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 hover:border-emerald-500/30 transition-all shadow-sm"
                                                >
                                                    <Icon size={16} />
                                                </a>
                                            );
                                        })}
                                        {/* Default contact if no social links */}
                                        {!Object.values(socialLinks).some(v => v) && (
                                            <a
                                                href={`mailto:${mentor.email}`}
                                                className="h-10 w-10 flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-all shadow-sm"
                                            >
                                                <Mail size={16} />
                                            </a>
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex justify-center">
                                        <span className="text-[10px] text-slate-500 font-medium px-3 py-1.5 bg-slate-800/50 rounded-full border border-slate-700/50 flex items-center gap-1.5">
                                            <Lock size={12} className="text-emerald-500/70" /> Premium Students Only
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function MentorsPage({ settings = { platform_name: "Codemy" } }) {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMentors = async () => {
            try {
                const response = await api.get('/courses/lecturers-list');
                setMentors(response.data);
            } catch (error) {
                console.error("Failed to load mentors:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMentors();
    }, []);

    return (
        <div className="bg-slate-950 font-sans text-slate-400 min-h-screen">
            <Navbar />

            <section className="relative px-6 py-32 overflow-hidden border-b border-slate-800/50">
                {/* Decorative Background */}
                <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-emerald-500/20 blur-[150px]" />
                    <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-[150px]" />
                </div>

                <div className="mx-auto max-w-7xl relative z-10">
                    <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="mb-20 text-center">
                        <span className="inline-flex items-center mb-6 bg-slate-900 border border-slate-800 text-emerald-400 shadow-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                            <Sparkles size={14} className="mr-2" />
                            Expert Mentors
                        </span>

                        <h2 className="mb-6 text-5xl md:text-7xl font-black text-white leading-[1.1]">
                            The minds behind <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 italic">our organic future</span>
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-slate-400 leading-relaxed">
                            Meet the expert educators and practitioners who are coordinating, promoting,
                            and advancing organic agriculture across the globe.
                        </p>
                    </motion.div>

                    {loading ? (
                        <div className="flex justify-center items-center py-20">
                            <Loader className="animate-spin text-emerald-400" size={40} />
                        </div>
                    ) : (
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto"
                        >
                            {mentors.map((mentor, index) => (
                                <MentorCard key={mentor.id || index} mentor={mentor} />
                            ))}
                        </motion.div>
                    )}

                    {mentors.length === 0 && !loading && (
                        <div className="text-center py-20">
                            <p className="text-slate-500 text-xl font-medium">No mentors found at the moment.</p>
                        </div>
                    )}

                    <div className="mt-32 flex justify-center">
                        <div className="relative flex flex-col items-center gap-6 rounded-[3rem] border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-12 shadow-2xl overflow-hidden max-w-3xl text-center">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-400"></div>
                            <div className="absolute -z-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"></div>

                            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                                <Users size={40} className="text-emerald-400" />
                            </div>
                            <h3 className="text-3xl font-bold text-white">Join the Organic Movement</h3>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                Whether you are a researcher, practitioner, or farmer, {settings.platform_name}
                                is your gateway to advancing healthy ecosystems.
                            </p>
                            <button className="bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl px-12 py-5 text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all active:scale-95 uppercase tracking-widest mt-2">
                                Become a Mentor
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}