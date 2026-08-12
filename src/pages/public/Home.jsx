import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import {
    ArrowRight,
    Leaf,
    ShieldCheck,
    Sprout,
    CheckCircle2,
    BookOpen,
    Sparkles,
    Users,
    PlayCircle,
    TrendingUp,
    Award,
    Globe,
    Zap,
    Briefcase,
    MessageSquare,
    GraduationCap,
    Smartphone,
    WifiOff,
    Languages,
    Network
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import api from '../../api/axios';
import { Link } from 'react-router-dom';
import PricingSection from '../../components/layout/PricingSection';

// Updated stats based on pilot results
const heroStats = [
    { label: "Course Completion", value: "90%+", icon: Award },
    { label: "Youth Impacted", value: "100+", icon: Users },
    { label: "Success Rate", value: "98%", icon: TrendingUp },
];

const partnerLogos = [
    { name: "OAFN", full: "Organic Agriculture Federation of Nigeria", acronym: "OA", image: "/partners/oafn-logo.png" },
    { name: "COFARMS", full: "COFARMS Greenaid Revolution", acronym: "CF", image: "/partners/co-farms-logo.png" },
    { name: "Google Reviews", full: "Google Reviews", acronym: "GR", image: "/partners/google-review.png" },

];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8, staggerChildren: 0.15 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const { scrollYProgress } = useScroll();
    
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const targetMouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [coursesRes, settingsRes] = await Promise.all([
                    api.get('/courses/featured'),
                    api.get('/site-settings')
                ]);
                setCourses(coursesRes.data.data || []);
                setSettings(settingsRes.data.data || settingsRes.data);
            } catch (err) {
                console.error("Failed to fetch featured courses:", err);
                setCourses([]);
                setSettings({ platform_name: 'Codemy' });
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Canvas logic preserved...
    useEffect(() => {
        if (loading) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId;
        let time = 0;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const center = { x: canvas.width / 2, y: canvas.height / 2 };
            mouseRef.current = center;
            targetMouseRef.current = center;
        };

        const handleMouseMove = (e) => {
            targetMouseRef.current = { x: e.clientX, y: e.clientY };
        };

        window.addEventListener("resize", resizeCanvas);
        window.addEventListener("mousemove", handleMouseMove);
        resizeCanvas();

        const wavePalette = [
            { offset: 0, amp: 100, freq: 0.002, color: "rgba(16, 185, 129, 0.15)" },
            { offset: Math.PI / 3, amp: 120, freq: 0.0015, color: "rgba(5, 150, 105, 0.1)" },
            { offset: Math.PI, amp: 80, freq: 0.0025, color: "rgba(6, 78, 59, 0.05)" },
        ];

        const animate = () => {
            time += 1;
            mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
            mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;
            const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            bgGradient.addColorStop(0, "#020617");
            bgGradient.addColorStop(1, "#0f172a");
            ctx.fillStyle = bgGradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            wavePalette.forEach((wave) => {
                ctx.beginPath();
                ctx.save();
                for (let x = 0; x <= canvas.width; x += 5) {
                    const dx = x - mouseRef.current.x;
                    const dy = (canvas.height / 2) - mouseRef.current.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const influenceRadius = 400;
                    const influence = Math.max(0, 1 - distance / influenceRadius);
                    const mouseEffect = influence * 100 * Math.sin(time * 0.002 + x * 0.005 + wave.offset);
                    const y = (canvas.height / 2) +
                        Math.sin(x * wave.freq + time * 0.001 + wave.offset) * wave.amp +
                        Math.sin(x * wave.freq * 0.6 + time * 0.002) * (wave.amp * 0.3) +
                        mouseEffect + 100;
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.lineWidth = 2;
                ctx.strokeStyle = wave.color;
                ctx.shadowBlur = 30;
                ctx.shadowColor = wave.color;
                ctx.stroke();
                ctx.restore();
            });
            animationId = requestAnimationFrame(animate);
        };

        animate();
        return () => {
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationId);
        };
    }, [loading]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950">
            <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 border-t-2 border-emerald-500 rounded-full animate-spin w-16 h-16"></div>
                <Sprout className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>
        </div>
    );

    const platformName = settings?.platform_name || 'Codemy';


return (
        <div className="bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30">
            <Navbar />

            {/* Hero Section - Updated with Profile Messaging */}
            <section className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden pt-20">
                <canvas ref={canvasRef} className="absolute inset-0 h-full w-full -z-10" />

                <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-20 text-center">
                    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full flex flex-col items-center">

                        <motion.div variants={itemVariants} className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-emerald-300 backdrop-blur-md">
                            <Zap className="w-3.5 h-3.5 animate-pulse" />
                            Transitioning Skills to Earning
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="mb-8 max-w-5xl text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1]">
                            From Knowledge to <br className="hidden sm:block" />
                            <span className="relative">
                                <span className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-400 blur-2xl opacity-20"></span>
                                <span className="relative bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                                    Income Generation
                                </span>
                            </span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="mx-auto mb-12 max-w-3xl text-lg text-slate-300 md:text-xl leading-relaxed font-medium">
                            The elite African EdTech ecosystem equipping youth with practical business, agroecology, and scalable tech skills to launch sustainable enterprises.
                        </motion.p>

                        <motion.div variants={itemVariants} className="mb-16 flex flex-col items-center justify-center gap-5 sm:flex-row w-full sm:w-auto">
                            <Link to="/register" className="group relative w-full sm:w-auto overflow-hidden rounded-full p-[1px]">
                                <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-400"></span>
                                <div className="relative flex h-14 items-center justify-center gap-3 rounded-full bg-slate-950 px-10 font-bold text-white transition-all group-hover:bg-transparent">
                                    Start Your Enterprise <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </div>
                            </Link>
                            <Link to="/courses" className="h-14 w-full sm:w-auto px-10 border border-slate-700/50 bg-slate-800/30 rounded-full font-bold text-slate-200 flex items-center justify-center hover:bg-slate-800/80 transition-all backdrop-blur-md">
                                <BookOpen className="w-5 h-5 mr-3 text-emerald-400" />
                                Browse Programs
                            </Link>
                        </motion.div>

                        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto">
                            {heroStats.map((stat, idx) => (
                                <div key={idx} className="relative group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-xl hover:bg-slate-800/50 transition-colors">
                                    <div className="relative flex items-center justify-between">
                                        <div className="text-left">
                                            <div className="text-3xl font-black text-white">{stat.value}</div>
                                            <div className="text-sm font-medium text-slate-400 mt-1">{stat.label}</div>
                                        </div>
                                        <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                            <stat.icon className="w-6 h-6" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Partners Marquee Section */}
            <div className="relative py-12 overflow-hidden bg-slate-950/50 border-y border-slate-800/30">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 z-10 pointer-events-none" />
                
                <div className="text-center mb-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
                        Strategic Partners & Institutional Backing
                    </span>
                </div>

                <div className="flex whitespace-nowrap animate-marquee">
                    <div className="flex items-center gap-16 px-8 py-4">
                        {partnerLogos.map((partner, i) => (
                            <div key={i} className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center text-emerald-400 font-black text-sm group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-all duration-500 overflow-hidden">
                                    {partner.image ? (
                                        <img 
                                            src={partner.image} 
                                            alt={partner.name} 
                                            className="w-full h-full p-2 object-contain opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500" 
                                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                                        />
                                    ) : null}
                                    <span className={partner.image ? "hidden" : "flex"}>{partner.acronym}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-black text-slate-500 group-hover:text-white transition-colors uppercase tracking-tighter">
                                        {partner.name}
                                    </span>
                                    <span className="text-[10px] text-slate-700 font-medium uppercase tracking-widest hidden md:block">
                                        {partner.full}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Duplicate for infinite effect */}
                    <div className="flex items-center gap-16 px-8 py-4" aria-hidden="true">
                        {partnerLogos.map((partner, i) => (
                            <div key={`dup-${i}`} className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center text-emerald-400 font-black text-sm group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-all duration-500 overflow-hidden">
                                    {partner.image ? (
                                        <img 
                                            src={partner.image} 
                                            alt={partner.name} 
                                            className="w-full h-full p-2 object-contain opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500" 
                                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                                        />
                                    ) : null}
                                    <span className={partner.image ? "hidden" : "flex"}>{partner.acronym}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-black text-slate-500 group-hover:text-white transition-colors uppercase tracking-tighter">
                                        {partner.name}
                                    </span>
                                    <span className="text-[10px] text-slate-700 font-medium uppercase tracking-widest hidden md:block">
                                        {partner.full}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Featured Section - Specific to Agro-Business */}
            <section className="relative py-32 px-6 overflow-hidden border-t border-slate-800/50 bg-slate-950">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="max-w-2xl text-left">
                            <h2 className="text-4xl md:text-5xl font-black mb-4">The <span className="text-emerald-400">Learning Ecosystem</span></h2>
                            <p className="text-xl text-slate-400">Master agricultural enterprise and modern business skills through hands-on pilot projects.</p>
                        </div>
                        <Link to="/courses" className="text-emerald-400 font-bold hover:text-emerald-300 flex items-center gap-2 group whitespace-nowrap">
                            Explore Curriculum <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {courses.length > 0 ? courses.map((course, i) => (
                             <motion.div
                             initial={{ opacity: 0, y: 20 }}
                             whileInView={{ opacity: 1, y: 0 }}
                             viewport={{ once: true }}
                             transition={{ delay: i * 0.1 }}
                             key={course.id || i}
                             className="group flex flex-col rounded-3xl border border-slate-800 bg-slate-900/30 overflow-hidden hover:border-emerald-500/30 transition-all duration-300"
                         >
                             <div className="relative h-56 w-full overflow-hidden bg-slate-800">
                                 {(course.thumbnail_url || course.image) ? (
                                     <img src={course.thumbnail_url || course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                 ) : (
                                     <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center flex-col">
                                         <Sprout className="w-12 h-12 text-slate-700 mb-2" />
                                     </div>
                                 )}
                                 <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
                                     {course.lecturer?.name || 'Verified Expert'}
                                 </div>
                             </div>
                             <div className="p-6 flex flex-col flex-grow text-left">
                                 <h3 className="text-xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors line-clamp-2">{course.title}</h3>
                                 <div className="flex items-center gap-4 text-slate-400 text-xs mb-6 flex-grow">
                                     <div className="flex items-center gap-1">
                                         <PlayCircle className="w-3.5 h-3.5 text-emerald-500" />
                                         {course.lessons_count || 0} Lessons
                                     </div>
                                     <div className="flex items-center gap-1">
                                         <Briefcase className="w-3.5 h-3.5 text-emerald-500" />
                                         Practical Project
                                     </div>
                                 </div>
                                 <div className="flex justify-between items-center border-t border-slate-800/50 pt-4 mt-auto">
                                     <span className="text-2xl font-black text-white">
                                         {course.price ? `₦${course.price.toLocaleString()}` : "Grant Funded"}
                                     </span>
                                     <Link to={`/courses/${course.id}`} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-emerald-500 transition-colors text-slate-300">
                                         <ArrowRight className="w-5 h-5" />
                                     </Link>
                                 </div>
                             </div>
                         </motion.div>
                        )) : [1, 2, 3].map(i => <div key={i} className="animate-pulse bg-slate-900/30 rounded-3xl h-[400px]" />)}
                    </div>
                </div>
            </section>

            {/* The Four Pillars Section (Naked integration) */}
            <section className="py-24 px-6 bg-slate-950">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-black mb-6">Our <span className="text-emerald-400">Strategic Pillars</span></h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">We've built a digital and community-based learning ecosystem to support the full entrepreneurial journey.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: GraduationCap, title: "Practical Learning", desc: "Hands-on, project-based courses in agroecology and financial literacy." },
                            { icon: Network, title: "Expert Mentorship", desc: "One-on-one technical advisory from verified industry professionals." },
                            { icon: Briefcase, title: "Skills Marketplace", desc: "A creative market allowing experts to monetize and startups to grow." },
                            { icon: TrendingUp, title: "The Pathway", desc: "Guided transition from idea validation to enterprise launch." }
                        ].map((pillar, i) => (
                            <div key={i} className="p-8 rounded-3xl border border-slate-800 bg-slate-900/30 hover:border-emerald-500/50 transition-all text-left group">
                                <pillar.icon className="w-10 h-10 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
                                <h3 className="text-xl font-bold text-white mb-3">{pillar.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{pillar.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founder Spotlight Section */}
            <section className="py-32 px-6 border-t border-slate-800/50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20 text-left">
                        <h2 className="text-4xl md:text-5xl font-black mb-6">Led by <span className="text-emerald-400">Domain Experts</span></h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Combining 16+ years of specialized experience in agro-enterprise and software architecture.</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Joseph Ali */}
                        <div className="p-10 rounded-3xl border border-slate-800 bg-slate-900/50 text-left relative overflow-hidden group">
                            <div className="absolute top-6 right-6 z-0">
                                <img src="/gallery/sir joe.jpg" alt="Joseph Ali" className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-full border-[3px] border-emerald-500/20 shadow-2xl opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0" />
                            </div>
                            <h3 className="text-3xl font-black text-white mb-1">Joseph Ali</h3>
                            <div className="text-emerald-400 font-bold mb-6">Founder & Agroecology Lead</div>
                            <p className="text-slate-300 leading-relaxed mb-6">Bringing 11+ years of experience in sustainable agriculture, ICT, and youth enterprise development to lead product vision and program impact.</p>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 rounded-full bg-slate-800 text-xs text-slate-400">Organic Ag Expert</span>
                                <span className="px-3 py-1 rounded-full bg-slate-800 text-xs text-slate-400">Strategy & Execution</span>
                            </div>
                        </div>
                        {/* Michael Oladimeji */}
                        <div className="p-10 rounded-3xl border border-emerald-500/20 bg-slate-900/50 text-left relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><Zap className="w-32 h-32" /></div>
                            <h3 className="text-3xl font-black text-white mb-1">Michael Oladimeji</h3>
                            <div className="text-emerald-400 font-bold mb-6">Co-Founder & Technical Lead</div>
                            <p className="text-slate-300 leading-relaxed mb-6">Senior Software Developer with 5+ years building scalable systems for 200,000+ founders and partners like OAFN and FCT PHCB.</p>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 rounded-full bg-slate-800 text-xs text-slate-400">System Architecture</span>
                                <span className="px-3 py-1 rounded-full bg-slate-800 text-xs text-slate-400">Scalable Infrastructure</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Prop - Combining Founder Expertise */}
            <section className="relative py-32 px-6 bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950 pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        <div className="space-y-8 text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-sm font-semibold">
                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                Impact-Driven Leadership
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black leading-tight text-white">
                                Scalable Solutions for <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
                                    Emerging Markets
                                </span>
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed">
                                We combine 11+ years of agroecology expertise with world-class software architecture to build an ecosystem where learning, mentorship, and enterprise development thrive.
                            </p>

                            <ul className="space-y-6 pt-4">
                                {[
                                    { title: "Expert Creative Market", desc: "Monetize your expertise or learn from industry-verified professionals." },
                                    { title: "Scalable Infrastructure", desc: "Powered by modern architecture impacting over 200k founders nationwide." },
                                    { title: "Inclusive & Accessible", desc: "Low-data, mobile-first, and offline learning for low-resource settings." }
                                ].map((item, idx) => (
                                    <li key={idx} className="flex gap-4 items-start">
                                        <div className="flex-shrink-0 mt-1 w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                                            <p className="text-slate-400">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 translate-y-12">
                                <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl text-left group">
                                    <Globe className="w-10 h-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-2xl font-black mb-3 text-white leading-none tracking-tight">
                                        Africa <span className="text-emerald-400">Wide</span>
                                    </h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">Targeting marginalized youth across the continent.</p>
                                </div>
                                <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl">
                                    <img src="gg.jpg" alt="Students learning" className="absolute inset-0 w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl">
                                    <img src="tt.jpg" alt="Team collaborating" className="absolute inset-0 w-full h-full object-cover" />
                                </div>
                                <div className="bg-emerald-900/40 backdrop-blur-sm border border-emerald-500/30 p-8 rounded-3xl relative overflow-hidden text-left">
                                    <Leaf className="w-10 h-10 text-emerald-300 mb-6 relative z-10" />
                                    <h3 className="text-2xl font-black mb-3 text-white relative z-10 leading-none tracking-tight">Agro-Agility</h3>
                                    <p className="text-sm text-emerald-100/70 relative z-10 leading-relaxed">Sustainable farming meets digital enterprise skills.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Accessibility & Offline Support Section */}
            <section className="py-24 px-6 bg-slate-950/80 border-y border-slate-800/50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="bg-slate-900/40 p-10 rounded-3xl border border-slate-800 text-left">
                            <Smartphone className="w-12 h-12 text-emerald-400 mb-6" />
                            <h3 className="text-2xl font-black text-white mb-4">Mobile-First & Low Data</h3>
                            <p className="text-slate-400">Optimized for low-resource environments and high affordability across Africa.</p>
                        </div>
                        <div className="bg-slate-900/40 p-10 rounded-3xl border border-slate-800 text-left">
                            <WifiOff className="w-12 h-12 text-emerald-400 mb-6" />
                            <h3 className="text-2xl font-black text-white mb-4">Offline Accessibility</h3>
                            <p className="text-slate-400">Downloadable lessons and SMS updates for learners with limited internet access.</p>
                        </div>
                        <div className="bg-slate-900/40 p-10 rounded-3xl border border-slate-800 text-left">
                            <Languages className="w-12 h-12 text-emerald-400 mb-6" />
                            <h3 className="text-2xl font-black text-white mb-4">Local Context</h3>
                            <p className="text-slate-400">Learning content available in local languages to break social and educational barriers.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visual Impact Gallery */}
            <section className="py-24 px-6 bg-slate-950/50 border-b border-slate-800/50 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
                            <Sparkles size={14} /> Impact In Action
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Empowering Communities</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg">A glimpse into the hands-on sessions, tech labs, and community-driven agricultural farms transforming lives.</p>
                    </div>

                    <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
                        {[
                            "/gallery/38%20PM.jpeg",
                            "/gallery/39%20PM.jpeg",
                            "/gallery/36%20PM.jpeg",
                            "/gallery/40%20PM.jpeg",
                            "/gallery/37%20PM.jpeg",
                            "/gallery/41.jpeg",
                            "/gallery/42%20PM.jpeg",
                            "/gallery/47%20PM.jpeg",
                        ].map((imgUrl, i) => (
                            <div key={i} className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg border border-slate-800">
                                <img 
                                    src={imgUrl} 
                                    alt={`Community Impact ${i + 1}`} 
                                    loading="lazy"
                                    className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:rotate-1"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute bottom-4 left-4 right-4 text-left">
                                        <div className="w-8 h-1 bg-emerald-500 mb-2 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 delay-100 rounded-full"></div>
                                        <span className="text-white font-bold text-sm tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                            {['Sustainable Farming', 'Tech Integration', 'Community Learning', 'Harvest Preparation', 'Mentorship Sessions', 'Agri-Business Models', 'Youth Empowerment', 'Global Networking'][i]}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="relative z-20">
                <PricingSection settings={settings} />
            </div>

            {/* Pre-footer CTA - Updated for urgency */}
            <section className="py-24 px-6 relative overflow-hidden border-t border-slate-800">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-slate-950" />
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#10b981 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">Ready to Transition to <br />Sustainable Earning?</h2>
                    <p className="text-xl text-emerald-100/80 mb-10 max-w-2xl mx-auto font-medium">Join over 100+ pioneers who have already launched micro-enterprises through our pilot programs.</p>
                    <Link to="/register" className="inline-flex h-16 items-center justify-center px-12 rounded-full bg-white text-emerald-950 font-black text-lg hover:scale-105 transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                        Launch Your Career Free
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;