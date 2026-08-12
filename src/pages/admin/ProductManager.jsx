// src/pages/Admin/ProductManager.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, ShoppingBag, Users, Loader, Star, Lock, User, Package, Edit, X, Upload, CheckCircle } from 'lucide-react'; 
import api from '../../api/axios';
import { getImageUrl } from '../../utils/imageHelper';

export default function AdminProductManager() {
    const [products, setProducts] = useState([]); 
    const [lecturers, setLecturers] = useState([]); 
    
    // --- FORM STATES ---
    const [editingId, setEditingId] = useState(null); // Tracks if we are editing
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [selectedSeller, setSelectedSeller] = useState(''); 
    const [thumbnailFile, setThumbnailFile] = useState(null);

    // Toggles
    const [isPremium, setIsPremium] = useState(false);
    const [isFeatured, setIsFeatured] = useState(false);
    const [isActive, setIsActive] = useState(false); // Published status
    
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const formRef = useRef(null); // Auto-scroll to form

    // 1. Fetch Data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, sellerRes] = await Promise.all([
                    api.get('/marketplace/products'), 
                    api.get('/courses/lecturers-list')
                ]);

                // Handle Products
                const pData = Array.isArray(prodRes.data.data) ? prodRes.data.data : prodRes.data || [];
                setProducts(pData);

                // Handle Sellers
                setLecturers(sellerRes.data);
                if (sellerRes.data.length > 0) setSelectedSeller(sellerRes.data[0].id);

            } catch (error) {
                console.error("Error loading data:", error);
                setError("Failed to load products.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // --- 2. ENTER EDIT MODE ---
    
    const handleEditClick = (product) => {
        setEditingId(product.id);
        setTitle(product.title);
        setDescription(product.description || '');
        setPrice(product.price || '');
        setSelectedSeller(product.lecturer_id);
        setIsPremium(Boolean(product.is_premium));
        setIsFeatured(Boolean(product.is_featured));
        setIsActive(Boolean(product.is_active));
        setThumbnailFile(null); // Reset file input
        
        setError(null);
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // --- 3. RESET FORM ---
    const resetForm = () => {
        setEditingId(null);
        setTitle('');
        setDescription('');
        setPrice('');
        setThumbnailFile(null);
        setIsPremium(false);
        setIsFeatured(false);
        setIsActive(false);
        if (lecturers.length > 0) setSelectedSeller(lecturers[0].id);
    };

    // --- 4. SUBMIT (CREATE OR UPDATE) ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!title || !selectedSeller) return;
        
        setSubmitting(true);
        setError(null);

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('price', price || 0);
        formData.append('lecturer_id', selectedSeller);
        formData.append('is_premium', isPremium ? '1' : '0');
        formData.append('is_featured', isFeatured ? '1' : '0');
        formData.append('is_active', isActive ? '1' : '0');

        if (thumbnailFile) {
            formData.append('thumbnail', thumbnailFile);
        }

        try {
            let response;
            if (editingId) {
                // UPDATE: Laravel requires _method: PUT for FormData
                formData.append('_method', 'PUT');
                response = await api.post(`/marketplace/products/${editingId}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });

                // Update UI immediately
                const updatedProduct = response.data.product || response.data;
                setProducts(products.map(p => p.id === editingId ? updatedProduct : p));
            } else {
                // CREATE
                response = await api.post('/marketplace/products', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                const newProduct = response.data.product || response.data;
                setProducts([newProduct, ...products]); 
            }
            
            resetForm();
        } catch (error) {
            console.error("Error saving product:", error);
            setError("Failed to save product.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if(!window.confirm("Are you sure?")) return;
        const reason = window.prompt("Reason for deletion:");
        if (reason === null) return; 

        const previousProducts = [...products];
        setProducts(products.filter(p => p.id !== id));

        try {
            await api.delete(`/marketplace/products/${id}`, { data: { reason } });
        } catch (error) {
            alert("Failed to delete");
            setProducts(previousProducts); 
        }
    };

    if (loading) return <div className="h-96 flex items-center justify-center"><Loader className="animate-spin text-primary" size={32} /></div>;

    return (
        <div className="w-full max-w-7xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Marketplace Products</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage digital assets and templates.</p>
                </div>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-bold">
                    {products.length} Total
                </span>
            </div>

            {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm border border-red-100">{error}</div>}

            {/* --- FORM SECTION --- */}
            <div ref={formRef} className={`p-6 rounded-2xl shadow-sm border mb-8 transition-all ${editingId ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-100'}`}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-700 uppercase text-xs tracking-wider">
                        {editingId ? `Editing Product #${editingId}` : 'Create New Product'}
                    </h3>
                    {editingId && (
                        <button onClick={resetForm} className="text-xs text-red-500 hover:underline flex items-center gap-1">
                            <X size={14} /> Cancel Edit
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Row 1: Title & Seller */}
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-[2]">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Product Name</label>
                            <input 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. UI Kit Bundle"
                                className="w-full border border-slate-300 rounded-xl px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Assign Seller</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <select 
                                    value={selectedSeller}
                                    onChange={(e) => setSelectedSeller(e.target.value)}
                                    className="w-full border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                                >
                                    <option value="" disabled>Select Seller</option>
                                    {lecturers.map(lec => (
                                        <option key={lec.id} value={lec.id}>{lec.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Row 2: Price, Desc, File */}
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Price (₦)</label>
                            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 bg-white" placeholder="0" />
                        </div>
                        <div className="flex-[2]">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Description</label>
                            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 bg-white" placeholder="Short description..." />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Thumbnail</label>
                            <div className="relative">
                                <input type="file" onChange={(e) => setThumbnailFile(e.target.files[0])} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                <div className="w-full border border-slate-300 rounded-xl px-4 py-2.5 bg-white flex items-center gap-2 text-slate-500 text-sm overflow-hidden">
                                    <Upload size={16} /> {thumbnailFile ? thumbnailFile.name : "Upload Image"}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Row 3: Toggles & Button */}
                    <div className="flex flex-col md:flex-row justify-between items-center pt-2 gap-4">
                        <div className="flex gap-6">
                            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-600 select-none">
                                <input type="checkbox" checked={isPremium} onChange={(e) => setIsPremium(e.target.checked)} className="w-4 h-4 rounded text-primary" />
                                <span className="flex items-center gap-1"><Lock size={14} className="text-amber-500" /> Premium</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-600 select-none">
                                <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="w-4 h-4 rounded text-primary" />
                                <span className="flex items-center gap-1"><Star size={14} className="text-blue-500" /> Featured</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-600 select-none">
                                <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="w-4 h-4 rounded text-primary" />
                                <span className="flex items-center gap-1 text-green-600 font-bold"><CheckCircle size={14} /> Active</span>
                            </label>
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={submitting}
                            className={`px-8 py-3 rounded-xl text-white font-bold flex items-center gap-2 transition-all ${editingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-primary hover:bg-violet-800'}`}
                        >
                            {submitting ? 'Saving...' : editingId ? <><Edit size={18} /> Update Product</> : <><Plus size={18} /> Create Product</>}
                        </button>
                    </div>
                </form>
            </div>

            {/* --- LIST --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.length > 0 ? (
                    products.map(product => (
                        <div key={product.id} className={`bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full ${editingId === product.id ? 'ring-2 ring-blue-500 border-transparent' : 'border-slate-200'}`}>
                            
                            <div className="h-48 bg-slate-100 relative overflow-hidden">
                                {getImageUrl(product.thumbnail) ? (
                                    <img src={getImageUrl(product.thumbnail)} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/>
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 bg-slate-50"><ShoppingBag size={40} /></div>
                                )}
                                <div className="absolute top-3 left-3 flex flex-col gap-2">
                                    {product.is_premium && (<span className="px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold border backdrop-blur-sm bg-amber-100/90 text-amber-700 border-amber-200 flex items-center w-fit"><Lock size={10} className="mr-1" /> Premium</span>)}
                                    {product.is_featured && (<span className="px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold border backdrop-blur-sm bg-blue-100/90 text-blue-700 border-blue-200 flex items-center w-fit"><Star size={10} className="mr-1" /> Featured</span>)}
                                </div>
                            </div>

                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="font-bold text-slate-800 text-lg leading-tight line-clamp-1 mb-1">{product.title}</h3>
                                <p className="text-xs text-slate-500 line-clamp-2 mb-3 flex-1">{product.description || "Pending seller details..."}</p>
                                
                                <div className="pt-3 border-t border-slate-50 flex justify-between items-center mt-auto">
                                    <div>
                                        <span className="text-sm font-bold text-slate-900 block">{Number(product.price) > 0 ? `₦${Number(product.price).toLocaleString()}` : 'Free'}</span>
                                        {product.lecturer && <span className="text-xs text-slate-500">{product.lecturer.name}</span>}
                                    </div>
                                    
                                    <div className="flex gap-2">
                                        <button onClick={() => handleEditClick(product)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors" title="Edit">
                                            <Edit size={16} />
                                        </button>
                                        <button onClick={() => handleDelete(product.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                         <Package size={32} className="mx-auto text-slate-300 mb-4" />
                        <h3 className="text-lg font-bold text-slate-700">No products yet</h3>
                        <p className="text-slate-400">Add a new product above to get started.</p>
                    </div>
                )}
            </div>
        </div>
    );
}