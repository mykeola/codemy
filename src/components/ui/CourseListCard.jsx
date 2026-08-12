import { BookOpen, Users, ArrowRight, Crown, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getInstructorSlug } from '../../utils/helpers';

const CourseListCard = ({ course }) => {

    // --- 1. DETERMINE COURSE TYPE ---
    const isPublicFree = course.is_free_tier;
    const isSubscriberOnly = !course.is_free_tier && Number(course.price) === 0;

    return (
        <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 border border-slate-800 flex flex-col md:flex-row group h-full">

            {/* --- Left: Image Section --- */}
            <div className="relative w-full md:w-5/12 overflow-hidden bg-slate-950">
                <img
                    src={course.thumbnail_url || course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 min-h-[220px] opacity-90 group-hover:opacity-100"
                />

                {/* --- TOP TAGS: DIFFERENTIATION LOGIC --- */}
                <div className="absolute top-4 left-4 flex space-x-2">

                    {/* CASE A: PUBLIC FREE (Green) */}
                    {isPublicFree && (
                        <span className="bg-emerald-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg uppercase tracking-wide flex items-center shadow-lg border border-emerald-500/50">
                            <Gift size={12} className="mr-1.5" /> Free
                        </span>
                    )}

                    {/* CASE B: SUBSCRIBER ONLY (Violet/Gold) */}
                    {isSubscriberOnly && (
                        <span className="bg-indigo-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg uppercase tracking-wide flex items-center shadow-lg border border-indigo-500/50">
                            <Crown size={12} className="mr-1.5" /> Premium
                        </span>
                    )}

                    {/* CASE C: PAID (Standard) */}
                    {!isPublicFree && !isSubscriberOnly && (
                        <span className="bg-slate-900/90 backdrop-blur-sm text-slate-300 text-[10px] font-bold px-2.5 py-1.5 rounded-lg uppercase tracking-wide shadow-lg border border-slate-700">
                            Paid Course
                        </span>
                    )}
                </div>

                {/* --- PRICE CIRCLE BADGE --- */}
                <div className="absolute bottom-4 right-4 z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-xl border-2 border-slate-900
                        ${isSubscriberOnly ? 'bg-indigo-500 text-white' :
                            isPublicFree ? 'bg-emerald-500 text-white' :
                                'bg-slate-800 text-slate-200'
                        }`}
                    >
                        {isPublicFree ? "Free" :
                            isSubscriberOnly ? "Sub" :
                                `₦${course.price}`}
                    </div>
                </div>
            </div>

            {/* --- Right: Content Section --- */}
            <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-[100px] pointer-events-none" />

                <div className="relative z-10">
                    {/* Meta Info */}
                    <div className="flex items-center space-x-4 mb-4 text-xs text-slate-400 font-medium">
                        <div className="flex items-center space-x-1.5 bg-slate-950/50 px-2 py-1 rounded-md border border-slate-800">
                            <BookOpen size={14} className="text-emerald-500" />
                            <span>{course.lessons_count || 0} Lessons</span>
                        </div>
                        <div className="flex items-center space-x-1.5 bg-slate-950/50 px-2 py-1 rounded-md border border-slate-800">
                            <Users size={14} className="text-emerald-500" />
                            <span>{course.students_count || 0} Students</span>
                        </div>
                    </div>

                    {/* Title & Desc */}
                    <Link to={`/courses/${course.slug || course.id}`}>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 hover:text-emerald-400 transition-colors line-clamp-2 leading-tight">
                            {course.title}
                        </h3>
                    </Link>
                    <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                        {course.description || "Unlock your potential with this comprehensive course designed for growth and mastery."}
                    </p>
                </div>

                {/* Footer: Instructor & Button */}
                <div className="flex items-center justify-between border-t border-slate-800/50 pt-5 mt-auto relative z-10">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden border border-slate-700">
                            <img src={`https://ui-avatars.com/api/?name=${course.lecturer?.name || 'Instructor'}&background=10b981&color=fff`} className="w-full h-full object-cover" />
                        </div>
                        <Link
                            to={`/instructor/${getInstructorSlug(course.lecturer_name, course.lecturer_id)}`}
                            className="text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors line-clamp-1"
                        >
                            {course.lecturer?.name || 'Instructor'}
                        </Link>
                    </div>

                    <Link
                        to={`/courses/${course.id}`}
                        className={`flex items-center text-sm font-bold px-4 py-2 rounded-lg transition-all
                            ${isSubscriberOnly ? 'text-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-300' : 'text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300'}
                        `}
                    >
                        {isSubscriberOnly ? 'Subscribe' : 'Explore'} <ArrowRight size={16} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CourseListCard;