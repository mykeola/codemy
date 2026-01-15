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
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 flex flex-col md:flex-row group h-full">
            
            {/* --- Left: Image Section --- */}
            <Link to={`/marketplace/${product.id}`} className="relative w-full md:w-5/12 overflow-hidden bg-slate-100 cursor-pointer">
                <img 
                    src={product.thumbnail_url || "https://placehold.co/600x400/e2e8f0/1e293b?text=Digital+Item"} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 min-h-[220px]"
                />
                
                {/* --- TOP TAGS --- */}
                <div className="absolute top-4 left-4 flex space-x-2">
                    <span className="bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide flex items-center shadow-sm">
                        <FileText size={10} className="mr-1" /> Digital Download
                    </span>
                </div>

                {/* --- PRICE CIRCLE BADGE --- */}
                <div className="absolute bottom-4 right-4 z-10">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-lg border-2 border-white bg-white text-primary">
                        ₦{(product.price / 1000).toFixed(1)}k
                    </div>
                </div>
            </Link>

            {/* --- Right: Content Section --- */}
            <div className="w-full md:w-7/12 p-6 flex flex-col justify-between">
                <div>
                    {/* Meta Info */}
                    <div className="flex items-center space-x-4 mb-3 text-xs text-slate-500 font-medium">
                        <div className="flex items-center space-x-1">
                            <FileText size={14} />
                            <span>PDF / Zip</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Download size={14} />
                            <span>Instant Access</span>
                        </div>
                    </div>

                    {/* Title & Desc */}
                    <Link to={`/marketplace/${product.id}`}>
                        <h3 className="text-xl font-bold text-dark mb-2 hover:text-primary transition-colors line-clamp-2 cursor-default">
                        {product.title}

                        </h3>
                    </Link>
                    
                    <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                        {product.description || "High quality digital resource for your learning journey."}
                    </p>
                </div>

                {/* Footer: Price & Action */}
                <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-auto">
                    <div className="flex flex-col">
                        <span className="text-xs text-slate-400 font-medium">Price</span>
                        <span className="text-lg font-bold text-slate-800">
                            ₦{parseFloat(product.price).toLocaleString()}
                        </span>
                    </div>

                    <button 
                        onClick={handleAddToCart}
                        disabled={isInCart}
                        className={`flex items-center text-sm font-bold px-4 py-2 rounded-lg transition-all transform active:scale-95
                            ${isInCart 
                                ? 'bg-emerald-100 text-emerald-700 cursor-default' 
                                : 'bg-primary text-white hover:bg-violet-700 shadow-lg shadow-violet-200'}
                        `}
                    >
                        {isInCart ? (
                            <>
                                <Check size={16} className="mr-1.5" /> In Cart
                            </>
                        ) : (
                            <>
                                <ShoppingCart size={16} className="mr-1.5" /> Add to Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductListCard;