import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const EditLesson = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();

    // State for the form
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState(null);

    const [lessonData, setLessonData] = useState({
        title: '',
        content: '',
        duration_minutes: '',
        is_preview: false,
        video_url: '', // Existing video URL from DB
        materials: []
    });

    // We store the new file separately
    const [newVideoFile, setNewVideoFile] = useState(null);
    const [newMaterials, setNewMaterials] = useState([]); 

    // 1. Fetch existing lesson data on mount
    useEffect(() => {
        const fetchLesson = async () => {
            try {
                // Adjust this URL to match your API prefix (e.g., /api/v1/...)
                const response = await api.get(`/courses/${courseId}/lessons/${lessonId}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}` // Ensure auth token is sent
                    }
                });
                
                const data = response.data.data;
                setLessonData({
                    title: data.title,
                    content: data.content || '',
                    duration_minutes: data.duration_minutes || '',
                    is_preview: Boolean(data.is_preview), // Ensure it's a boolean
                    video_url: data.video_url || '',
                    materials: data.materials || []
                });
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch lesson", err);
                setError("Could not load lesson data.");
                setLoading(false);
            }
        };

        fetchLesson();
    }, [courseId, lessonId]);

    // 2. Handle Text Input Changes
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setLessonData({
            ...lessonData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const validTypes = ['video/mp4', 'video/quicktime', 'video/x-matroska', 'video/webm'];
            if (!validTypes.includes(file.type)) {
                setError("Video format not supported. Upload MP4, MOV, MKV, or WEBM.");
                e.target.value = '';
                return;
            }
            if (file.size > 100 * 1024 * 1024) {
                setError("Video file is greater than 100MB. Please upload a smaller video.");
                e.target.value = '';
                return;
            }
            setError(null);
            setNewVideoFile(file);
        }
    };

    // 🚀 Handle multiple course material files
    const handleMaterialsChange = (e) => {
        const files = Array.from(e.target.files);
        let hasError = false;
        for (let file of files) {
            if (file.size > 10 * 1024 * 1024) {
                setError("One or more material files are larger than 10MB limit.");
                hasError = true;
                break;
            }
        }
        if (hasError) {
            e.target.value = '';
            return;
        }
        setError(null);
        setNewMaterials([...e.target.files]);
    };

    // 🚀 Delete a single material via API
    const handleDeleteMaterial = async (materialId) => {
        if (!window.confirm("Are you sure you want to remove this material?")) return;
        
        try {
            await api.delete(`/courses/${courseId}/lessons/${lessonId}/materials/${materialId}`);
            setLessonData({
                ...lessonData,
                materials: lessonData.materials.filter(m => m.id !== materialId)
            });
        } catch (err) {
            alert("Failed to delete material.");
        }
    };

    // 4. Submit the Form
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);

        // ⚠️ CRITICAL: Use FormData for File Uploads
        const formData = new FormData();
        
        // Append standard fields
        formData.append('title', lessonData.title);
        formData.append('content', lessonData.content);
        formData.append('duration_minutes', lessonData.duration_minutes);
        // Convert boolean to 1 or 0 for Laravel
        formData.append('is_preview', lessonData.is_preview ? '1' : '0');

        // Append File ONLY if the user selected a new one
        if (newVideoFile) {
            formData.append('video', newVideoFile);
        }

        // 🚀 NEW: Append all selected materials to the array
        if (newMaterials.length > 0) {
            newMaterials.forEach((file) => {
                formData.append('materials[]', file);
            });
        }

        // ⚠️ LARAVEL TRICK: Method Spoofing
        // HTML Forms and FormData don't natively support PUT perfectly with files.
        // We send a POST request but tell Laravel to treat it as a PUT.
        formData.append('_method', 'PUT'); 

        try {
            await api.post(
                `/courses/${courseId}/lessons/${lessonId}`, 
                formData, 
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    },
                    onUploadProgress: (progressEvent) => {
                        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        setUploadProgress(percentCompleted);
                    }
                }
            );

            // Success! Go back to Course Builder
            navigate(`/lecturer/courses/${courseId}/edit`); 

        } catch (err) {
            console.error(err);
            if (err.response && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Failed to update lesson.");
            }
            setSubmitting(false);
            setUploadProgress(0);
        }
    };

    if (loading) return <div>Loading Lesson...</div>;

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
            <h2 className="text-2xl font-bold mb-6">Edit Lesson</h2>
            
            {error && <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">{error}</div>}

            <form onSubmit={handleSubmit}>

                {/* Progress Bar under the form */}
                {uploadProgress > 0 && (
                    <div className="mt-4 border-t pt-4">
                        <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                            <span>Uploading Lesson Resources...</span>
                            <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                        </div>
                    </div>
                )}
                
                {/* Title */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Lesson Title</label>
                    <input 
                        type="text" 
                        name="title"
                        value={lessonData.title}
                        onChange={handleInputChange}
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                {/* Content / Description */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Description / Content</label>
                    <textarea 
                        name="content"
                        value={lessonData.content}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                </div>

                {/* Video Upload Section */}
                <div className="mb-6 p-4 bg-gray-50 rounded border">
                    <label className="block text-gray-700 font-bold mb-2">Video Material</label>
                    
                    {/* Show Existing Video Link if available */}
                    {lessonData.video_url && !newVideoFile && (
                        <div className="mb-3 text-sm text-green-600">
                            <strong>Current Video:</strong> <a href={lessonData.video_url} target="_blank" rel="noopener noreferrer" className="underline">View Current Video</a>
                        </div>
                    )}

                    <input 
                        type="file" 
                        accept="video/*"
                        onChange={handleFileChange}
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <p className="text-xs text-gray-500 mt-1">Upload to replace the existing video. Leave empty to keep current.</p>
                </div>

                {/* 🚀 NEW: COURSE MATERIALS SECTION */}
                <div className="mb-6 p-4 bg-blue-50 rounded border border-blue-100">
                    <label className="block text-blue-800 font-bold mb-2">Lesson Materials (Audio, PDF, Docs)</label>
                    
                    {/* List Existing Materials */}
                    {lessonData.materials.length > 0 && (
                        <div className="mb-4 space-y-2">
                            <p className="text-xs font-bold text-blue-600 uppercase">Existing Files:</p>
                            {lessonData.materials.map((file) => (
                                <div key={file.id} className="flex items-center justify-between bg-white p-2 rounded border text-sm">
                                    <span className="truncate max-w-[200px]">{file.title}</span>
                                    <button 
                                        type="button" 
                                        onClick={() => handleDeleteMaterial(file.id)}
                                        className="text-red-500 hover:text-red-700 text-xs font-bold"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <input 
                        type="file" 
                        multiple // 🚀 Allow multiple files
                        onChange={handleMaterialsChange}
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white"
                    />
                    <p className="text-xs text-blue-500 mt-2 italic">You can upload multiple PDFs, MP3s, or documents for this lesson.</p>
                </div>

                {/* Settings Row */}
                <div className="flex gap-4 mb-6">
                    <div className="w-1/2">
                        <label className="block text-gray-700 font-bold mb-2">Duration (Minutes)</label>
                        <input 
                            type="number" 
                            name="duration_minutes"
                            value={lessonData.duration_minutes}
                            onChange={handleInputChange}
                            className="w-full border rounded px-3 py-2"
                        />
                    </div>
                    
                    <div className="w-1/2 flex items-center mt-6">
                        <input 
                            type="checkbox" 
                            name="is_preview"
                            id="is_preview"
                            checked={lessonData.is_preview}
                            onChange={handleInputChange}
                            className="mr-2 h-5 w-5 text-blue-600"
                        />
                        <label htmlFor="is_preview" className="text-gray-700">Free Preview Lesson?</label>
                    </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex justify-between items-center">
                    <button 
                        type="button" 
                        onClick={() => navigate(-1)}
                        className="text-gray-600 hover:text-gray-900"
                    >
                        Cancel
                    </button>

                    <button 
                        type="submit" 
                        disabled={submitting}
                        className={`bg-blue-600 text-white px-6 py-2 rounded font-bold hover:bg-blue-700 transition ${submitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {submitting ? 'Saving...' : 'Update Lesson'}
                    </button>
                </div>

                {/* Progress Bar under the form */}
                {/* {uploadProgress > 0 && (
                    <div className="mt-4 border-t pt-4">
                        <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                            <span>Uploading Lesson Resources...</span>
                            <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                        </div>
                    </div>
                )} */}

            </form>
        </div>
    );
};

export default EditLesson;