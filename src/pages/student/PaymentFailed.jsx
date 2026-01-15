import { useSearchParams, Link } from 'react-router-dom';
import { XCircle } from 'lucide-react';

const PaymentFailed = () => {
    const [searchParams] = useSearchParams();
    const message = searchParams.get('message') || "Transaction could not be completed.";

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-slate-100">
                <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <XCircle size={40} />
                </div>
                
                <h2 className="text-2xl font-bold text-dark mb-2">Payment Failed</h2>
                <p className="text-slate-500 mb-6">
                    {message.replace(/_/g, ' ')}
                </p>

                <div className="space-y-3">
                    <Link to="/courses" className="block w-full bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-700 transition">
                        Try Again
                    </Link>
                    <Link to="/dashboard" className="block w-full text-slate-500 font-bold hover:text-dark py-2">
                        Back to Dashboard
                    </Link>
                    <Link to="/marketplace" className="block w-full text-slate-500 font-bold hover:text-dark py-2">
                        Marketplace
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailed;