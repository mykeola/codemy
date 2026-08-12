import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext'; 

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const reference = searchParams.get('reference');
    const { refreshUser } = useAuth(); // Get the refresh function
    const { clearCart } = useCart(); // Get clearCart function

    useEffect(() => {
        // 1. Clear cart if this was a marketplace purchase
        if (reference && reference.startsWith('MKT-')) {
            clearCart();
        }

        // 2. Refresh user state (upgrades subscription status in UI)
        if (refreshUser) {
            refreshUser();
        }
    }, [refreshUser, reference, clearCart]);

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-slate-100">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} />
                </div>
                
                <h2 className="text-2xl font-bold text-dark mb-2">Payment Successful!</h2>
                <p className="text-slate-500 mb-8">
                    Thank you! Your account has been upgraded. Your profile is now synced with your new subscription status.
                </p>

                <div className="bg-slate-50 p-4 rounded-lg mb-8 text-sm text-slate-400 break-all">
                    Ref: <span className="font-mono text-slate-600">{reference}</span>
                </div>

                <div className="space-y-3">
                    <Link to="/dashboard" className="block w-full bg-primary text-white py-3.5 rounded-xl font-bold hover:bg-violet-700 transition shadow-lg shadow-violet-200">
                        Go to Dashboard
                    </Link>
                    <Link to="/courses" className="block w-full text-slate-500 font-bold hover:text-primary py-2">
                        Browse More Courses
                    </Link>
                    <Link to="/marketplace" className="block w-full text-slate-500 font-bold hover:text-dark py-2">
                        Marketplace
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;