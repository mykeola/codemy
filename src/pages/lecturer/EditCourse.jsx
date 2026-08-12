import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// Added 'Pencil' to imports
import { Save, Plus, Trash2, Video, FileText, Upload, Layout, ArrowLeft, Eye, Lock, Link as LinkIcon, Pencil, FileQuestion } from 'lucide-react';
import api from '../../api/axios'; // Ensure this path is correct for your project structure
import { API_BASE_URL } from '../../utils/imageHelper';

const EditCourse = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [lessonUploadProgress, setLessonUploadProgress] = useState(0);
    const [courseUpdateProgress, setCourseUpdateProgress] = useState(0);
    const [settingsError, setSettingsError] = useState(null);
    const [lessonError, setLessonError] = useState(null);
    const [activeTab, setActiveTab] = useState('curriculum'); // 'curriculum' or 'settings'
    const [videoSource, setVideoSource] = useState('url'); // 'url' (default) or 'upload'

    // Course Data
    const [course, setCourse] = useState(null);
    
    // New Lesson Form State
    const [showLessonForm, setShowLessonForm] = useState(false);
    const [lessonData, setLessonData] = useState({
        title: '',
        content: '',
        duration_minutes: '',
        is_preview: false,
        video: null,
        video_url: '',
        materials: []
    });

    // 1. Fetch Course Data
    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/courses/${id}`);
                setCourse(response.data.data); 
            } catch (error) {
                console.error("Failed to load course", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [id]);

    // 2. Handle Lesson Upload
    const handleAddLesson = async (e) => {
        e.preventDefault();
        setSaving(true);
        setLessonError(null);

        try {
            const formData = new FormData();
            formData.append('title', lessonData.title);
            formData.append('content', lessonData.content);
            formData.append('duration_minutes', lessonData.duration_minutes);
            formData.append('is_preview', lessonData.is_preview ? '1' : '0');
            
            if (videoSource === 'upload' && lessonData.video) {
                formData.append('video', lessonData.video);
            } else if (videoSource === 'url' && lessonData.video_url) {
                formData.append('video_url', lessonData.video_url);
            }

            // 🚀 NEW: Append Study Materials
        if (lessonData.materials && lessonData.materials.length > 0) {
            Array.from(lessonData.materials).forEach((file) => {
                formData.append('materials[]', file); // Use array syntax []
            });
        }

            const response = await api.post(`/courses/${id}/lessons`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setLessonUploadProgress(percentCompleted);
                }
            });

            // Update UI
            setCourse(prev => ({
                ...prev,
                lessons: [...(prev.lessons || []), response.data.lesson]
            }));
            
            // Reset Form
            setLessonData({ 
                title: '', 
                content: '', 
                duration_minutes: '', 
                is_preview: false, 
                video: null, 
                video_url: "",
                materials: []
            });
            setShowLessonForm(false);
            // alert("Lesson added successfully!");

        } catch (error) {
            console.error(error);
            setLessonError(error.response?.data?.message || "Failed to upload lesson. Please try again.");
        } finally {
            setSaving(false);
            setLessonUploadProgress(0);
        }
    };

    const handleUpdateSettings = async (e) => {
        e.preventDefault();
        setSaving(true);
        setSettingsError(null);

        try {
            const formData = new FormData();
            formData.append('_method', 'PUT'); 

            formData.append('title', course.title);
            formData.append('description', course.description || '');
            formData.append('price', course.price || '');
            formData.append('is_free_tier', course.is_free_tier ? '1' : '0');
            formData.append('is_premium', course.is_premium ? '1' : '0');
            formData.append('is_published', course.is_published ? '1' : '0');

            if (course.newThumbnail instanceof File) {
                formData.append('thumbnail', course.newThumbnail);
            }

            const response = await api.post(`/courses/${course.id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setCourseUpdateProgress(percentCompleted);
                }
            });

            setCourse(prev => ({
                ...prev,                
                ...response.data.course, 
                lessons: prev.lessons    
            }));

            // alert("Course settings saved successfully!");

        } catch (error) {
            console.error(error);
            setSettingsError(error.response?.data?.message || "Failed to update settings. Please try again.");
        } finally {
            setSaving(false);
            setCourseUpdateProgress(0);
        }
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            if (!validTypes.includes(file.type)) {
                setSettingsError("Image format not supported. Please upload a PNG or JPG.");
                e.target.value = '';
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                setSettingsError("Thumbnail is larger than 2MB. Please upload a smaller image.");
                e.target.value = '';
                return;
            }
            setSettingsError(null);
            setCourse(prev => ({ 
                ...prev, 
                newThumbnail: file, 
                thumbnail_preview: URL.createObjectURL(file) 
            }));
        }
    };

    const handleNewLessonVideoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const validTypes = ['video/mp4', 'video/quicktime', 'video/x-matroska', 'video/webm'];
            if (!validTypes.includes(file.type)) {
                setLessonError("Video format not supported. Upload MP4, MOV, MKV, or WEBM.");
                e.target.value = '';
                return;
            }
            if (file.size > 100 * 1024 * 1024) {
                setLessonError("Video file is greater than 100MB. Please upload a smaller video.");
                e.target.value = '';
                return;
            }
            setLessonError(null);
            setLessonData({...lessonData, video: file});
        }
    };

    const handleNewLessonMaterialsChange = (e) => {
        const files = Array.from(e.target.files);
        let hasError = false;
        for (let file of files) {
            if (file.size > 10 * 1024 * 1024) {
                setLessonError("One or more material files are larger than 10MB limit.");
                hasError = true;
                break;
            }
        }
        if (hasError) {
            e.target.value = '';
            return;
        }
        setLessonError(null);
        setLessonData({...lessonData, materials: e.target.files});
    };

    const handlePublishToggle = async () => {
        if (!window.confirm(course.is_published 
            ? "Unpublish this course? Students won't see it anymore." 
            : "Ready to publish? This will make the course visible to students."
        )) return;

        try {
            await api.put(`/courses/${id}`, {
                is_published: !course.is_published
            });
            setCourse(prev => ({ ...prev, is_published: !prev.is_published }));
        } catch (error) {
            alert("Failed to update status.");
        }
    };

    const handleDeleteLesson = async (lessonId) => {
        if (!window.confirm("Delete this lesson?")) return;
        try {
            await api.delete(`/courses/${id}/lessons/${lessonId}`);
            setCourse(prev => ({
                ...prev,
                lessons: prev.lessons.filter(l => l.id !== lessonId)
            }));
        } catch (error) {
            alert("Failed to delete lesson.");
        }
    };

    if (loading) return <div className="p-10 text-center">Loading Course...</div>;
    if (!course) return <div className="p-10 text-center">Course not found.</div>;

    return (
        <div className="p-8 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/lecturer/courses')} className="p-2 hover:bg-slate-200 rounded-full">
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{course.title}</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${course.is_published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {course.is_published ? 'Published' : 'Draft'}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={handlePublishToggle}
                        className={`px-4 py-2 rounded-lg font-bold transition flex items-center gap-2 ${course.is_published ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' : 'bg-green-600 text-white hover:bg-green-700'}`}
                    >
                        {course.is_published ? 'Unpublish Course' : 'Publish Course'}
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-200 mb-6">
                <button 
                    onClick={() => setActiveTab('curriculum')}
                    className={`px-6 py-3 font-bold text-sm border-b-2 transition ${activeTab === 'curriculum' ? 'border-violet-900 text-violet-900' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    Curriculum & Lessons
                </button>
                <button 
                    onClick={() => setActiveTab('settings')}
                    className={`px-6 py-3 font-bold text-sm border-b-2 transition ${activeTab === 'settings' ? 'border-violet-900 text-violet-900' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    Course Settings
                </button>
            </div>

            {/* --- TAB: CURRICULUM --- */}
            {activeTab === 'curriculum' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left: Lesson List */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-slate-800">Course Content</h2>
                            <button 
                                onClick={() => setShowLessonForm(!showLessonForm)}
                                className="text-violet-700 font-bold text-sm flex items-center gap-1 hover:bg-violet-50 px-3 py-1.5 rounded-lg transition"
                            >
                                <Plus size={16} /> Add Lesson
                            </button>
                        </div>

                        {/* Add Lesson Form */}
                        {showLessonForm && (
                            <div className="bg-white p-6 rounded-xl border border-violet-100 shadow-sm mb-6 animate-fade-in">
                                <h3 className="font-bold text-slate-800 mb-4">New Lesson Details</h3>
                                <form onSubmit={handleAddLesson} className="space-y-4">
                                    {lessonError && (
                                        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between text-sm">
                                            <span>{lessonError}</span>
                                            <button type="button" onClick={() => setLessonError(null)} className="text-red-500 hover:text-red-700">×</button>
                                        </div>
                                    )}
                                    <input 
                                        type="text" 
                                        placeholder="Lesson Title" 
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 outline-none"
                                        required
                                        value={lessonData.title}
                                        onChange={e => setLessonData({...lessonData, title: e.target.value})}
                                    />
                                    
                                    {/* VIDEO SOURCE TOGGLE */}
                                    <div className="flex gap-4 mb-2">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="source" 
                                                checked={videoSource === 'url'} 
                                                onChange={() => setVideoSource('url')}
                                                className="text-violet-900 focus:ring-violet-500"
                                            />
                                            <span className="text-sm font-bold text-slate-700">External URL (YouTube)</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="source" 
                                                checked={videoSource === 'upload'} 
                                                onChange={() => setVideoSource('upload')}
                                                className="text-violet-900 focus:ring-violet-500"
                                            />
                                            <span className="text-sm font-bold text-slate-700">Upload Video File</span>
                                        </label>
                                    </div>

                                    {/* CONDITIONAL INPUTS */}
                                    {videoSource === 'url' ? (
                                        <div className="relative">
                                            <LinkIcon className="absolute left-3 top-3 text-slate-400" size={20} />
                                            <input 
                                                type="url" 
                                                placeholder="Paste YouTube or Vimeo link here..." 
                                                className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 outline-none"
                                                value={lessonData.video_url || ''}
                                                onChange={e => setLessonData({...lessonData, video_url: e.target.value})}
                                            />
                                        </div>
                                    ) : (
                                        <div className="border-2 border-dashed border-slate-200 p-4 rounded-lg text-center hover:bg-slate-50 cursor-pointer relative transition">
                                            <input 
                                                type="file" 
                                                accept="video/*"
                                                onChange={handleNewLessonVideoChange}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            />
                                            <div className="flex flex-col items-center">
                                                <Video className="text-slate-400 mb-1" />
                                                <span className="text-sm text-slate-600 font-medium">
                                                    {lessonData.video ? lessonData.video.name : "Click to Upload Video"}
                                                </span>
                                                <span className="text-xs text-slate-400 mt-1">MP4, MOV (Max 100MB)</span>
                                            </div>
                                        </div>
                                    )}

                                    <textarea 
                                        placeholder="Lesson Content / Notes (Optional)" 
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 outline-none"
                                        rows="3"
                                        value={lessonData.content}
                                        onChange={e => setLessonData({...lessonData, content: e.target.value})}
                                    />

                                    <div className="space-y-1 mb-4">
    <label className="block text-sm font-bold text-slate-700">Study Materials (PDF, Audio, Docs)</label>
    <div className="border-2 border-dashed border-slate-200 p-3 rounded-lg hover:bg-slate-50 transition cursor-pointer relative">
        <input 
            type="file" 
            multiple // 🚀 Allow multiple files
            onChange={handleNewLessonMaterialsChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex items-center gap-3">
            <Upload size={18} className="text-slate-400" />
            <span className="text-sm text-slate-600 font-medium">
                {lessonData.materials?.length > 0 
                    ? `${lessonData.materials.length} file(s) selected` 
                    : "Attach audio or documents"}
            </span>
        </div>
    </div>
    <p className="text-[10px] text-slate-400 italic">Optional: Upload supporting files for this specific lesson.</p>
</div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <input 
                                            type="number" 
                                            placeholder="Duration (mins)" 
                                            className="w-full p-3 border rounded-lg"
                                            value={lessonData.duration_minutes}
                                            onChange={e => setLessonData({...lessonData, duration_minutes: e.target.value})}
                                        />
                                        <div className="flex items-center gap-2 border rounded-lg px-3 bg-slate-50">
                                            <input 
                                                type="checkbox" 
                                                id="preview"
                                                checked={lessonData.is_preview}
                                                onChange={e => setLessonData({...lessonData, is_preview: e.target.checked})}
                                                className="w-5 h-5 text-violet-600 rounded focus:ring-violet-500"
                                            />
                                            <label htmlFor="preview" className="text-sm font-medium text-slate-700 cursor-pointer">Free Preview?</label>
                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-2 pt-2">
                                        <button type="button" onClick={() => setShowLessonForm(false)} className="px-4 py-2 text-slate-500 hover:text-slate-700 font-medium">Cancel</button>
                                        <button type="submit" disabled={saving} className="bg-violet-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-violet-800 transition shadow-lg shadow-violet-200">
                                            {saving ? 'Saving...' : 'Save Lesson'}
                                        </button>
                                    </div>

                                    {lessonUploadProgress > 0 && (
                                        <div className="mt-4 border-t pt-4">
                                            <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                                                <span>Uploading Lesson Resources...</span>
                                                <span>{lessonUploadProgress}%</span>
                                            </div>
                                            <div className="w-full bg-slate-100 rounded-full h-2">
                                                <div className="bg-violet-600 h-2 rounded-full transition-all duration-300" style={{ width: `${lessonUploadProgress}%` }}></div>
                                            </div>
                                        </div>
                                    )}
                                </form>
                            </div>
                        )}

                        {/* List Existing Lessons */}
                        {(course.lessons && course.lessons.length > 0) ? (
                            <div className="space-y-3">
                                {course.lessons.map((lesson, index) => (
                                    <div key={lesson.id} className="bg-white p-4 rounded-xl border border-slate-100 flex justify-between items-center group hover:shadow-md transition">
                                        <div className="flex items-center gap-4">
                                            <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold text-sm">
                                                {index + 1}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800">{lesson.title}</h4>
                                                <div className="flex items-center gap-3 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1"><Video size={12}/> {lesson.duration_minutes}m</span>
                                                    {lesson.is_preview && <span className="text-green-600 flex items-center gap-1"><Eye size={12}/> Free Preview</span>}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-1">
                                            {/* 1. ADD QUIZ BUTTON */}
                                            <button 
                                                onClick={() => navigate(`/lecturer/quiz/create?courseId=${course.id}&lessonId=${lesson.id}`)}
                                                className="text-slate-400 hover:text-violet-700 transition p-2 flex items-center gap-1"
                                                title="Create Quiz for this Lesson"
                                            >
                                                <FileQuestion size={18} />
                                                <span className="text-xs font-bold hidden sm:inline">Quiz</span>
                                            </button>
    
                                            <div className="w-px h-6 bg-slate-200 mx-1 self-center"></div> {/* Divider */}

                                            {/* 2. EDIT LESSON */}
                                            <button 
                                                onClick={() => navigate(`/lecturer/courses/${id}/lessons/${lesson.id}/edit`)}
                                                className="text-slate-300 hover:text-blue-600 transition p-2"
                                                title="Edit Lesson"
                                            >
                                                <Pencil size={18} />
                                            </button>
    
                                            {/* 3. DELETE LESSON */}
                                            <button 
                                                onClick={() => handleDeleteLesson(lesson.id)} 
                                                className="text-slate-300 hover:text-red-500 transition p-2"
                                                title="Delete Lesson"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500">
                                No lessons added yet.
                            </div>
                        )}
                    </div>

                    {/* Right: Summary */}
                    <div className="bg-white p-6 rounded-xl border border-slate-100 h-fit">
                        <h3 className="font-bold text-slate-800 mb-4">Publishing Checklist</h3>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li className="flex items-center gap-2">
                                {course.lessons?.length > 0 ? <span className="text-green-500">✔</span> : <span className="text-slate-300">○</span>}
                                Add at least 1 lesson
                            </li>
                            <li className="flex items-center gap-2">
                                {course.price ? <span className="text-green-500">✔</span> : <span className="text-slate-300">○</span>}
                                Set a price (or make it free)
                            </li>
                            <li className="flex items-center gap-2">
                                {course.thumbnail_url ? <span className="text-green-500">✔</span> : <span className="text-slate-300">○</span>}
                                Upload course thumbnail
                            </li>
                        </ul>
                    </div>
                </div>
            )}

            {/* --- TAB: SETTINGS --- */}
            {activeTab === 'settings' && (
                <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                    <form onSubmit={handleUpdateSettings} className="p-8 space-y-8">
                        {settingsError && (
                            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between">
                                <span>{settingsError}</span>
                                <button type="button" onClick={() => setSettingsError(null)} className="text-red-500 hover:text-red-700">×</button>
                            </div>
                        )}
                        
                        {/* Basic Info Section */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Basic Information</h3>
                            
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Course Title</label>
                                <input 
                                    type="text" 
                                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none font-medium"
                                    value={course.title}
                                    onChange={e => setCourse({...course, title: e.target.value})}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                                <textarea 
                                    rows="5"
                                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none"
                                    value={course.description || ''}
                                    onChange={e => setCourse({...course, description: e.target.value})}
                                />
                            </div>
                        </div>

                        {/* Pricing Section */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Pricing & Access</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className={course.is_free_tier ? 'opacity-50 pointer-events-none transition' : 'transition'}>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Price (NGN)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-3 text-slate-400 font-bold">₦</span>
                                        <input 
                                            type="number" 
                                            className="w-full pl-8 p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none"
                                            value={course.price || ''}
                                            onChange={e => setCourse({...course, price: e.target.value})}
                                            disabled={course.is_free_tier}
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center h-full pt-6">
                                    <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-xl w-full hover:bg-slate-50 transition">
                                        <input 
                                            type="checkbox" 
                                            className="w-5 h-5 text-violet-600 rounded focus:ring-violet-500"
                                            checked={course.is_free_tier}
                                            onChange={e => setCourse({...course, is_free_tier: e.target.checked})}
                                        />
                                        <div>
                                            <span className="block text-slate-800 font-bold">Make this course free</span>
                                            <span className="text-xs text-slate-500">Accessible to all registered students</span>
                                        </div>
                                    </label>
                                </div>

                                <div className="flex items-center h-full pt-6">
                                    <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-xl w-full hover:bg-slate-50 transition">
                                        <input 
                                            type="checkbox" 
                                            className="w-5 h-5 text-violet-600 rounded focus:ring-violet-500"
                                            checked={course.is_premium}
                                            onChange={e => setCourse({...course, is_premium: e.target.checked})}
                                        />
                                        <div>
                                            <span className="block text-slate-800 font-bold">Subscription Pool</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Media Section */}
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Course Media</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Current Thumbnail</label>
                                    <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                                        <img 
                                            src={
                                                course.thumbnail_preview || 
                                                (course.thumbnail_url?.startsWith('http') 
                                                    ? course.thumbnail_url 
                                                    : `${API_BASE_URL}/storage/${course.thumbnail_url}`) ||
                                                "https://placehold.co/600x400?text=No+Image"
                                            } 
                                            alt="Thumbnail" 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                                
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Upload New Image</label>
                                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition cursor-pointer relative h-full flex flex-col items-center justify-center">
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={handleThumbnailChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                        <Upload className="text-slate-400 mb-2" size={24} />
                                        <p className="text-slate-600 font-medium">Click to upload new thumbnail</p>
                                        <p className="text-xs text-slate-400">Recommended size: 1280x720 pixels</p>
                                    </div>

                                    {courseUpdateProgress > 0 && (
                                        <div className="mt-3">
                                            <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                                                <span>Uploading Settings & Image...</span>
                                                <span>{courseUpdateProgress}%</span>
                                            </div>
                                            <div className="w-full bg-slate-100 rounded-full h-2">
                                                <div className="bg-violet-600 h-2 rounded-full transition-all duration-300" style={{ width: `${courseUpdateProgress}%` }}></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-6 flex justify-end border-t gap-4">
                            <button 
                                type="button" 
                                onClick={() => navigate('/lecturer/courses')}
                                className="px-6 py-3 font-bold text-slate-500 hover:text-slate-800 transition"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                disabled={saving}
                                className="bg-violet-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-violet-800 transition shadow-lg shadow-violet-200 flex items-center gap-2"
                            >
                                {saving ? 'Saving...' : <><Save size={20} /> Save Changes</>}
                            </button>
                        </div>

                    </form>
                </div>
            )}
        </div>
    );
};

export default EditCourse;