// src/pages/Admin/CourseManager.jsx
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, BookOpen, Users, Loader, Star, Lock, User, Pencil, X } from 'lucide-react'; 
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

    // Edit Modal States
    const [editingCourse, setEditingCourse] = useState(null);
    const [editFormData, setEditFormData] = useState({ title: '', is_premium: false, is_featured: false, is_free_tier: false });
    const [updating, setUpdating] = useState(false);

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
            alert("Please enter a title and select a mentor.");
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
            setError("Failed to add course. Ensure a mentor is selected.");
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

    const openEditModal = (course) => {
        setEditingCourse(course);
        setEditFormData({
            title: course.title || '',
            is_premium: Boolean(course.is_premium),
            is_featured: Boolean(course.is_featured),
            is_free_tier: Boolean(course.is_free_tier)
        });
    };

    const handleUpdateCourse = async (e) => {
        e.preventDefault();
        setUpdating(true);
        try {
            const response = await api.put(`/courses/${editingCourse.id}`, {
                title: editFormData.title,
                is_premium: editFormData.is_premium,
                is_featured: editFormData.is_featured,
                is_free_tier: editFormData.is_free_tier
            });
            const updatedCourse = response.data.course || response.data;
            setCourses(courses.map(c => c.id === editingCourse.id ? { ...c, ...updatedCourse } : c));
            setEditingCourse(null);
        } catch (error) {
            console.error("Error updating course:", error);
            alert("Failed to update course.");
        } finally {
            setUpdating(false);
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
                                    <option value="" disabled>Select Mentor</option>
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
                                    <div className="flex gap-1 -mr-2">
                                        <button onClick={() => openEditModal(course)} className="text-slate-300 hover:text-blue-500 hover:bg-blue-50 rounded-lg p-1.5 transition-colors" title="Edit Course"><Pencil size={18} /></button>
                                        <button onClick={() => handleDelete(course.id)} className="text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg p-1.5 transition-colors" title="Delete Course"><Trash2 size={18} /></button>
                                    </div>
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

            {/* --- EDIT MODAL --- */}
            {editingCourse && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-fade-in">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h3 className="font-bold text-lg text-slate-900">Quick Edit Course</h3>
                            <button onClick={() => setEditingCourse(null)} className="text-slate-400 hover:text-slate-700 transition bg-white rounded-full p-1 border shadow-sm">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleUpdateCourse} className="p-6 space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">Course Title</label>
                                <input 
                                    type="text" 
                                    value={editFormData.title}
                                    onChange={(e) => setEditFormData({...editFormData, title: e.target.value})}
                                    required
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-700 bg-slate-50"
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="block text-xs font-bold text-slate-500 uppercase">Status Badges</label>

                                <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-xl w-full hover:bg-slate-50 transition">
                                    <input 
                                        type="checkbox" 
                                        checked={editFormData.is_free_tier} 
                                        onChange={(e) => {
                                            const isFree = e.target.checked;
                                            setEditFormData({
                                                ...editFormData, 
                                                is_free_tier: isFree,
                                                is_premium: isFree ? false : editFormData.is_premium 
                                            });
                                        }} 
                                        className="w-5 h-5 rounded text-primary" 
                                    />
                                    <div>
                                        <span className="block text-slate-800 font-bold flex items-center gap-1.5"><BookOpen size={14} className="text-green-500" /> Free Course</span>
                                        <span className="text-xs text-slate-500">Accessible for free (Cannot also be premium)</span>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-xl w-full hover:bg-slate-50 transition">
                                    <input 
                                        type="checkbox" 
                                        checked={editFormData.is_premium} 
                                        onChange={(e) => {
                                            const isPremium = e.target.checked;
                                            setEditFormData({
                                                ...editFormData, 
                                                is_premium: isPremium,
                                                is_free_tier: isPremium ? false : editFormData.is_free_tier
                                            });
                                        }} 
                                        className="w-5 h-5 rounded text-primary" 
                                    />
                                    <div>
                                        <span className="block text-slate-800 font-bold flex items-center gap-1.5"><Lock size={14} className="text-amber-500" /> Premium</span>
                                        <span className="text-xs text-slate-500">Subscription pool course (Cannot also be free)</span>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-xl w-full hover:bg-slate-50 transition">
                                    <input 
                                        type="checkbox" 
                                        checked={editFormData.is_featured} 
                                        onChange={(e) => setEditFormData({...editFormData, is_featured: e.target.checked})} 
                                        className="w-5 h-5 rounded text-primary" 
                                    />
                                    <div>
                                        <span className="block text-slate-800 font-bold flex items-center gap-1.5"><Star size={14} className="text-blue-500" /> Featured</span>
                                        <span className="text-xs text-slate-500">Shows on the platform homepage</span>
                                    </div>
                                </label>
                            </div>

                            <div className="pt-2 flex justify-end gap-3">
                                <button type="button" onClick={() => setEditingCourse(null)} className="px-5 py-2.5 font-bold text-slate-500 hover:text-slate-800 transition">Cancel</button>
                                <button type="submit" disabled={updating} className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-violet-800 transition shadow-lg shadow-violet-200">
                                    {updating ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}