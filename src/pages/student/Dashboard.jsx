import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, BookOpen, Clock, Award, TrendingUp, MoreHorizontal, Loader, PlayCircle } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { Link } from 'react-router-dom';
import WelcomeVideo from '../../components/shared/WelcomeVideo';

// Map of stat titles to their Lucide icons and Tailwind colors
const statIcons = {
    "Courses Enrolled": { icon: BookOpen, color: "bg-emerald-50 text-emerald-600" },
    "Hours Learned": { icon: Clock, color: "bg-orange-50 text-orange-600" },
    "Certificates Earned": { icon: Award, color: "bg-blue-50 text-blue-600" },
    "Avg. Quiz Score": { icon: TrendingUp, color: "bg-purple-50 text-purple-600" },
};

const Dashboard = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user, logout } = useAuth();
    const settings = useSettings();

    const [courses, setCourses] = useState([]);
    const [activity, setActivity] = useState([]);
    const [quota, setQuota] = useState(null);
    
    // Fallback values prevents crash if user is loading
    const name = user?.name || 'Student';

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/student/dashboard/stats'); 
                const coursesRes = await api.get('/student/courses');
                const activityRes = await api.get('/student/activity');

                // Fetch all data in parallel for performance
                // const [statsRes, coursesRes, activityRes] = await Promise.all([
                //     // api.get('/student/dashboard/stats'),
                //     api.get('/student/courses'), // Your new endpoint
                //     api.get('/student/activity') // Your new endpoint
                // ]);
                // Construct the final array of stats with titles for the map key lookup
                const fetchedStats = [
                    { title: "Courses Enrolled", ...response.data.stats.enrolled },
                    { title: "Hours Learned", ...response.data.stats.hours },
                    { title: "Certificates Earned", ...response.data.stats.certificates },
                    { title: "Avg. Quiz Score", ...response.data.stats.quiz_score },
                ];
                
                setStats(fetchedStats);
                setCourses(coursesRes.data.data || []);
                setActivity(activityRes.data.data || []);
                setQuota(response.data.quota || null);
            } catch (error) {
                console.error("Failed to fetch dashboard stats:", error);
                setStats([]);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    // --- Helper: Calculate Max Value for Chart Scaling ---
    const maxActivityCount = Math.max(...activity.map(a => a.count), 1); // Avoid div by zero


    // --- Stats Card Component ---
    const StatCard = ({ stat }) => {
        
        // --- FIX: Safely access icon and color, defaulting for placeholders ---
        const statConfig = statIcons[stat.title] || { icon: Loader, color: "bg-slate-100 text-slate-500" };
        const Icon = statConfig.icon;
        const colorClass = statConfig.color;
        // ---------------------------------------------------------------------

        // Use isPositive = true for placeholders, and the actual value if available
        const isPositive = stat.isPositive !== undefined ? stat.isPositive : true;
        const value = stat.value !== undefined ? stat.value : '...';
        const change = stat.change !== undefined ? stat.change : '...';


        return (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                
                <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl ${colorClass}`}>
                        <Icon size={24} className={loading ? 'animate-spin' : ''} />
                    </div>
                    <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
                        {isPositive ? <ArrowUp size={12} className="mr-1" /> : <ArrowDown size={12} className="mr-1" />}
                        {change}
                    </span>
                </div>
                {loading ? (
                    <div className="h-6 w-1/3 bg-slate-200 rounded animate-pulse mb-2"></div>
                ) : (
                    <h3 className="text-3xl font-bold text-dark mb-1">{value}</h3>
                )}
                <p className="text-slate-500 text-sm font-medium">{stat.title}</p>
            </div>
        );
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
                <div className="flex-1">
                    <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">Welcome back, {name}.</h1>
                    <p className="text-slate-500 text-sm mt-1"> Here's what's happening today.</p>
                </div>
                
                {quota && (
                    <div className="bg-white px-4 py-2.5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4 w-full sm:w-auto">
                        <div className="flex-1 sm:text-right">
                            <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Monthly Limit</p>
                            <p className="text-sm font-black text-slate-700">{quota.used} / {quota.limit} Courses</p>
                        </div>
                        <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="22" cy="22" r="19" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-slate-100" />
                                <circle cx="22" cy="22" r="19" fill="transparent" stroke="currentColor" strokeWidth="4" className="text-primary transition-all duration-1000" strokeDasharray={120} strokeDashoffset={120 - (120 * quota.percent) / 100} strokeLinecap="round" />
                            </svg>
                            <span className="absolute text-[10px] font-black text-primary">{quota.percent}%</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Introductory Video Section */}
            <WelcomeVideo 
                title={`Getting Started with ${settings.platform_name}`}
                videoUrl={settings.student_intro_video}
                subtitle="Welcome to the community! Watch this quick guide to learn how to navigate your courses, track progress, and earn certificates."
            />

            {/* --- 1. STATS CARDS --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {loading ? (
                    // Render 4 generic placeholder stats while loading
                    [...Array(4)].map((_, i) => (
                        <StatCard key={i} stat={{ title: ["Courses Enrolled", "Hours Learned", "Certificates Earned", "Avg. Quiz Score"][i] }} />
                    ))
                ) : (
                    // Render fetched stats
                    stats.map((stat, i) => <StatCard key={i} stat={stat} />)
                )}
            </div>

            {/* --- 2. CHART & LISTS SECTION --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                
                {/* LEFT: Activity Chart */}
                <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6 md:mb-8">
                        <h3 className="text-lg font-bold text-dark">Learning Activity</h3>
                        <button className="text-slate-400 hover:text-primary"><MoreHorizontal /></button>
                    </div>

                    {loading ? (
                        <div className="h-48 md:h-64 flex items-end justify-between px-4 animate-pulse gap-2">
                             {[...Array(7)].map((_, i) => <div key={i} className="flex-1 bg-slate-200 rounded-t-lg" style={{ height: `${Math.random() * 80 + 20}%` }}></div>)}
                        </div>
                    ) : (
                        <div className="h-48 md:h-64 flex items-end justify-between space-x-2 md:space-x-4 px-1 md:px-2">
                            {activity.map((item, i) => {
                                // Calculate dynamic height based on max value
                                const heightPercent = item.count === 0 ? 4 : (item.count / maxActivityCount) * 100;
                                
                                return (
                                    <div key={i} className="flex-1 flex flex-col justify-end group cursor-pointer h-full">
                                        {/* Bar Container */}
                                        <div className="relative w-full flex items-end justify-center h-full">
                                            {/* Tooltip */}
                                            <div className="opacity-0 group-hover:opacity-100 absolute -top-8 transition-opacity bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded mb-1 z-10 pointer-events-none whitespace-nowrap shadow-xl">
                                                {item.count} Lessons
                                            </div>
                                            
                                            {/* The Bar */}
                                            <div 
                                                className={`w-full max-w-[40px] rounded-t-lg transition-all duration-700 ease-out ${item.count > 0 ? 'bg-primary/90 group-hover:bg-primary' : 'bg-slate-100'}`}
                                                style={{ height: `${heightPercent}%` }}
                                            ></div>
                                        </div>
                                        
                                        {/* Day Label */}
                                        <div className="text-center text-[10px] text-slate-400 font-bold mt-3 uppercase tracking-wider">
                                            {item.day}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                    
                    
                    <div className="flex justify-between text-[10px] text-slate-400 mt-6 font-bold uppercase tracking-tighter sm:tracking-normal overflow-hidden gap-1">
                        <span>Jan</span><span className="hidden sm:inline">Feb</span><span>Mar</span><span className="hidden sm:inline">Apr</span><span>May</span><span className="hidden sm:inline">Jun</span>
                        <span>Jul</span><span className="hidden sm:inline">Aug</span><span>Sep</span><span className="hidden sm:inline">Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                </div>

                {/* RIGHT: Top Courses List (Keep hardcoded for now) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-dark">Continue Learning</h3>
                        <Link to="/student/my-courses" className="text-xs font-bold text-primary hover:underline">View All</Link>
                    </div>

                    <div className="space-y-6 overflow-y-auto pr-1 max-h-[400px] custom-scrollbar">
                        {loading ? (
                            <div className="space-y-4">
                                {[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-slate-100 rounded-lg animate-pulse"></div>)}
                            </div>
                        ) : courses.length > 0 ? (
                            courses.slice(0, 5).map((course, i) => (
                                <div key={course.id} className="flex items-center space-x-4 group">
                                    {/* Thumbnail */}
                                    <div className="w-14 h-14 rounded-lg bg-slate-100 overflow-hidden shrink-0 relative">
                                        <img 
                                            src={course.thumbnail_url || `https://source.unsplash.com/random/100x100?education=${i}`} 
                                            alt="" 
                                            className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition duration-500" 
                                        />
                                    </div>
                                    
                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-dark line-clamp-1 group-hover:text-primary transition">
                                            {course.title}
                                        </h4>
                                        <div className="flex justify-between text-xs text-slate-400 mb-1.5 mt-1">
                                            <span>{course.progress}% Complete</span>
                                        </div>
                                        {/* Progress Bar */}
                                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full transition-all duration-700 ${course.progress === 100 ? 'bg-emerald-500' : 'bg-primary'}`} 
                                                style={{ width: `${course.progress}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <Link 
                                        to={`/classroom/${course.id}`} 
                                        className="p-2 text-slate-300 hover:text-primary hover:bg-violet-50 rounded-full transition"
                                    >
                                        <PlayCircle size={24} />
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8">
                                <p className="text-slate-400 text-sm mb-4">You aren't enrolled in any courses.</p>
                                <Link to="/courses" className="inline-block px-4 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-primary hover:text-white transition">
                                    Browse Courses
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;