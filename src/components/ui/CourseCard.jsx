import { Star, BookOpen, Clock, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CourseCard = ({ course, index }) => {
    // Check if we have progress data (means it's a "My Course")
    const hasProgress = course.progress_percent !== undefined;
    const isCompleted = course.progress_percent === 100;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col h-full"
        >
            {/* --- THUMBNAIL SECTION --- */}
            <div className="relative h-48 overflow-hidden">
                <img 
                    src={course.thumbnail_url || course.image || "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Show Price ONLY if NOT enrolled */}
                {!hasProgress && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-emerald-600 font-bold text-sm">
                        ₦{course.price}
                    </div>
                )}

                {/* Show "Completed" Badge if 100% */}
                {isCompleted && (
                    <div className="absolute top-4 right-4 bg-emerald-500 text-white px-2 py-1 rounded font-bold text-xs shadow-sm">
                        COMPLETED
                    </div>
                )}
            </div>
            
            {/* --- CONTENT SECTION --- */}
            <div className="p-6 flex-1 flex flex-col">
                
                {/* Rating (Hide on Dashboard to reduce clutter, or keep if you like) */}
                {!hasProgress && (
                    <div className="flex items-center space-x-1 mb-2">
                        <Star className="w-4 h-4 text-amber-400 fill-current" />
                        <span className="text-sm text-slate-500">4.8 (120 Reviews)</span>
                    </div>
                )}
                
                {/* Title */}
                <h3 className="text-lg font-bold text-slate-800 mb-3 line-clamp-2 hover:text-emerald-600 transition-colors">
                    {/* Link to Classroom if enrolled, otherwise Sales Page */}
                    <Link to={hasProgress ? `/classroom/${course.slug || course.id}` : `/courses/${course.id}`}>
                        {course.title}
                    </Link>
                </h3>
                
                <div className="mt-auto">
                    {/* --- SCENARIO A: STUDENT DASHBOARD (Show Progress) --- */}
                    {hasProgress ? (
                        <div className="pt-4 border-t border-slate-100">
                            <div className="flex justify-between text-xs mb-2 text-slate-600 font-medium">
                                <span>{course.progress_percent}% Complete</span>
                                <span>{course.completed_lessons_count || 0}/{course.lessons_count || 0} Lessons</span>
                            </div>
                            
                            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                                <div 
                                    className={`h-full rounded-full transition-all duration-1000 ease-out ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                                    style={{ width: `${course.progress_percent}%` }}
                                ></div>
                            </div>

                            <Link 
                                to={`/classroom/${course.slug || course.id}`} 
                                className={`mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-colors ${
                                    isCompleted 
                                    ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' 
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                }`}
                            >
                                <PlayCircle className="w-4 h-4" />
                                {isCompleted ? 'Review Course' : 'Continue Learning'}
                            </Link>
                        </div>
                    ) : (
                        /* --- SCENARIO B: PUBLIC STORE (Show Metadata) --- */
                        <div className="flex items-center justify-between text-slate-500 text-sm border-t border-slate-100 pt-4">
                            <div className="flex items-center space-x-1">
                                <BookOpen className="w-4 h-4" />
                                <span>{course.lessons_count || 12} Lessons</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{course.duration || '5h 30m'}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default CourseCard;