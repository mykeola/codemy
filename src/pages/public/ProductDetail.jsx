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
import Footer from '../../components/layout/Footer';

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
            <div className="min-h-screen bg-slate-950 flex items-center justify-center font-sans">
                <Loader className="animate-spin text-emerald-400" size={40} />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-slate-950 pt-32 text-center font-sans flex flex-col items-center">
                <Navbar />
                <h2 className="text-2xl font-bold text-white mb-4">Product not found</h2>
                <Link to="/marketplace" className="text-emerald-400 hover:text-emerald-300 transition-colors inline-block bg-emerald-500/10 px-6 py-2 rounded-lg border border-emerald-500/20">
                    Back to Store
                </Link>
            </div>
        );
    }

    const isInCart = cartItems.some(item => item.id === product.id);

    return (
        <div className="font-sans text-slate-400 bg-slate-950 min-h-screen flex flex-col">
            <Navbar />

            <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-10 pt-32 relative">

                <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
                </div>

                {/* Back Button */}
                <Link
                    to="/marketplace"
                    className="inline-flex items-center text-slate-400 hover:text-emerald-400 mb-8 font-medium transition-colors"
                >
                    <ArrowLeft size={18} className="mr-2" /> Back to Store
                </Link>

                <div className="bg-slate-900/50 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-800 overflow-hidden relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* --- LEFT: Image Section --- */}
                        <div className="bg-slate-950 p-8 md:p-12 flex items-center justify-center relative min-h-[400px] border-b lg:border-b-0 lg:border-r border-slate-800">
                            <img
                                src={product.thumbnail_url || "https://placehold.co/600x400/0f172a/334155?text=Digital+Item"}
                                alt={product.title}
                                className="w-full max-w-md rounded-2xl shadow-2xl transform hover:scale-105 transition duration-700 opacity-90 hover:opacity-100"
                            />
                            {/* File Type Badge */}
                            <div className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-bold text-slate-300 shadow-lg flex items-center border border-slate-700">
                                <FileText size={14} className="mr-1.5 text-emerald-400" />
                                Digital Download
                            </div>
                        </div>

                        {/* --- RIGHT: Details Section --- */}
                        <div className="p-8 lg:p-12 flex flex-col relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-[100px] pointer-events-none" />

                            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                                {product.title}
                            </h1>

                            <div className="flex items-center space-x-4 mb-8">
                                <span className="text-4xl font-black text-emerald-400">
                                    ₦{parseFloat(product.price).toLocaleString()}
                                </span>
                                {product.is_active && (
                                    <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                                        In Stock
                                    </span>
                                )}
                            </div>

                            <div className="prose prose-slate prose-invert text-slate-400 mb-10 max-w-none">
                                <p className="whitespace-pre-wrap leading-relaxed text-lg">
                                    {product.description || "No description available."}
                                </p>
                            </div>

                            {/* Features / Trust Badges */}
                            <div className="grid grid-cols-2 gap-6 mb-10">
                                <div className="flex items-start bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                                    <div className="p-2 bg-amber-500/10 rounded-lg mr-3 shrink-0">
                                        <Zap className="text-amber-500" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Instant Access</h4>
                                        <p className="text-xs text-slate-500 mt-1">Download immediately</p>
                                    </div>
                                </div>
                                <div className="flex items-start bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg mr-3 shrink-0">
                                        <ShieldCheck className="text-emerald-500" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Secure Payment</h4>
                                        <p className="text-xs text-slate-500 mt-1">Encrypted checkout</p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-auto pt-8 border-t border-slate-800 flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => {
                                        if (!isInCart) {
                                            addToCart(product);
                                            setIsCartOpen(true);
                                        }
                                    }}
                                    disabled={isInCart}
                                    className={`flex-1 py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all shadow-lg
                                        ${isInCart
                                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-default'
                                            : 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-emerald-500/20 active:scale-95'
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

            <Footer />
        </div>
    );
};

export default ProductDetail;