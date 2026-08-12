import { useState, useEffect } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import CourseListCard from '../../components/ui/CourseListCard';
import { ChevronRight, Loader } from 'lucide-react';
import api from '../../api/axios'; // Ensure this points to your Laravel API
import { getInstructorSlug } from '../../utils/helpers';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    // --- FETCH COURSES FROM LARAVEL ---
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                // Hitting: [BASE_URL]/api/courses
                const response = await api.get('/courses');

                // Your controller returns: { data: [...] }
                setCourses(response.data.data);
            } catch (error) {
                console.error("Failed to fetch courses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    return (
        <div className="font-sans text-slate-400 bg-slate-950 min-h-screen">
            <Navbar />

            {/* Header */}
            <div className="relative pt-32 pb-12 overflow-hidden border-b border-slate-800/50">
                <div className="absolute top-0 w-full h-full -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
                </div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Courses</span></h1>
                    <div className="flex items-center justify-center md:justify-start space-x-2 text-sm text-slate-500 font-medium tracking-wide">
                        <span className="hover:text-emerald-400 cursor-pointer transition-colors">Codemy</span>
                        <ChevronRight size={14} />
                        <span className="text-emerald-400">All Courses</span>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <section className="py-24 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Loading State */}
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader className="animate-spin text-emerald-400" size={40} />
                        </div>
                    ) : (
                        <>
                            {courses.length > 0 ? (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    {courses.map((course) => (
                                        <CourseListCard key={course.id} course={course} />
                                    ))}
                                </div>
                            ) : (
                                // Empty State
                                <div className="text-center py-20 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl shadow-xl">
                                    <h3 className="text-2xl font-bold text-white mb-2">No courses found.</h3>
                                    <p className="text-slate-400">Check back later for new content!</p>
                                </div>
                            )}
                        </>
                    )}

                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Courses;