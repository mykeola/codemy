import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { DollarSign, TrendingUp, Clock, Calendar } from 'lucide-react';

const LecturerEarnings = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/lecturer/earnings');
                setData(response.data);
            } catch (error) {
                console.error("Failed to load earnings");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-10 text-center">Loading financials...</div>;

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Financial Overview</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-lg shadow-emerald-200">
                    <div className="flex items-center gap-3 mb-2 opacity-90">
                        {/* <DollarSign size={20} />  */}
                        <span>Available Balance</span>
                    </div>
                    <div className="text-4xl font-bold">₦{parseFloat(data.balance).toLocaleString()}</div>
                    <div className="mt-4 text-sm bg-emerald-700/50 inline-block px-3 py-1 rounded-lg">
                        Auto-payout every Friday
                    </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3 mb-2 text-slate-500">
                        <TrendingUp size={20} /> <span>Lifetime Earnings</span>
                    </div>
                    <div className="text-4xl font-bold text-slate-800">₦{parseFloat(data.total_lifetime).toLocaleString()}</div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 font-bold text-slate-700">
                    Recent Transactions
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Type</th>
                                <th className="px-6 py-3 font-medium">Item</th>
                                <th className="px-6 py-3 font-medium">Student</th>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.history.data.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 transition">
                                    <td className="px-6 py-4">
                                        <Badge type={item.type} />
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-700">
                                        {item.earnable?.title || 'Unknown Item'}
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">
                                        {item.payer?.name || 'System'}
                                    </td>
                                    <td className="px-6 py-4 text-slate-400">
                                        {new Date(item.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-emerald-600">
                                        +₦{parseFloat(item.amount).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                            {data.history.data.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                                        No earnings yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// Helper for badges
const Badge = ({ type }) => {
    const styles = {
        direct_sale: "bg-blue-100 text-blue-700 border-blue-200",
        subscription_retainer: "bg-purple-100 text-purple-700 border-purple-200",
        subscription_engagement: "bg-amber-100 text-amber-700 border-amber-200"
    };
    
    const labels = {
        direct_sale: "Direct Sale",
        subscription_retainer: "Sub Retainer",
        subscription_engagement: "Engagement Bonus"
    };

    return (
        <span className={`px-2 py-1 rounded text-xs font-bold border ${styles[type] || "bg-gray-100"}`}>
            {labels[type] || type}
        </span>
    );
};

export default LecturerEarnings;