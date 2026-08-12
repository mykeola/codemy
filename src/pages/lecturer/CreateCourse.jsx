import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, DollarSign, FileText, Type, Loader, Image as ImageIcon } from 'lucide-react';
import api from '../../api/axios';

const CreateCourse = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState(null);
    const [preview, setPreview] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        is_free_tier: false,
        is_premium: false,
        thumbnail: null
    });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            if (!validTypes.includes(file.type)) {
                setError("Image format not supported. Please upload a PNG or JPG.");
                e.target.value = ''; // Reset input
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                setError("Thumbnail is larger than 2MB. Please upload a smaller image.");
                e.target.value = '';
                return;
            }
            setError(null);
            setFormData({ ...formData, thumbnail: file });
            setPreview(URL.createObjectURL(file)); // Create local preview URL
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // We must use FormData object for file uploads
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('is_free_tier', formData.is_free_tier ? '1' : '0');
            data.append('is_premium', formData.is_premium ? '1' : '0');
            
            // Only send price if not free
            if (!formData.is_free_tier && formData.price) {
                data.append('price', formData.price);
            }

            if (formData.thumbnail) {
                data.append('thumbnail', formData.thumbnail);
            }

            // The backend endpoint defined in api.php for lecturers
            await api.post('/courses', data, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setUploadProgress(percentCompleted);
                }
            });

            navigate('/lecturer/courses');
        } catch (error) {
            console.error("Failed to create course", error);
            setError(error.response?.data?.message || "Failed to create course. Please try again.");
        } finally {
            setLoading(false);
            setUploadProgress(0);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Create New Course</h1>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                {error && (
                    <div className="mx-8 mt-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between">
                        <span>{error}</span>
                        <button type="button" onClick={() => setError(null)} className="text-red-500 hover:text-red-700">×</button>
                    </div>
                )}
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Course Title</label>
                        <div className="relative">
                            <Type className="absolute left-3 top-3 text-slate-400" size={20} />
                            <input 
                                type="text" 
                                required
                                className="w-full pl-10 p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none font-medium"
                                placeholder="e.g. Advanced React Design Patterns"
                                value={formData.title}
                                onChange={e => setFormData({...formData, title: e.target.value})}
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                        <div className="relative">
                            <FileText className="absolute left-3 top-3 text-slate-400" size={20} />
                            <textarea 
                                rows="4"
                                className="w-full pl-10 p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none"
                                placeholder="What will students learn in this course?"
                                value={formData.description}
                                onChange={e => setFormData({...formData, description: e.target.value})}
                            />
                        </div>
                    </div>

                    {/* Pricing Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Price Input */}
                        <div className={formData.is_free_tier ? 'opacity-50 pointer-events-none' : ''}>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Price (NGN)</label>
                            <div className="relative">
                                {/* <DollarSign className="absolute left-3 top-3 text-slate-400" size={20} /> */}
                                <input 
                                    type="number" 
                                    className="w-full pl-10 p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none"
                                    placeholder="5000"
                                    disabled={formData.is_free_tier}
                                    value={formData.price}
                                    onChange={e => setFormData({...formData, price: e.target.value})}
                                />
                            </div>
                        </div>

                        {/* Free Tier Toggle */}
                        <div className="flex items-center h-full pt-6">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="w-5 h-5 text-violet-600 rounded focus:ring-violet-500"
                                    checked={formData.is_free_tier}
                                    onChange={e => setFormData({...formData, is_free_tier: e.target.checked})}
                                />
                                <span className="text-slate-700 font-medium">This is a Free Course</span>
                            </label>
                        </div>

                        {/* Premium Toggle */}
                        <div className="flex items-center h-full pt-6">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="w-5 h-5 text-violet-600 rounded focus:ring-violet-500"
                                    checked={formData.is_premium}
                                    onChange={e => setFormData({...formData, is_premium: e.target.checked})}
                                />
                                <span className="text-slate-700 font-medium flex items-center gap-1"> Subscription Pool Course</span>
                            </label>
                        </div>
                    </div>

                    {/* Thumbnail Upload */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Course Thumbnail</label>
                        <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition cursor-pointer relative group">
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={handleImageChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            
                            {preview ? (
                                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                        <span className="text-white font-bold">Click to Change</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center text-slate-400">
                                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-3">
                                        <ImageIcon size={24} />
                                    </div>
                                    <p className="font-medium">Click to upload image</p>
                                    <p className="text-xs mt-1">PNG, JPG up to 2MB</p>
                                </div>
                            )}
                        </div>
                        {uploadProgress > 0 && (
                            <div className="mt-3">
                                <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                                    <span>Uploading Thumbnail...</span>
                                    <span>{uploadProgress}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-2">
                                    <div className="bg-violet-600 h-2 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="bg-violet-900 text-white font-bold py-3 px-8 rounded-xl hover:bg-violet-800 transition shadow-lg shadow-violet-200 flex items-center gap-2"
                        >
                            {loading ? <Loader className="animate-spin" /> : <><Upload size={20} /> Create Course</>}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default CreateCourse;