import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { Plus, FileText, Loader, DollarSign } from 'lucide-react';

const LecturerProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate(); // Hook for navigation
    
    useEffect(() => {
        const fetchMyProducts = async () => {
            try {
                // We reuse the public endpoint or the specific lecturer endpoint if you implemented filtering
                const response = await api.get('/marketplace/lecturer/products');
                setProducts(response.data.data || []);
            } catch (error) {
                console.error("Failed to fetch products");
            } finally {
                setLoading(false);
            }
        };
        fetchMyProducts();
    }, []);

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">My Digital Products</h1>
                    <p className="text-slate-500 text-sm">Manage your ebooks, templates, and resources.</p>
                </div>
                <Link 
                    to="/lecturer/products/create" 
                    className="bg-primary text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 hover:bg-violet-700 transition shadow-lg shadow-primary/20"
                >
                    <Plus size={18} /> Add Product
                </Link>
            </div>

            {loading ? (
                <div className="text-center py-20"><Loader className="animate-spin inline text-primary" /></div>
            ) : products.length === 0 ? (
                <div className="bg-white rounded-xl border-2 border-dashed border-slate-200 p-12 text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <FileText size={30} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-700">No products yet</h3>
                    <p className="text-slate-500 mb-6">Start earning by uploading your first digital resource.</p>
                    <Link to="/lecturer/products/create" className="text-primary font-bold hover:underline">
                        Create Product
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(product => (
                        <div key={product.id} className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition overflow-hidden group">
                            <div className="h-40 bg-slate-100 relative">
                                <img 
                                    src={product.thumbnail_url || "https://placehold.co/400x300"} 
                                    alt={product.title} 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-slate-800 shadow-sm">
                                    ₦{parseFloat(product.price).toLocaleString()}
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-slate-800 mb-1 truncate">{product.title}</h3>
                                <p className="text-xs text-slate-500 mb-4 line-clamp-2">{product.description}</p>
                                
                                <div className="flex items-center justify-between text-sm pt-4 border-t border-slate-50">
                                    <span className="flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-1 rounded text-xs">
                                        {/* Replaced DollarSign with Naira Symbol */}
                                        <span>₦</span> 
                                        {product.users_count || 0} Sales
                                    </span>
    
                                    <button 
                                        onClick={() => navigate(`/lecturer/products/edit/${product.id}`)}
                                        className="text-slate-400 hover:text-primary font-medium transition text-xs border border-slate-200 hover:border-primary px-3 py-1 rounded-md"
                                    >
                                        Edit Product
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LecturerProducts;