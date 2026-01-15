import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Check, ShieldAlert } from 'lucide-react';

const AdminLecturers = () => {
    const [lecturers, setLecturers] = useState([]);

    const fetchLecturers = async () => {
        // Fetch all lecturers. Use filters if needed.
        const res = await api.get('/admin/lecturers');
        setLecturers(res.data.data); // Pagination wraps data in 'data'
    };

    useEffect(() => { fetchLecturers(); }, []);

    const toggleVerify = async (id) => {
        if(!window.confirm("Change verification status?")) return;
        try {
            await api.post(`/admin/lecturers/${id}/toggle`);
            fetchLecturers(); // Refresh list to show new status
        } catch (error) {
            alert("Action failed");
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Lecturer Management</h1>
            
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Email</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {lecturers.map(lecturer => (
                            <tr key={lecturer.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium">{lecturer.name}</td>
                                <td className="px-6 py-4 text-slate-500">{lecturer.email}</td>
                                <td className="px-6 py-4">
                                    {lecturer.is_verified ? (
                                        <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-bold flex items-center w-fit gap-1">
                                            <Check size={12} /> Verified
                                        </span>
                                    ) : (
                                        <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-xs font-bold flex items-center w-fit gap-1">
                                            <ShieldAlert size={12} /> Pending
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button 
                                        onClick={() => toggleVerify(lecturer.id)}
                                        className={`text-xs px-3 py-1.5 rounded-lg font-bold transition ${
                                            lecturer.is_verified 
                                            ? 'bg-slate-100 text-slate-600 hover:bg-red-100 hover:text-red-600'
                                            : 'bg-emerald-600 text-white hover:bg-emerald-700'
                                        }`}
                                    >
                                        {lecturer.is_verified ? 'Revoke' : 'Approve'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminLecturers;