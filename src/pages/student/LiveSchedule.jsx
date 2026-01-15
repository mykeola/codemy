import { useState, useEffect } from 'react';
import { Video, Lock, ExternalLink, Calendar, Clock, Timer, Loader } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar'; // <--- Import Navbar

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
        <div className="min-h-screen bg-slate-50">
            {/* --- 1. Navbar --- */}
            <Navbar />

            {/* --- 2. Main Content Wrapper (with padding top) --- */}
            <div className="max-w-6xl mx-auto px-4 py-12 pt-28">
                
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold text-slate-900">Live Webinars</h2>
                    <p className="text-slate-500 mt-2">Exclusive masterclasses for our premium students.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader className="animate-spin text-primary" size={40} />
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {webinars.length > 0 ? (
                            webinars.map((webinar) => {
                                const webinarStartTime = new Date(webinar.start_time);
                                const timeLeft = getTimeRemaining(webinar.start_time);
                                
                                // Logic for states
                                const isEnded = webinar.status === 'ended' || (currentTime - webinarStartTime > 10800000); // 3 hours
                                const isLive = !isEnded && (webinar.status === 'live' || currentTime >= webinarStartTime);
                                
                                return (
                                    <div 
                                        key={webinar.id} 
                                        className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden transition-all ${
                                            isEnded ? 'opacity-60 grayscale-[0.5]' : 'hover:shadow-md'
                                        }`}
                                    >
                                        {/* Vertical Status Color Strip */}
                                        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                                            isEnded ? 'bg-slate-300' : isLive ? 'bg-red-500' : 'bg-indigo-500'
                                        }`}></div>

                                        <div className="flex items-start gap-5 w-full">
                                            <div className={`p-4 rounded-xl shrink-0 ${
                                                isEnded ? 'bg-slate-100 text-slate-400' : isLive ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-indigo-50 text-indigo-600'
                                            }`}>
                                                <Video size={28} />
                                            </div>
                                            
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3">
                                                    <h3 className="text-xl font-bold text-slate-800">{webinar.title}</h3>
                                                    {isEnded ? (
                                                        <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Ended</span>
                                                    ) : isLive ? (
                                                        <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Live Now</span>
                                                    ) : timeLeft && (
                                                        <span className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                                                            <Timer size={12} /> {timeLeft}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-slate-500 text-sm mt-1 max-w-md">{webinar.description}</p>
                                                
                                                <div className="flex flex-wrap gap-4 mt-4 text-xs font-semibold text-slate-400">
                                                    <span className="flex items-center gap-1.5"><Calendar size={14}/> {webinarStartTime.toLocaleDateString()}</span>
                                                    <span className="flex items-center gap-1.5"><Clock size={14}/> {webinarStartTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="w-full md:w-auto">
                                            {isEnded ? (
                                                <button disabled className="bg-slate-100 text-slate-400 px-8 py-3 rounded-xl font-bold w-full cursor-not-allowed">
                                                    Class Ended
                                                </button>
                                            ) : !token ? (
                                                <Link to="/login" className="flex items-center justify-center bg-slate-100 text-slate-600 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition w-full whitespace-nowrap">
                                                    Login to Access
                                                </Link>
                                            ) : !user?.is_subscriber ? (
                                                <Link to="/subscribe" className="flex items-center justify-center gap-2 bg-amber-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-600 transition shadow-lg w-full whitespace-nowrap">
                                                    <Lock size={18} />
                                                    Unlock with ₦4,990
                                                </Link>
                                            ) : (
                                                /* SUBSCRIBER JOIN BUTTON */
                                                <a 
                                                    href={webinar.meet_link || '#'} 
                                                    target={webinar.meet_link ? "_blank" : "_self"}
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => {
                                                        if (!webinar.meet_link) {
                                                            e.preventDefault();
                                                            alert("Meeting link is being generated. Please wait a moment or refresh.");
                                                        }
                                                    }}
                                                    className={`flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold transition shadow-lg w-full whitespace-nowrap ${
                                                        isLive && webinar.meet_link
                                                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100' 
                                                        : 'bg-slate-200 text-slate-500 cursor-not-allowed pointer-events-none'
                                                    }`}
                                                >
                                                    <ExternalLink size={18} />
                                                    {isLive ? 'Join Now' : 'Join Soon'}
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-200 text-slate-400">
                                No webinars scheduled.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LiveSchedule;