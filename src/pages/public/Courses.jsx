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
                // Hitting: http://localhost:8000/api/courses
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
        <div className="font-sans text-slate-600 bg-white">
            <Navbar />

            {/* Header */}
            <div className="bg-slate-50 pt-32 pb-12 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-3xl font-bold text-dark mb-2">Courses</h1>
                    <div className="flex items-center space-x-2 text-sm text-slate-500">
                        <span>Edupath</span>
                        <ChevronRight size={14} />
                        <span className="text-primary font-medium">All Courses</span>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <section className="py-20 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-4">
                    
                    {/* Loading State */}
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader className="animate-spin text-primary" size={40} />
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
                                <div className="text-center py-20 bg-slate-50 rounded-xl">
                                    <h3 className="text-xl font-bold text-dark">No courses found.</h3>
                                    <p className="text-slate-500 mt-2">Check back later for new content!</p>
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