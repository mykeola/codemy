import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { UploadCloud, FileText, Image as ImageIcon, Loader, DollarSign } from 'lucide-react';

const CreateProduct = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    
    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
    });
    
    // File State
    const [thumbnail, setThumbnail] = useState(null);
    const [digitalFile, setDigitalFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        if (type === 'thumbnail') {
            setThumbnail(file);
            setPreviewUrl(URL.createObjectURL(file)); // Show image preview
        } else {
            setDigitalFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // 1. Build FormData (Required for file uploads)
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('price', formData.price);
        
        if (digitalFile) data.append('digital_file', digitalFile);
        if (thumbnail) data.append('thumbnail', thumbnail);

        try {
            // 2. Send to Backend
            await api.post('/marketplace/lecturer/products', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            alert('Product uploaded successfully!');
            navigate('/lecturer/products'); // Or back to product list
        } catch (error) {
            console.error("Upload failed", error);
            alert(error.response?.data?.message || "Failed to upload product.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-6 md:p-10">
            <h1 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <UploadCloud className="text-primary" /> Sell a Digital Product
            </h1>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                
                {/* 1. Basic Info */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Product Title</label>
                        <input 
                            type="text" 
                            placeholder="e.g., Ultimate Laravel Guide"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                            value={formData.title}
                            onChange={e => setFormData({...formData, title: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
                        <textarea 
                            rows="4"
                            placeholder="Describe what the students will get..."
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                            value={formData.description}
                            onChange={e => setFormData({...formData, description: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Price (₦)</label>
                        <div className="relative">
                            {/* <DollarSign size={16} className="absolute left-3 top-3 text-slate-400" /> */}
                            <input 
                                type="number" 
                                placeholder="5000"
                                className="w-full pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                                value={formData.price}
                                onChange={e => setFormData({...formData, price: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* 2. File Uploads */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                    
                    {/* Thumbnail Upload */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Cover Image</label>
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center hover:bg-slate-50 transition relative">
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => handleFileChange(e, 'thumbnail')}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            {previewUrl ? (
                                <img src={previewUrl} alt="Preview" className="h-32 mx-auto object-cover rounded-lg shadow-sm" />
                            ) : (
                                <div className="flex flex-col items-center py-4 text-slate-400">
                                    <ImageIcon size={32} className="mb-2" />
                                    <span className="text-sm">Click to upload thumbnail</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Digital File Upload */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Digital File (PDF, Zip)</label>
                        <div className={`border-2 border-dashed rounded-xl p-4 text-center transition relative flex flex-col items-center justify-center h-full
                            ${digitalFile ? 'border-emerald-300 bg-emerald-50' : 'border-slate-300 hover:bg-slate-50'}
                        `}>
                            <input 
                                type="file" 
                                accept=".pdf,.zip,.epub,.rar"
                                onChange={(e) => handleFileChange(e, 'file')}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                required
                            />
                            {digitalFile ? (
                                <div className="text-emerald-700">
                                    <FileText size={32} className="mx-auto mb-2" />
                                    <span className="text-sm font-bold block">{digitalFile.name}</span>
                                    <span className="text-xs">{(digitalFile.size / 1024 / 1024).toFixed(2)} MB</span>
                                </div>
                            ) : (
                                <div className="text-slate-400">
                                    <FileText size={32} className="mx-auto mb-2" />
                                    <span className="text-sm">Upload PDF or Zip</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Submit */}
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-violet-700 transition shadow-lg flex items-center justify-center gap-2"
                >
                    {loading ? <Loader className="animate-spin" /> : 'Publish Product'}
                </button>

            </form>
        </div>
    );
};

export default CreateProduct;