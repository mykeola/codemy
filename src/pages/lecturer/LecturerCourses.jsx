import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, BookOpen, Loader, FileQuestion, Users } from 'lucide-react';
import api from '../../api/axios';
import { getImageUrl } from '../../utils/imageHelper';

const LecturerCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    // 1. Fetch from Database
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                // Hits the route we just created in Step 3
                const response = await api.get('/courses/mine'); 
                // Laravel response wrapper is usually { data: [...] }
                // Check if response.data is the array or response.data.data
                const data = Array.isArray(response.data) ? response.data : response.data.data;
                setCourses(data);

            } catch (error) {
                console.error("Failed to load courses", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    // 2. Delete Handler
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure? This will delete the course and all its content.")) return;

        try {
            await api.delete(`/courses/${id}`); // Make sure route matches Step 3
            setCourses(courses.filter(course => course.id !== id));
        } catch (error) {
            alert("Failed to delete course");
        }
    };

    if (loading) return (
        <div className="h-screen flex items-center justify-center">
            <Loader className="animate-spin text-violet-900" size={40} />
        </div>
    );

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">My Courses</h1>
                    <p className="text-slate-500 mt-1">Manage your curriculum, quizzes, and students.</p>
                </div>
                <Link to="/lecturer/courses/create" className="bg-violet-900 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-violet-800 transition shadow-lg shadow-violet-200 font-medium">
                    <Plus size={20} /> Create New Course
                </Link>
            </div>

            {courses.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <BookOpen size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700">No courses yet</h3>
                    <p className="text-slate-500 max-w-md mx-auto mt-2">
                        You haven't created any courses yet. Click the button above to start your first curriculum.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                            
                            {/* Thumbnail Area */}
                            <div className="h-48 bg-slate-100 relative overflow-hidden">
                                {course.thumbnail_url ? (
                                    <img 
                                        src={getImageUrl(course.thumbnail_url)} 
                                        alt={course.title} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                                    />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100">
                                        <BookOpen size={48} />
                                        <span className="text-xs font-bold mt-2 uppercase tracking-wide">No Thumbnail</span>
                                    </div>
                                )}
                                
                                <div className="absolute top-3 left-3">
                                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${course.is_published 
                                        ? 'bg-green-100 text-green-700 border-green-200' 
                                        : 'bg-yellow-100 text-yellow-700 border-yellow-200'}`}>
                                        {course.is_published ? 'Published' : 'Draft'}
                                    </span>
                                </div>
                            </div>
                            
                            {/* Card Content */}
                            <div className="p-6">
                                <h3 className="font-bold text-lg text-slate-900 mb-2 line-clamp-2 leading-tight">
                                    {course.title}
                                </h3>
                                
                                <div className="flex justify-between items-center text-sm text-slate-500 mb-4">
                                    <span>{Number(course.price) > 0 ? `₦${Number(course.price).toLocaleString()}` : 'Free'}</span>
                                    <div className="flex items-center gap-1">
                                        <Users size={14} />
                                        <span>{course.students_count || 0}</span>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-3 mt-4">
                                    <Link 
                                        to={`/lecturer/courses/${course.id}/edit`} 
                                        className="flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-xl transition"
                                    >
                                        <Edit size={16} /> Edit
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(course.id)} 
                                        className="flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-red-600 bg-red-50 border border-red-100 hover:bg-red-100 hover:border-red-200 rounded-xl transition"
                                    >
                                        <Trash2 size={16} /> Delete
                                    </button>
                                </div>
                                <Link 
                                    to={`/lecturer/quiz/create?courseId=${course.id}`} 
                                    className="block mt-3 text-center text-xs font-bold text-violet-700 hover:underline"
                                >
                                    + Add Quiz
                                </Link>

                                {/* /// Lesson is pre-selected automatically! */}
                                {/* <Link to={`/lecturer/quiz/create?courseId=${course.id}&lessonId=${lesson.id}`}>
                                Add Quiz to Lesson
                                </Link> */}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LecturerCourses;