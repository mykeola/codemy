import { BookOpen, Users, ArrowRight, Crown, Gift } from 'lucide-react'; // Added Icons
import { Link } from 'react-router-dom';
import { getInstructorSlug } from '../../utils/helpers';

const CourseListCard = ({ course }) => {
    
    // --- 1. DETERMINE COURSE TYPE ---
    const isPublicFree = course.is_free_tier;
    const isSubscriberOnly = !course.is_free_tier && Number(course.price) === 0;
    
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 flex flex-col md:flex-row group h-full">
            
            {/* --- Left: Image Section --- */}
            <div className="relative w-full md:w-5/12 overflow-hidden">
                <img 
                    src={course.thumbnail_url || course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 min-h-[220px]"
                />
                
                {/* --- TOP TAGS: DIFFERENTIATION LOGIC --- */}
                <div className="absolute top-4 left-4 flex space-x-2">
                    
                    {/* CASE A: PUBLIC FREE (Green) */}
                    {isPublicFree && (
                        <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide flex items-center shadow-sm">
                            <Gift size={10} className="mr-1" /> Free
                        </span>
                    )}

                    {/* CASE B: SUBSCRIBER ONLY (Violet/Gold) */}
                    {isSubscriberOnly && (
                        <span className="bg-violet-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide flex items-center shadow-sm">
                            <Crown size={10} className="mr-1" /> Premium Only
                        </span>
                    )}

                    {/* CASE C: PAID (Standard) */}
                    {!isPublicFree && !isSubscriberOnly && (
                        <span className="bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide shadow-sm">
                            Paid Course
                        </span>
                    )}
                </div>

                {/* --- PRICE CIRCLE BADGE --- */}
                <div className="absolute bottom-4 right-4 z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-lg border-2 border-white
                        ${isSubscriberOnly ? 'bg-violet-600 text-white' : 
                          isPublicFree ? 'bg-emerald-500 text-white' : 
                          'bg-white text-slate-800'
                        }`}
                    >
                        {isPublicFree ? "Free" : 
                         isSubscriberOnly ? "Sub" : 
                         `₦${course.price}`}
                    </div>
                </div>
            </div>

            {/* --- Right: Content Section --- */}
            <div className="w-full md:w-7/12 p-6 flex flex-col justify-between">
                <div>
                    {/* Meta Info */}
                    <div className="flex items-center space-x-4 mb-3 text-xs text-slate-500 font-medium">
                        <div className="flex items-center space-x-1">
                            <BookOpen size={14} />
                            <span>{course.lessons_count || 0} Lessons</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Users size={14} />
                            <span>{course.students_count || 0 } Students</span>
                        </div>
                    </div>

                    {/* Title & Desc */}
                    <Link to={`/courses/${course.slug || course.id}`}>
                        <h3 className="text-xl font-bold text-dark mb-2 hover:text-primary transition-colors line-clamp-2">
                            {course.title}
                        </h3>
                    </Link>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                        {course.description || "Unlock your potential with this comprehensive course designed for growth."}
                    </p>
                </div>

                {/* Footer: Instructor & Button */}
                <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-auto">
                    <div className="flex items-center space-x-2">
                        
                        <Link 
                            to={`/instructor/${getInstructorSlug(course.lecturer_name, course.lecturer_id)}`} 
                            className="text-sm font-semibold text-slate-700 hover:text-primary cursor-pointer line-clamp-1"
                        >
                            {course.lecturer?.name || 'Instructor'}
                        </Link>
                       
                    </div>

                    <Link 
                        to={`/courses/${course.id}`} 
                        className={`flex items-center text-sm font-bold px-3 py-1.5 rounded transition-colors
                            ${isSubscriberOnly ? 'text-violet-600 hover:bg-violet-50' : 'text-primary hover:bg-slate-50'}
                        `}
                    >
                        {isSubscriberOnly ? 'Subscribe' : 'Explore'} <ArrowRight size={14} className="ml-1" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CourseListCard;