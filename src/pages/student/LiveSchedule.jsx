import { useState, useEffect } from 'react';
import { Video, Lock, ExternalLink, Calendar, Clock, Timer, Loader } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar'; // <--- Import Navbar
import Footer from '../../components/layout/Footer';

const LiveSchedule = () => {
    const [webinars, setWebinars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());
    const { user, token } = useAuth();

    // 1. Update current time every minute
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    // 2. Fetch Webinars
    useEffect(() => {
        const fetchWebinars = async () => {
            try {
                const response = await api.get('/live-classes');
                const data = Array.isArray(response.data) ? response.data : (response.data.data || []);
                setWebinars(data);
            } catch (error) {
                console.error("Error fetching webinars:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchWebinars();
    }, []);

    // 3. Helper to calculate time remaining
    const getTimeRemaining = (startTime) => {
        const total = Date.parse(startTime) - Date.parse(currentTime);
        if (total <= 0) return null;

        const days = Math.floor(total / (1000 * 60 * 60 * 24));
        const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((total / 1000 / 60) % 60);

        if (days > 0) return `${days}d ${hours}h left`;
        if (hours > 0) return `${hours}h ${minutes}m left`;
        return `${minutes}m left`;
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-400 font-sans selection:bg-emerald-500/30">
            <Navbar />

            {/* --- 1. HERO HEADER --- */}
            <section className="pt-32 pb-16 relative overflow-hidden border-b border-slate-800/50">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] opacity-70" />
                    <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] opacity-50" />
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-widest mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Interactive Learning
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                        Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Webinars</span>
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto font-medium">
                        Exclusive masterclasses and live workshops hosted by industry experts.
                        Level up your skills with real-time interaction.
                    </p>
                </div>
            </section>

            {/* --- 2. MAIN CONTENT --- */}
            <div className="max-w-5xl mx-auto px-6 py-20">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4">
                        <div className="relative flex items-center justify-center">
                            <div className="absolute inset-0 border-t-2 border-emerald-500 rounded-full animate-spin w-12 h-12"></div>
                            <Video className="w-5 h-5 text-emerald-400 animate-pulse" />
                        </div>
                        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Syncing Schedule...</p>
                    </div>
                ) : (
                    <div className="grid gap-8">
                        {webinars.length > 0 ? (
                            webinars.map((webinar) => {
                                const webinarStartTime = new Date(webinar.start_time);
                                const timeLeft = getTimeRemaining(webinar.start_time);
                                
                                const isEnded = webinar.status === 'ended' || (currentTime - webinarStartTime > 10800000); 
                                const isLive = !isEnded && (webinar.status === 'live' || currentTime >= webinarStartTime);
                                
                                return (
                                    <div 
                                        key={webinar.id} 
                                        className={`group relative bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 border border-slate-800 transition-all duration-500 ${
                                            isEnded ? 'opacity-50 grayscale hover:opacity-70' : 'hover:border-emerald-500/30 hover:shadow-[0_0_50px_rgba(16,185,129,0.1)]'
                                        }`}
                                    >
                                        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
                                            
                                            <div className="flex flex-col md:flex-row gap-6 flex-1 w-full text-center md:text-left">
                                                {/* Webinar Icon Holder */}
                                                <div className={`mx-auto md:mx-0 w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-500 group-hover:scale-105 ${
                                                    isEnded ? 'bg-slate-800 border-slate-700 text-slate-500' : 
                                                    isLive ? 'bg-red-500/10 border-red-500/30 text-red-500 animate-pulse' : 
                                                    'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                                                }`}>
                                                    <Video size={36} />
                                                </div>
                                                
                                                <div className="flex-1 space-y-3">
                                                    <div className="flex flex-col md:flex-row items-center gap-3">
                                                        <h3 className="text-2xl font-black text-white">{webinar.title}</h3>
                                                        <div className="flex gap-2">
                                                            {isEnded ? (
                                                                <span className="bg-slate-800 text-slate-400 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-slate-700">Archived</span>
                                                            ) : isLive ? (
                                                                <span className="bg-red-500/20 text-red-400 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-red-500/30 flex items-center gap-1.5">
                                                                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                                                                    Live Now
                                                                </span>
                                                            ) : timeLeft && (
                                                                <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-emerald-500/20 flex items-center gap-1.5">
                                                                    <Timer size={12} /> {timeLeft}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <p className="text-slate-400 text-base leading-relaxed line-clamp-2 max-w-xl">{webinar.description}</p>
                                                    
                                                    <div className="flex flex-wrap justify-center md:justify-start gap-6 pt-2 text-sm font-bold text-slate-500 uppercase tracking-tighter">
                                                        <span className="flex items-center gap-2 group/icon transition-colors hover:text-white">
                                                            <Calendar size={16} className="text-emerald-500" /> {webinarStartTime.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                                        </span>
                                                        <span className="flex items-center gap-2 group/icon transition-colors hover:text-white">
                                                            <Clock size={16} className="text-indigo-400" /> {webinarStartTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Action Area */}
                                            <div className="w-full md:w-auto shrink-0">
                                                {isEnded ? (
                                                    <button disabled className="w-full md:w-auto bg-slate-800 border border-slate-700 text-slate-500 px-10 py-4 rounded-2xl font-black uppercase tracking-widest cursor-not-allowed">
                                                        Completed
                                                    </button>
                                                ) : !token ? (
                                                    <Link to="/login" className="flex items-center justify-center bg-white text-slate-950 px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-white/5 w-full whitespace-nowrap">
                                                        Get Access
                                                    </Link>
                                                ) : !user?.is_subscriber ? (
                                                    <Link to="/subscribe" className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition shadow-2xl shadow-amber-900/20 w-full whitespace-nowrap">
                                                        <Lock size={18} />
                                                        Subscribe to Join
                                                    </Link>
                                                ) : (
                                                    <a 
                                                        href={webinar.meet_link || '#'} 
                                                        target={webinar.meet_link ? "_blank" : "_self"}
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => {
                                                            if (!webinar.meet_link) {
                                                                e.preventDefault();
                                                                alert("Meeting link is being generated. Please wait a moment.");
                                                            }
                                                        }}
                                                        className={`flex items-center justify-center gap-2 px-10 py-4 rounded-2xl font-black uppercase tracking-widest transition shadow-2xl w-full whitespace-nowrap ${
                                                            isLive && webinar.meet_link
                                                            ? 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-emerald-500/20 hover:scale-[1.02] active:scale-95' 
                                                            : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed pointer-events-none'
                                                        }`}
                                                    >
                                                        <ExternalLink size={20} />
                                                        {isLive ? 'Launch Class' : 'Coming Soon'}
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-24 bg-slate-900/20 rounded-3xl border border-dashed border-slate-800">
                                <Video className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                                <h4 className="text-xl font-bold text-white mb-2">Patience is a Virtue</h4>
                                <p className="text-slate-500 max-w-sm mx-auto">We're currently planning our next batch of masterclasses. Check back soon for updates!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
            
            <Footer />
        </div>
    );
};

export default LiveSchedule;