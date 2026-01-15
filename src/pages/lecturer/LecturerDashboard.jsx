// src/pages/lecturer/LecturerDashboard.jsx

import { useState, useEffect } from 'react';
import { Users, DollarSign, BookOpen, Star, Loader } from 'lucide-react';
import api from '../../api/axios';

const LecturerDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Consuming GET api/lecturer/stats
                const response = await api.get('/lecturer/stats');
                setStats(response.data);
            } catch (error) {
                console.error("Failed to load lecturer stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="h-96 flex items-center justify-center"><Loader className="animate-spin text-violet-600" /></div>;

    // Default values in case API returns partial data
    const data = stats || { total_students: 0, total_earnings: 0, total_courses: 0, avg_rating: 0 };

    const cards = [
        { label: "Total Earnings", value: `#${data.total_earnings?.toLocaleString() || '0'}`, icon: DollarSign, color: "bg-emerald-100 text-emerald-600" },
        { label: "Total Students", value: data.total_students || 0, icon: Users, color: "bg-blue-100 text-blue-600" },
        { label: "Active Courses", value: data.total_courses || 0, icon: BookOpen, color: "bg-violet-100 text-violet-600" },
        { label: "Instructor Rating", value: data.avg_rating || 'N/A', icon: Star, color: "bg-amber-100 text-amber-600" },
    ];

    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Instructor Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {cards.map((card, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center">
                        <div className={`p-4 rounded-full ${card.color} mr-4`}>
                            <card.icon size={24} />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">{card.label}</p>
                            <h3 className="text-2xl font-bold text-slate-800">{card.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Placeholder for Recent Activity */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 h-64 flex items-center justify-center text-slate-400">
                [Chart Placeholder: Weekly Student Enrollment]
            </div>
        </div>
    );
};

export default LecturerDashboard;