import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { X, Trash2, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const CartDrawer = () => {
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, cartTotal } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    if (!isCartOpen) return null;

    const handleCheckout = async () => {
        if (!user) {
            setIsCartOpen(false);
            navigate('/login', { state: { from: '/marketplace' } }); // Redirect to login, then back to shop
            return;
        }

        setLoading(true);
        try {
            const productIds = cartItems.map(item => item.id);
            
            // Call the endpoint we created earlier
            const response = await api.post('/marketplace/checkout', { product_ids: productIds });
            
            // Redirect to Paystack
            if (response.data.payment_url) {
                window.location.href = response.data.payment_url;
            }
        } catch (error) {
            console.error("Checkout failed", error);
            alert("Checkout failed. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
                onClick={() => setIsCartOpen(false)}
            ></div>

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in">
                
                {/* Header */}
                <div className="p-5 border-b flex items-center justify-between bg-slate-50">
                    <h2 className="text-xl font-bold text-slate-800">Your Cart ({cartItems.length})</h2>
                    <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-200 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {cartItems.length === 0 ? (
                        <div className="text-center text-slate-500 mt-10">
                            <p>Your cart is empty.</p>
                            <button 
                                onClick={() => setIsCartOpen(false)} 
                                className="mt-4 text-primary font-bold hover:underline"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 p-3 border rounded-lg bg-white shadow-sm">
                                <img 
                                    src={item.thumbnail_url || 'https://placehold.co/100'} 
                                    alt={item.title} 
                                    className="w-20 h-20 object-cover rounded-md bg-slate-100"
                                />
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-800 line-clamp-1">{item.title}</h3>
                                    <p className="text-primary font-bold mt-1">₦{parseFloat(item.price).toLocaleString()}</p>
                                </div>
                                <button 
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-400 hover:text-red-600 self-start p-1"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="p-5 border-t bg-slate-50">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-slate-600 font-medium">Total:</span>
                            <span className="text-2xl font-bold text-slate-900">₦{cartTotal.toLocaleString()}</span>
                        </div>
                        <button 
                            onClick={handleCheckout}
                            disabled={loading}
                            className="w-full py-4 bg-primary hover:bg-violet-700 text-white font-bold rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-70"
                        >
                            {loading ? <Loader className="animate-spin" /> : 'Checkout via Paystack'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;