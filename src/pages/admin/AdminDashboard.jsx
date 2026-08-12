import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { 
    ShoppingBag, DollarSign, FileText, Users, MoreHorizontal, ArrowUp, ArrowDown, Loader 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import WelcomeVideo from '../../components/shared/WelcomeVideo';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const settings = useSettings();

    const { user, logout } = useAuth();
    
      // Fallback values prevents crash if user is loading
      const name = user?.name || 'Admin User';
      const role = user?.role === 'super_admin' ? 'Super Admin' : 'Administrator';
      const avatar = user?.avatar || `https://ui-avatars.com/api/?name=${name}&background=random`;
    

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/dashboard');
                setStats(response.data.stats || response.data);
            } catch (error) {
                console.error("Failed to load admin stats");
                setStats(null);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="flex h-96 items-center justify-center text-primary"><Loader className="animate-spin" size={40} /></div>;
    if (!stats) return <div className="text-center p-10 text-red-500">Failed to load data.</div>;

    // Reusable Stats Card Component
    const StatsCard = ({ icon: Icon, title, value, subtext, color }) => (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
            <div className="z-10">
                <div className={`p-3 rounded-xl w-fit mb-4 ${color.bg} ${color.text}`}>
                    <Icon size={24} />
                </div>
                <p className="text-slate-400 text-xs font-bold uppercase mb-1 tracking-wider">{title}</p>
                <h3 className="text-2xl font-extrabold text-slate-800">{value}</h3>
                <div className="flex items-center mt-2 text-xs font-medium text-slate-500">
                    {subtext}
                </div>
            </div>
            
            {/* Background Decoration */}
            <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 ${color.bg}`}></div>
        </div>
    );

    return (
        <div className="space-y-8 max-w-[1600px] mx-auto">
            
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
                    <p className="text-slate-500 text-sm mt-1">Welcome back, {name}. Here's what's happening today.</p>
                </div>
                <button className="text-sm font-bold text-primary bg-primary/10 px-4 py-2 rounded-lg hover:bg-primary/20 transition">
                    Download Report
                </button>
            </div>

            <WelcomeVideo 
                title="Admin Control Center"
                videoUrl={settings.admin_intro_video}
                subtitle="Master the platform's infrastructure. Learn how to verify mentors, manage subscriptions, and oversee the entire ecosystem."
            />

            {/* --- 1. TOP STATS ROW --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard 
                    icon={DollarSign} 
                    title="Platform Revenue" 
                    value={`₦${parseFloat(stats.revenue || 0).toLocaleString()}`} 
                    subtext="20% cut from sales & subs"
                    color={{ bg: 'bg-emerald-100', text: 'text-emerald-600' }}
                />
                <StatsCard 
                    icon={ShoppingBag} 
                    title="Pending Payouts" 
                    value={`₦${parseFloat(stats.pending_payouts || 0).toLocaleString()}`} 
                    subtext="To be paid to mentors"
                    color={{ bg: 'bg-amber-100', text: 'text-amber-600' }}
                />
                <StatsCard 
                    icon={Users} 
                    title="Total Students" 
                    value={stats.students} 
                    subtext="Active learners"
                    color={{ bg: 'bg-blue-100', text: 'text-blue-600' }}
                />
                <StatsCard 
                    icon={FileText} 
                    title="Content Library" 
                    value={stats.courses} 
                    subtext={`${stats.pending_lecturers} pending lecturers`}
                    color={{ bg: 'bg-purple-100', text: 'text-purple-600' }}
                />
            </div>

            {/* --- 2. MIDDLE SECTION --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Recent Activity / Chart Placeholder */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-[400px] flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-slate-800">Revenue Analytics</h3>
                        <div className="flex gap-2">
                            <span className="w-3 h-3 rounded-full bg-emerald-500"></span> <span className="text-xs text-slate-500">Income</span>
                            <span className="w-3 h-3 rounded-full bg-amber-500 ml-2"></span> <span className="text-xs text-slate-500">Payouts</span>
                        </div>
                    </div>
                    
                    {/* CSS Chart Visual */}
                    <div className="flex-1 bg-slate-50 rounded-xl relative overflow-hidden flex items-end px-4 pb-0 gap-4 pt-10">
                        {/* Fake Bars */}
                        {[35, 55, 40, 70, 50, 85, 60, 75, 50, 90, 65, 80].map((h, i) => (
                            <div key={i} className="flex-1 flex gap-1 items-end h-full group">
                                <div className="w-full bg-emerald-200 rounded-t-sm relative transition-all hover:bg-emerald-400" style={{ height: `${h}%` }}>
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition">
                                        ₦{(h * 1500).toLocaleString()}
                                    </div>
                                </div>
                                <div className="w-full bg-amber-200 rounded-t-sm transition-all hover:bg-amber-400" style={{ height: `${h * 0.6}%` }}></div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Pending Lecturers */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Action Card */}
                    <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-violet-200">
                        <h3 className="text-lg font-bold mb-2">Pending Approvals</h3>
                        <p className="text-violet-100 text-sm mb-6 opacity-90">
                            There are <span className="font-bold text-white bg-white/20 px-1.5 py-0.5 rounded">{stats.pending_lecturers}</span> mentors waiting for verification.
                        </p>
                        <button className="w-full py-3 bg-white text-violet-700 font-bold rounded-xl text-sm hover:bg-violet-50 transition shadow-sm">
                            Review Applications
                        </button>
                    </div>

                    {/* Top Countries Placeholder */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Traffic Sources</h3>
                        <div className="space-y-4">
                            {[
                                { name: "Nigeria", value: "65%", flag: "🇳🇬", color: "w-[65%] bg-green-500" },
                                { name: "United Kingdom", value: "15%", flag: "🇬🇧", color: "w-[15%] bg-blue-500" },
                                { name: "United States", value: "12%", flag: "🇺🇸", color: "w-[12%] bg-red-500" },
                                { name: "Ghana", value: "8%", flag: "🇬🇭", color: "w-[8%] bg-yellow-500" },
                            ].map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                                        <span className="flex items-center gap-2 text-lg">{item.flag} <span className="text-xs text-slate-500">{item.name}</span></span>
                                        <span>{item.value}</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${item.color}`}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;