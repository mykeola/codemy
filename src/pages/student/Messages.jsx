import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Search, ChevronRight, Hash, Loader, User, Users } from 'lucide-react';
import api from '../../api/axios';
import CourseForum from './CourseForum';
import { useAuth } from '../../context/AuthContext';

export default function Messages() {
    const { user: currentUser } = useAuth();
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [selectedCourseId, setSelectedCourseId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // 1. Fetch Student's Enrolled Courses
    useEffect(() => {
        const fetchMyCourses = async () => {
            try {
                // Fetching enrolled courses using the standard student dashboard endpoint
                const res = await api.get('/student/courses');
                const enrolledCourses = res.data.data || [];
                setCourses(enrolledCourses);

                // Auto-select first course if available
                if (enrolledCourses.length > 0) {
                    setSelectedCourseId(enrolledCourses[0].id);
                }
            } catch (error) {
                console.error("Failed to fetch student courses", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMyCourses();
    }, []);

    const [showSidebar, setShowSidebar] = useState(true);

    // Close sidebar on mobile by default
    useEffect(() => {
        if (window.innerWidth < 1024) {
            setShowSidebar(false);
        }
    }, []);

    const filteredCourses = courses.filter(course => 
        course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const selectedCourse = courses.find(c => c.id === selectedCourseId);

    const handleCourseSelect = (id) => {
        setSelectedCourseId(id);
        if (window.innerWidth < 1024) {
            setShowSidebar(false);
        }
    };

    if (loading) {
        return (
            <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
                <Loader className="animate-spin text-primary" size={40} />
                <p className="text-slate-500 font-medium animate-pulse">Loading your communities...</p>
            </div>
        );
    }

    return (
        <div className="flex h-[calc(100vh-140px)] bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 mt-2 relative">
            {/* --- LEFT: SIDEBAR --- */}
            <div className={`
                ${showSidebar ? 'translate-x-0' : '-translate-x-full'}
                absolute lg:relative z-30 w-full md:w-80 h-full bg-slate-50 border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0
            `}>
                <div className="p-4 md:p-6 border-b border-slate-200 bg-white">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg md:text-xl font-bold text-slate-800 flex items-center gap-2">
                            <MessageCircle size={22} className="text-primary" />
                            Communities
                        </h2>
                        <button onClick={() => setShowSidebar(false)} className="lg:hidden p-2 text-slate-400 hover:text-slate-600">
                            <ChevronRight size={20} className="rotate-180" />
                        </button>
                    </div>
                    
                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                            type="text"
                            placeholder="Filter your courses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-100 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar scrollbar-thin scrollbar-thumb-slate-200">
                    {filteredCourses.map(course => (
                        <button
                            key={course.id}
                            onClick={() => handleCourseSelect(course.id)}
                            className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center justify-between group
                                ${selectedCourseId === course.id
                                    ? 'bg-white shadow-sm border border-slate-200 ring-1 ring-primary/10'
                                    : 'hover:bg-white hover:shadow-sm border border-transparent'
                                }
                            `}
                        >
                            <div className="flex items-center gap-3 overflow-hidden">
                                <div className={`shrink-0 p-2.5 rounded-lg transition-colors
                                    ${selectedCourseId === course.id ? 'bg-primary/10 text-primary' : 'bg-slate-200 text-slate-500'}
                                `}>
                                    <Hash size={18} />
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className={`text-sm font-bold truncate ${selectedCourseId === course.id ? 'text-slate-800' : 'text-slate-600'}`}>
                                        {course.title}
                                    </h3>
                                    <p className="text-[10px] text-slate-400 font-medium">
                                        {course.lessons_count || 0} Lessons • Community
                                    </p>
                                </div>
                            </div>
                            {selectedCourseId === course.id && (
                                <ChevronRight size={14} className="text-primary" />
                            )}
                        </button>
                    ))}

                    {courses.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 text-center px-4">
                            <div className="bg-slate-100 p-4 rounded-full mb-4">
                                <MessageCircle size={32} className="text-slate-300" />
                            </div>
                            <p className="text-sm font-bold text-slate-400">No Enrolled Courses</p>
                            <p className="text-xs text-slate-400 mt-1">Enroll in a course to join its community.</p>
                        </div>
                    )}
                </div>

                {/* Bottom Profile Info */}
                <div className="p-4 border-t border-slate-200 bg-white flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                        <img 
                            src={currentUser?.avatar_url || currentUser?.avatar || `https://ui-avatars.com/api/?name=${currentUser?.name}`} 
                            alt="Me" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-xs font-bold text-slate-800 truncate">{currentUser?.name}</p>
                        <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Online</span>
                    </div>
                </div>
            </div>

            {/* Backdrop for mobile */}
            {showSidebar && (
                <div 
                    className="fixed inset-0 bg-black/20 z-20 lg:hidden backdrop-blur-sm"
                    onClick={() => setShowSidebar(false)}
                />
            )}

            {/* --- RIGHT: CHAT AREA --- */}
            <div className="flex-1 flex flex-col bg-slate-100 relative overflow-hidden h-full">
                {selectedCourse ? (
                    <div className="flex-1 flex flex-col h-full p-4 lg:p-6 overflow-hidden">
                        {/* Header Area */}
                        <div className="mb-4 lg:mb-6 flex items-center justify-between">
                            <div className="flex items-center gap-3 overflow-hidden">
                                <button onClick={() => setShowSidebar(true)} className="lg:hidden p-2 bg-white rounded-lg shadow-sm border border-slate-200 text-slate-500">
                                    <MessageCircle size={18} />
                                </button>
                                <div className="overflow-hidden">
                                    <h1 className="text-lg md:text-2xl font-bold text-slate-800 tracking-tight truncate">{selectedCourse.title}</h1>
                                    <div className="flex items-center gap-2 mt-0.5 md:mt-1">
                                        <p className="text-[10px] md:text-xs text-slate-500 truncate">General Discussion Forum</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-2 md:gap-4 shrink-0">
                                {selectedCourse.lecturer && (
                                    <div className="hidden sm:flex items-center gap-3 mr-2 md:mr-4">
                                        <div className="text-right hidden md:block">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1 text-right">Instructor</p>
                                            <p className="text-sm font-bold text-slate-800 leading-none">{selectedCourse.lecturer.name}</p>
                                        </div>
                                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white shadow-sm overflow-hidden bg-slate-100">
                                            <img 
                                                src={selectedCourse.lecturer.avatar_url || selectedCourse.lecturer.avatar || `https://ui-avatars.com/api/?name=${selectedCourse.lecturer.name}`} 
                                                alt="Instructor" 
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                )}
                                <div className="bg-emerald-500 text-white px-3 md:px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold shadow-sm flex items-center gap-1.5 md:gap-2">
                                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full animate-pulse"></span>
                                    <span className="hidden xs:inline">LIVE</span>
                                </div>
                            </div>
                        </div>

                        {/* CHAT COMPONENT CONTAINER */}
                        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
                            <CourseForum
                                courseId={selectedCourseId}
                                currentUser={currentUser}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center bg-slate-50">
                        <button onClick={() => setShowSidebar(true)} className="lg:hidden absolute top-4 left-4 p-2 bg-white rounded-lg shadow-sm border border-slate-200 text-slate-500">
                            <MessageCircle size={20} />
                        </button>
                        <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-6 border border-slate-100 rotate-3">
                             <MessageCircle size={40} className="text-primary opacity-20" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-800 mb-2">Your Communities</h2>
                        <p className="text-sm text-slate-500 max-w-xs mx-auto">Select a course from the left to join the discussion with other students and instructors.</p>
                        
                        {!courses.length && (
                             <button 
                                onClick={() => navigate('/library')}
                                className="mt-8 bg-primary text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all text-sm"
                            >
                                Explorer Courses
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}