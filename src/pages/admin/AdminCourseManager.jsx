// src/pages/Admin/CourseManager.jsx
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, BookOpen, Users, Loader, Star, Lock, User } from 'lucide-react'; 
import api from '../../api/axios';
import { getImageUrl } from '../../utils/imageHelper';

export default function AdminCourseManager() {
    const [courses, setCourses] = useState([]); 
    const [lecturers, setLecturers] = useState([]); // Store the list of lecturers
    
    // Form States
    const [title, setTitle] = useState('');
    const [selectedLecturer, setSelectedLecturer] = useState(''); // Store selected Lecturer ID
    const [isPremium, setIsPremium] = useState(false);
    const [isFeatured, setIsFeatured] = useState(false);
    
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // 1. Fetch Courses AND Lecturers on load
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch both at the same time for better performance
                const [courseRes, lecturerRes] = await Promise.all([
                    api.get('/courses'),
                    api.get('/courses/lecturers-list') 
                ]);

                // Handle Courses Data Structure
                const cData = Array.isArray(courseRes.data) ? courseRes.data : courseRes.data.data || [];
                setCourses(cData);

                // Handle Lecturers Data
                setLecturers(lecturerRes.data);
                
                // UX: Auto-select the first lecturer if available
                if (lecturerRes.data.length > 0) {
                    setSelectedLecturer(lecturerRes.data[0].id);
                }

            } catch (error) {
                console.error("Error loading data:", error);
                setError("Failed to load data.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleAddCourse = async (e) => {
        e.preventDefault();
        // Validation: Title AND Lecturer are required
        if(!title || !selectedLecturer) {
            alert("Please enter a title and select a lecturer.");
            return;
        }
        
        setSubmitting(true);
        setError(null);

        try {
            const payload = {
                title,
                lecturer_id: selectedLecturer, // ✅ Send the selected ID to backend
                is_premium: isPremium,
                is_featured: isFeatured
            };

            const response = await api.post('/courses', payload);
            const newCourse = response.data.course || response.data;
            setCourses([newCourse, ...courses]); 
            
            // Reset Form
            setTitle('');
            setIsPremium(false);
            setIsFeatured(false);
        } catch (error) {
            console.error("Error adding course:", error);
            setError("Failed to add course. Ensure a lecturer is selected.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if(!window.confirm("Are you sure you want to delete this course?")) return;
        
        const reason = window.prompt("Optional: Provide a reason for deletion (e.g., Copyright violation):");
        if (reason === null) return; 

        const previousCourses = [...courses];
        setCourses(courses.filter(course => course.id !== id));

        try {
            await api.delete(`/courses/${id}`, { data: { reason } });
        } catch (error) {
            console.error("Error deleting course:", error);
            alert("Failed to delete item");
            setCourses(previousCourses); 
        }
    };

    if (loading) return (
        <div className="h-96 flex items-center justify-center">
            <Loader className="animate-spin text-primary" size={32} />
        </div>
    );

    return (
        <div className="w-full max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Manage Courses</h1>
                    <p className="text-slate-500 text-sm mt-1">Overview of all courses on the platform.</p>
                </div>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-bold">
                    {courses.length} Total
                </span>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm border border-red-100">
                    {error}
                </div>
            )}

            {/* --- ADD COURSE FORM --- */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
                <form onSubmit={handleAddCourse} className="flex flex-col gap-4">
                    
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Title Input */}
                        <div className="flex-[2]">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Course Title</label>
                            <input 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Advanced React Patterns"
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-700 bg-slate-50"
                            />
                        </div>

                        {/* Lecturer Select Dropdown */}
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Assign To</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <select 
                                    value={selectedLecturer}
                                    onChange={(e) => setSelectedLecturer(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-700 bg-slate-50 appearance-none"
                                >
                                    <option value="" disabled>Select Lecturer</option>
                                    {lecturers.map(lec => (
                                        <option key={lec.id} value={lec.id}>{lec.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={submitting}
                            className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-violet-800 disabled:opacity-50 flex items-center justify-center gap-2 font-medium shadow-lg shadow-violet-200 mt-auto"
                        >
                            {submitting ? 'Adding...' : <><Plus size={20} /> Create</>}
                        </button>
                    </div>

                    {/* Toggles */}
                    <div className="flex gap-6 px-1 pt-2">
                        <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-600 select-none">
                            <input type="checkbox" checked={isPremium} onChange={(e) => setIsPremium(e.target.checked)} className="w-4 h-4 rounded text-primary" />
                            <span className="flex items-center gap-1"><Lock size={14} className="text-amber-500" /> Premium</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-600 select-none">
                            <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="w-4 h-4 rounded text-primary" />
                            <span className="flex items-center gap-1"><Star size={14} className="text-blue-500" /> Featured</span>
                        </label>
                    </div>
                </form>
            </div>

            {/* --- COURSES LIST --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.length > 0 ? (
                    courses.map(course => (
                        <div key={course.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
                            
                            {/* Thumbnail */}
                            <div className="h-48 bg-slate-100 relative overflow-hidden">
                                {course.thumbnail_url ? (
                                    <img src={getImageUrl(course.thumbnail_url)} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/>
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 bg-slate-50"><BookOpen size={40} /></div>
                                )}
                                
                                <div className="absolute top-3 left-3 flex flex-col gap-2">
                                    {course.is_premium && (<span className="px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold border backdrop-blur-sm bg-amber-100/90 text-amber-700 border-amber-200 flex items-center w-fit"><Lock size={10} className="mr-1" /> Premium</span>)}
                                    {course.is_featured && (<span className="px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold border backdrop-blur-sm bg-blue-100/90 text-blue-700 border-blue-200 flex items-center w-fit"><Star size={10} className="mr-1" /> Featured</span>)}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5 flex flex-col flex-1">
                                <div className="flex justify-between items-start gap-2 mb-2">
                                    <h3 className="font-bold text-slate-800 text-lg leading-tight line-clamp-2">{course.title}</h3>
                                    <button onClick={() => handleDelete(course.id)} className="text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg p-1.5 transition-colors -mr-2" title="Delete Course"><Trash2 size={18} /></button>
                                </div>
                                <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">{course.description || "No description provided."}</p>
                                <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-sm font-medium text-slate-500">
                                    <span className="text-slate-900">{Number(course.price) > 0 ? `₦${Number(course.price).toLocaleString()}` : 'Free'}</span>
                                    <div className="flex items-center gap-1.5"><Users size={14} className="text-slate-400" /><span>{course.students_count || 0}</span></div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                         <BookOpen size={32} className="mx-auto text-slate-300 mb-4" />
                        <h3 className="text-lg font-bold text-slate-700">No courses yet</h3>
                        <p className="text-slate-400">Add a new course above to get started.</p>
                    </div>
                )}
            </div>
        </div>
    );
}