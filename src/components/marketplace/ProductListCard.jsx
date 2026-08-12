import { FileText, Download, ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const ProductListCard = ({ product }) => {

    const { addToCart, cartItems } = useCart();
    const [isAdded, setIsAdded] = useState(false);

    // Check if already in cart
    const isInCart = cartItems.some(item => item.id === product.id);

    const handleAddToCart = () => {
        addToCart(product);
        setIsAdded(true);
        // Reset the "Added" text after 2 seconds for better UX
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 border border-slate-800 flex flex-col md:flex-row group h-full">

            {/* --- Left: Image Section --- */}
            <Link to={`/marketplace/${product.id}`} className="relative w-full md:w-5/12 overflow-hidden bg-slate-950 cursor-pointer">
                <img
                    src={product.thumbnail_url || "https://placehold.co/600x400/0f172a/334155?text=Digital+Item"}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 min-h-[220px] opacity-90 group-hover:opacity-100"
                />

                {/* --- TOP TAGS --- */}
                <div className="absolute top-4 left-4 flex space-x-2">
                    <span className="bg-slate-900/90 backdrop-blur-sm text-slate-300 text-[10px] font-bold px-2.5 py-1.5 rounded-lg uppercase tracking-wide flex items-center shadow-lg border border-slate-700">
                        <FileText size={12} className="mr-1.5" /> Digital Download
                    </span>
                </div>

                {/* --- PRICE CIRCLE BADGE --- */}
                <div className="absolute bottom-4 right-4 z-10">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-xl border-2 border-slate-900 bg-slate-800 text-emerald-400">
                        ₦{(product.price / 1000).toFixed(1)}k
                    </div>
                </div>
            </Link>

            {/* --- Right: Content Section --- */}
            <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-[100px] pointer-events-none" />

                <div className="relative z-10">
                    {/* Meta Info */}
                    <div className="flex items-center space-x-4 mb-4 text-xs text-slate-400 font-medium">
                        <div className="flex items-center space-x-1.5 bg-slate-950/50 px-2 py-1 rounded-md border border-slate-800">
                            <FileText size={14} className="text-emerald-500" />
                            <span>PDF / Zip</span>
                        </div>
                        <div className="flex items-center space-x-1.5 bg-slate-950/50 px-2 py-1 rounded-md border border-slate-800">
                            <Download size={14} className="text-emerald-500" />
                            <span>Instant Access</span>
                        </div>
                    </div>

                    {/* Title & Desc */}
                    <Link to={`/marketplace/${product.id}`}>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 hover:text-emerald-400 transition-colors line-clamp-2 leading-tight">
                            {product.title}
                        </h3>
                    </Link>

                    <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                        {product.description || "High quality digital resource for your learning journey."}
                    </p>
                </div>

                {/* Footer: Price & Action */}
                <div className="flex items-center justify-between border-t border-slate-800/50 pt-5 mt-auto relative z-10">
                    <div className="flex flex-col">
                        <span className="text-xs text-slate-500 font-medium">Price</span>
                        <span className="text-lg font-bold text-white">
                            ₦{parseFloat(product.price).toLocaleString()}
                        </span>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        disabled={isInCart}
                        className={`flex items-center text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-lg
                            ${isInCart
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                                : 'bg-emerald-500 text-white hover:bg-emerald-400 shadow-emerald-500/20 active:scale-95'}
                        `}
                    >
                        {isInCart ? (
                            <>
                                <Check size={16} className="mr-2" /> In Cart
                            </>
                        ) : (
                            <>
                                <ShoppingCart size={16} className="mr-2 group-hover:-rotate-12 transition-transform" /> Add to Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductListCard;