import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../api/axios';
import { Save, ArrowLeft, Loader, Image as ImageIcon, DollarSign } from 'lucide-react';

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState(null);
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        is_active: true
    });
    
    const [thumbnail, setThumbnail] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [digitalFile, setDigitalFile] = useState(null);

    // Fetch existing data
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                // We can reuse the public endpoint since the lecturer owns it
                const response = await api.get(`/marketplace/products/${id}`);
                const product = response.data.data;
                
                setFormData({
                    title: product.title,
                    description: product.description,
                    price: product.price,
                    is_active: product.is_active
                });
                setPreviewUrl(product.thumbnail_url);
            } catch (error) {
                console.error("Failed to load product");
                alert("Could not load product details.");
                navigate('/lecturer/products');
            } finally {
                setFetching(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            if (!validTypes.includes(file.type)) {
                setError("Image format not supported. Upload PNG or JPG.");
                e.target.value = '';
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                setError("Thumbnail is larger than 2MB.");
                e.target.value = '';
                return;
            }
            setError(null);
            setThumbnail(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Use FormData for file upload support (PUT method spoofing often needed in PHP)
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('is_active', formData.is_active ? 1 : 0);
        if (thumbnail) data.append('thumbnail', thumbnail);
        if (digitalFile) data.append('digital_file', digitalFile);

        // Laravel requires _method=PUT for FormData updates
        // data.append('_method', 'PUT');

        try {
            await api.post(`/marketplace/lecturer/products/${id}`, data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            // alert('Product updated successfully!');
            navigate('/lecturer/products');
        } catch (err) {
            console.error("Update failed", err);
            setError(err.response?.data?.message || "Failed to update product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="flex justify-center p-20"><Loader className="animate-spin text-primary" /></div>;

    return (
        <div className="max-w-3xl mx-auto">
            <Link to="/lecturer/products" className="inline-flex items-center text-slate-500 hover:text-primary mb-6 text-sm font-medium">
                <ArrowLeft size={16} className="mr-1" /> Back to Products
            </Link>

            <h1 className="text-2xl font-bold text-slate-800 mb-6">Edit Product</h1>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 space-y-6">
                {error && (
                    <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between">
                        <span>{error}</span>
                        <button type="button" onClick={() => setError(null)} className="text-red-500 hover:text-red-700">×</button>
                    </div>
                )}
                
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Product Title</label>
                    <input 
                        type="text" 
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                        value={formData.title}
                        onChange={e => setFormData({...formData, title: e.target.value})}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
                    <textarea 
                        rows="5"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Price (₦)</label>
                        <div className="relative">
                            {/* <DollarSign size={16} className="absolute left-3 top-3 text-slate-400" /> */}
                            <input 
                                type="number" 
                                className="w-full pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                                value={formData.price}
                                onChange={e => setFormData({...formData, price: e.target.value})}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Status</label>
                        <select 
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none bg-white"
                            value={formData.is_active ? "1" : "0"}
                            onChange={e => setFormData({...formData, is_active: e.target.value === "1"})}
                        >
                            <option value="1">Active (Visible)</option>
                            <option value="0">Draft (Hidden)</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Update Cover Image (Optional)</label>
                    <div className="flex items-center gap-4">
                        {previewUrl && (
                            <img src={previewUrl} alt="Preview" className="w-20 h-20 object-cover rounded-lg border border-slate-200" />
                        )}
                        <label className="cursor-pointer bg-slate-50 border border-slate-200 hover:bg-slate-100 px-4 py-2 rounded-lg text-sm font-medium text-slate-600 transition">
                            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                            Change Image
                        </label>
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-violet-700 transition shadow-lg flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader className="animate-spin" /> : <><Save size={18} /> Save Changes</>}
                    </button>
                </div>

            </form>
        </div>
    );
};

export default EditProduct;