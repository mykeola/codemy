// src/pages/lecturer/LecturerDashboard.jsx

import { useState, useEffect } from 'react';
import { Users, DollarSign, BookOpen, Star, Loader, Info } from 'lucide-react';
import api from '../../api/axios';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import WelcomeVideo from '../../components/shared/WelcomeVideo';

const LecturerDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const settings = useSettings();
    const { user } = useAuth();

    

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
        { label: "Mentor Rating", value: data.avg_rating || 'N/A', icon: Star, color: "bg-amber-100 text-amber-600" },
    ];

    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Mentor Dashboard</h1>
            
            <WelcomeVideo 
                title="Mentor Command Center"
                videoUrl={settings.lecturer_intro_video}
                subtitle="Master your teaching dashboard. Learn how to upload high-quality courses, manage students, and optimize your earnings."
            />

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

            {/* Welcome Guidelines Section */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-8 mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-violet-100 text-violet-600 rounded-lg">
                        <Info size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Dear {user?.name || 'Mentor'},</h2>
                </div>
                
                <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                    Welcome to <span className="font-bold text-violet-600">Codemy!</span><br />
                    We are excited to have you join the Codemy platform as a mentor. Codemy is an online learning platform that support startups and young entrepreneurs gain practical business, agriculture and tech skills through structured courses, videos, and hands-on learning at their own pace, to help entrepreneurs, launch, develop and grow sustainable businesses in Africa. Our goal is to build a strong learning community that transition knowledge to earnings and where experts like you can teach, mentor, and impact thousands of learners to establish Africa’s next generation businesses while you also monetize your expertise.
                </p>
                
                <div className="space-y-8">
                    <h3 className="text-xl font-semibold text-slate-800 border-b pb-2 border-slate-100">As a Codemy mentor, please carefully read the following guidelines and expectations:</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">1</span>
                                Free Course Requirement
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed pl-8">Every mentor is expected to develop at least one free course on the platform. This allows learners to experience your teaching style and the quality of your content before enrolling in your premium courses. Please make it good.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">2</span>
                                Premium Course Development
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed pl-8">Each mentor is expected to develop a minimum of four (4) courses every year for premium subscribers on the platform.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">3</span>
                                Course Pricing Guidelines
                            </h4>
                            <div className="text-sm text-slate-600 leading-relaxed pl-8">
                                <p>While mentors are allowed to price their courses based on the value they provide; we recommend the following pricing structure:</p>
                                <ul className="mt-2 space-y-1 font-medium text-slate-700">
                                    <li>• Short Courses: From ₦4,000</li>
                                    <li>• Standard Courses: ₦10,000 – ₦20,000</li>
                                    <li>• Certification Programs: Around ₦100,000</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">4</span>
                                Course Content Requirements
                            </h4>
                            <div className="text-sm text-slate-600 leading-relaxed pl-8">
                                <p>Each course should be comprehensive and include:</p>
                                <ul className="mt-2 grid grid-cols-2 gap-1 text-slate-700 font-medium">
                                    <li>• Written materials</li>
                                    <li>• Videos/Links</li>
                                    <li>• PPT presentations</li>
                                    <li>• Assignments</li>
                                    <li>• Worksheets</li>
                                    <li>• Teaching aids</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">5</span>
                                Revenue Sharing
                            </h4>
                            <div className="text-sm text-slate-600 leading-relaxed pl-8 font-medium">
                                <div className="flex justify-between items-center py-1 border-b border-slate-50">
                                    <span>Mentor</span>
                                    <span className="text-violet-600 font-bold">75%</span>
                                </div>
                                <div className="flex justify-between items-center py-1 border-b border-slate-50">
                                    <span>Codemy Platform</span>
                                    <span className="text-violet-600 font-bold">20%</span>
                                </div>
                                <div className="flex justify-between items-center py-1">
                                    <span>Marketing & Promotion</span>
                                    <span className="text-violet-600 font-bold">5%</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">6</span>
                                Mentor Store
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed pl-8">Please take note of the Store section on your dashboard. Mentors can sell: <span className="font-medium text-slate-700 italic">Books, E-books, Training manuals, Templates, Digital materials</span>. This provides an additional income stream.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">7</span>
                                Mentor Profile
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed pl-8">All mentors must upload: A detailed biography, areas of specialization, and a professional photograph. This helps learners know and trust their mentors.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">8</span>
                                Live Classes and Webinars
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed pl-8">Mentors are expected to make themselves available occasionally for: Live classes, Webinars, Q&A sessions, and Mentorship sessions for learners.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">9</span>
                                Contact Information
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed pl-8">Please update: WhatsApp number, Email address, LinkedIn profile link, and any social media platform you have. This helps with advertising and promotion.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-600 text-white text-xs">10</span>
                                Quality and Course Updates
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed pl-8">Mentors are encouraged to: Update courses regularly, respond to student questions, and maintain high teaching quality.</p>
                        </div>
                    </div>
                    
                    <div className="pt-8 border-t border-slate-100 text-center md:text-left">
                        <p className="text-slate-600 italic mb-6">We are very excited to work with you and look forward to seeing the amazing courses you will create and the impact you will make on learners.</p>
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <p className="text-slate-900 font-bold text-xl">Once again, welcome to Codemy.</p>
                                <p className="text-slate-500 mt-1">Warm regards,</p>
                                <p className="font-bold text-violet-600 text-xl">Codemy Team</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LecturerDashboard;