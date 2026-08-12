import React, { useState, useEffect } from 'react';
import { Users, UserCheck, Shield, Plus, CheckCircle, XCircle, Loader, Edit, Trash2 } from 'lucide-react';
import api from '../../api/axios';

export default function UserManager() {
    const [activeTab, setActiveTab] = useState('lecturers'); // 'students', 'lecturers', 'admins'
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    
    // --- EDIT STATE ---
    const [editingId, setEditingId] = useState(null); // If null, we are creating. If set, we are editing.

    // --- AUTH CHECK ---
    const userString = localStorage.getItem('user'); 
    const currentUser = userString ? JSON.parse(userString) : {};
    const isSuperAdmin = currentUser.role === 'super_admin';

    // --- FORM STATE ---
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        password: '', 
        role: 'admin' 
    });

    useEffect(() => {
        fetchUsers();
    }, [activeTab]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            let endpoint = '';
            if (activeTab === 'lecturers') endpoint = '/admin/lecturers'; 
            if (activeTab === 'admins') endpoint = '/admin/admins';
            if (activeTab === 'students') endpoint = '/admin/students'; // ✅ Added Students

            if(endpoint) {
                const res = await api.get(endpoint);
                const data = Array.isArray(res.data) ? res.data : (res.data.data || []);
                setUsers(data);
            }
        } catch (error) {
            console.error("Error fetching users:", error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    // --- OPEN MODAL (Create vs Edit) ---
    const openCreateModal = () => {
        setEditingId(null);
        setFormData({ name: '', email: '', password: '', role: 'admin' });
        setShowModal(true);
    };

    const openEditModal = (user) => {
        setEditingId(user.id);
        setFormData({ 
            name: user.name, 
            email: user.email, 
            password: '', // Leave empty to keep current
            role: user.role || 'admin' 
        });
        setShowModal(true);
    };

    // --- SUBMIT (Create or Update) ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Determine Endpoint
        let baseEndpoint = '';
        if (activeTab === 'admins') baseEndpoint = '/admin/admins';
        else if (activeTab === 'lecturers') baseEndpoint = '/admin/lecturers';
        else return; // Students usually aren't created here manually

        try {
            let res;
            if (editingId) {
                // UPDATE
                res = await api.put(`${baseEndpoint}/${editingId}`, formData);
                setUsers(users.map(u => u.id === editingId ? res.data : u));
                alert("User updated successfully");
            } else {
                // CREATE
                res = await api.post(baseEndpoint, formData);
                setUsers([res.data, ...users]);
                alert("User created successfully");
            }
            setShowModal(false);
        } catch (error) {
            console.error(error);
            alert("Operation failed. Email might be taken or permission denied.");
        }
    };

    // --- DELETE ---
    const handleDelete = async (id) => {
        if(!window.confirm("Are you sure you want to delete this user?")) return;
        
        let endpoint = '';
        if (activeTab === 'admins') endpoint = `/admin/admins/${id}`;
        if (activeTab === 'lecturers') endpoint = `/admin/lecturers/${id}`;
        if (activeTab === 'students') endpoint = `/admin/students/${id}`;

        try {
            await api.delete(endpoint);
            setUsers(users.filter(u => u.id !== id));
        } catch (error) {
            alert("Delete failed.");
        }
    };

    // --- APPROVE LECTURER ---
    const handleApprove = async (id) => {
        if(!window.confirm("Approve this lecturer account?")) return;
        try {
            await api.post(`/admin/lecturers/${id}/verify`);
            setUsers(users.map(u => u.id === id ? { ...u, is_verified: true } : u));
        } catch (error) {
            alert("Approval failed");
        }
    };

    return (
        <div className="max-w-7xl mx-auto pb-20 px-4 md:px-0">
            {/* --- HEADER --- */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Users & Roles</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage platform access and permissions.</p>
                </div>
                
                {/* CREATE BUTTON VISIBILITY */}
                {activeTab !== 'students' && (
                    (activeTab === 'lecturers' || (activeTab === 'admins' && isSuperAdmin)) && (
                        <button 
                            onClick={openCreateModal}
                            className="w-full sm:w-auto bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-violet-800 flex items-center justify-center gap-2 font-medium transition-all shadow-lg shadow-violet-200"
                        >
                            <Plus size={18} /> Add {activeTab === 'admins' ? 'Admin' : 'Lecturer'}
                        </button>
                    )
                )}
            </div>

            {/* --- TABS --- */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
                <div className="flex border-b border-slate-100 px-4 md:px-6 pt-4 gap-4 md:gap-8 overflow-x-auto custom-scrollbar">
                    {['lecturers', 'admins', 'students'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 px-2 text-sm font-bold capitalize transition-all border-b-2 whitespace-nowrap ${
                                activeTab === tab 
                                ? 'border-primary text-primary' 
                                : 'border-transparent text-slate-400 hover:text-slate-600'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* --- TABLE --- */}
                <div className="p-0 md:p-6 overflow-x-auto">
                    {loading ? (
                        <div className="h-40 flex items-center justify-center"><Loader className="animate-spin text-primary" /></div>
                    ) : users.length > 0 ? (
                        <table className="w-full text-left border-collapse min-w-[600px]">
                            <thead>
                                <tr className="text-xs font-bold text-slate-400 uppercase border-b border-slate-100">
                                    <th className="py-3 px-4 md:px-6">Name</th>
                                    <th className="py-3 px-4 md:px-6">Email</th>
                                    <th className="py-3 px-4 md:px-6">Role / Status</th>
                                    <th className="py-3 px-4 md:px-6 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                                        <td className="py-4 px-4 md:px-6 font-bold text-slate-700 text-sm whitespace-nowrap">
                                            {user.name}
                                        </td>
                                        <td className="py-4 px-4 md:px-6 text-sm text-slate-500 whitespace-nowrap">
                                            {user.email}
                                        </td>
                                        <td className="py-4 px-4 md:px-6 whitespace-nowrap">
                                            {activeTab === 'lecturers' ? (
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${user.is_verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                    {user.is_verified ? 'Active' : 'Pending'}
                                                </span>
                                            ) : activeTab === 'admins' ? (
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'super_admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                                    {user.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 rounded text-xs font-bold bg-slate-100 text-slate-600">Student</span>
                                            )}
                                        </td>
                                        <td className="py-4 px-4 md:px-6 text-right flex justify-end items-center gap-2">
                                            {/* Approve Button (Lecturers only) */}
                                            {activeTab === 'lecturers' && !user.is_verified && (
                                                <button onClick={() => handleApprove(user.id)} className="text-green-600 hover:bg-green-50 p-2 rounded-lg text-xs font-bold inline-flex items-center gap-1">
                                                    <CheckCircle size={16} />
                                                </button>
                                            )}

                                            {/* Edit Button (Admins & Lecturers only) */}
                                            {activeTab !== 'students' && (isSuperAdmin || activeTab !== 'admins') && (
                                                <button onClick={() => openEditModal(user)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                                                    <Edit size={18} />
                                                </button>
                                            )}

                                            {/* Delete Button */}
                                            {(isSuperAdmin || activeTab !== 'admins') && (
                                                 <button onClick={() => handleDelete(user.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="text-center py-10 text-slate-400">No records found.</div>
                    )}
                </div>
            </div>

            {/* --- MODAL (CREATE & EDIT) --- */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-800">
                                {editingId ? 'Edit User' : `Create New ${activeTab === 'admins' ? 'Admin' : 'Lecturer'}`}
                            </h3>
                            <button onClick={() => setShowModal(false)}><XCircle size={24} className="text-slate-400 hover:text-red-500" /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1">Full Name</label>
                                <input required type="text" className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20" 
                                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1">Email</label>
                                <input required type="email" className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20" 
                                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                            </div>
                            
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-1">
                                    {editingId ? 'New Password (Optional)' : 'Password'}
                                </label>
                                <input 
                                    type="password" 
                                    required={!editingId} // Required only on create
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20" 
                                    value={formData.password} 
                                    onChange={e => setFormData({...formData, password: e.target.value})} 
                                    placeholder={editingId ? "Leave empty to keep current" : ""}
                                />
                            </div>

                            {/* --- ROLE SELECTOR (Only for Admins tab & Super Admin user) --- */}
                            {activeTab === 'admins' && isSuperAdmin && (
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-1">Role Permission</label>
                                    <select 
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                                        value={formData.role} 
                                        onChange={e => setFormData({...formData, role: e.target.value})}
                                    >
                                        <option value="admin">Normal Admin (Limited)</option>
                                        <option value="super_admin">Super Admin (Full Access)</option>
                                    </select>
                                </div>
                            )}

                            <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-violet-800 transition mt-2">
                                {editingId ? 'Update Account' : 'Create Account'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}