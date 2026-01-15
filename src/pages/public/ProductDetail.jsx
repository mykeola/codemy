import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';
import { 
    ShoppingCart, Loader, ArrowLeft, Check, 
    ShieldCheck, Zap, FileText, Download 
} from 'lucide-react';

// Components
import Navbar from '../../components/layout/Navbar';
import CartDrawer from '../../components/marketplace/CartDrawer';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Cart Logic
    const { addToCart, cartItems, setIsCartOpen } = useCart();
    
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/marketplace/products/${id}`);
                setProduct(response.data.data);
            } catch (error) {
                console.error("Failed to load product");
                // Optional: Redirect to marketplace if 404
                // navigate('/marketplace');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <Loader className="animate-spin text-primary" size={40} />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-slate-50 pt-32 text-center">
                <h2 className="text-2xl font-bold text-slate-800">Product not found</h2>
                <Link to="/marketplace" className="text-primary hover:underline mt-4 block">
                    Back to Store
                </Link>
            </div>
        );
    }

    const isInCart = cartItems.some(item => item.id === product.id);

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <CartDrawer />

            <div className="max-w-7xl mx-auto px-6 py-10 pt-28">
                
                {/* Back Button */}
                <Link 
                    to="/marketplace" 
                    className="inline-flex items-center text-slate-500 hover:text-primary mb-8 font-medium transition"
                >
                    <ArrowLeft size={18} className="mr-2" /> Back to Store
                </Link>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        
                        {/* --- LEFT: Image Section --- */}
                        <div className="bg-slate-100 p-8 flex items-center justify-center relative min-h-[400px]">
                            <img 
                                src={product.thumbnail_url || "https://placehold.co/600x400"} 
                                alt={product.title} 
                                className="w-full max-w-md rounded-xl shadow-lg transform hover:scale-105 transition duration-500"
                            />
                            {/* File Type Badge */}
                            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 shadow-sm flex items-center">
                                <FileText size={14} className="mr-1.5 text-primary" />
                                Digital Download
                            </div>
                        </div>

                        {/* --- RIGHT: Details Section --- */}
                        <div className="p-8 lg:p-12 flex flex-col">
                            
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
                                {product.title}
                            </h1>

                            <div className="flex items-center space-x-4 mb-6">
                                <span className="text-3xl font-bold text-primary">
                                    ₦{parseFloat(product.price).toLocaleString()}
                                </span>
                                {product.is_active && (
                                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                        In Stock
                                    </span>
                                )}
                            </div>

                            <div className="prose prose-slate text-slate-600 mb-8 max-w-none">
                                <p className="whitespace-pre-wrap leading-relaxed">
                                    {product.description || "No description available."}
                                </p>
                            </div>

                            {/* Features / Trust Badges */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="flex items-start">
                                    <Zap className="text-amber-500 mr-3 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Instant Access</h4>
                                        <p className="text-xs text-slate-500 mt-1">Download immediately after payment</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <ShieldCheck className="text-emerald-500 mr-3 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Secure Payment</h4>
                                        <p className="text-xs text-slate-500 mt-1">Encrypted via Paystack</p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                                <button 
                                    onClick={() => {
                                        if (!isInCart) {
                                            addToCart(product);
                                            setIsCartOpen(true);
                                        }
                                    }}
                                    disabled={isInCart}
                                    className={`flex-1 py-4 rounded-xl font-bold text-lg flex items-center justify-center transition shadow-lg
                                        ${isInCart 
                                            ? 'bg-emerald-50 text-emerald-600 cursor-default border-2 border-emerald-100' 
                                            : 'bg-primary text-white hover:bg-violet-700 shadow-violet-200'
                                        }
                                    `}
                                >
                                    {isInCart ? (
                                        <>
                                            <Check size={20} className="mr-2" /> In Cart
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingCart size={20} className="mr-2" /> Add to Cart
                                        </>
                                    )}
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;