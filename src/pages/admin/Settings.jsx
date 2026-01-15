import React, { useState, useEffect } from 'react';
import { Save, Loader, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../api/axios';

export default function Settings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null); // For success/error toasts

    // Form State
    const [formData, setFormData] = useState({
        platform_name: '',
        maintenance_mode: false
    });

    // 1. Fetch Current Settings on Load
    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get('/admin/settings');
                setFormData({
                    platform_name: response.data.platform_name,
                    maintenance_mode: Boolean(response.data.maintenance_mode)
                });
            } catch (error) {
                console.error("Failed to load settings", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    // 2. Handle Save
    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);

        try {
            const response = await api.post('/admin/settings', formData);
            
            // Success Feedback
            setMessage({ type: 'success', text: 'Settings updated successfully!' });
            
            // Optional: Update title in browser tab immediately if you want
            document.title = formData.platform_name; 

        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to save changes.' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="h-96 flex items-center justify-center"><Loader className="animate-spin text-primary" size={32} /></div>;

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Platform Settings</h1>
            
            {/* Feedback Message */}
            {message && (
                <div className={`p-4 rounded-xl mb-6 flex items-center gap-2 text-sm font-bold ${
                    message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                    {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                    {message.text}
                </div>
            )}

            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <form onSubmit={handleSave} className="space-y-6">
                    
                    {/* Platform Name Input */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Platform Name</label>
                        <input 
                            type="text" 
                            required
                            value={formData.platform_name}
                            onChange={(e) => setFormData({...formData, platform_name: e.target.value})}
                            className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                            placeholder="e.g. EduPath Learning"
                        />
                        <p className="text-xs text-slate-400 mt-2">This name will appear in emails and the browser tab.</p>
                    </div>
                    
                    {/* Maintenance Mode Toggle */}
                    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <input 
                            type="checkbox" 
                            id="maint_mode"
                            checked={formData.maintenance_mode}
                            onChange={(e) => setFormData({...formData, maintenance_mode: e.target.checked})}
                            className="w-5 h-5 text-primary rounded cursor-pointer accent-primary" 
                        />
                        <label htmlFor="maint_mode" className="cursor-pointer">
                            <span className="block text-slate-700 font-bold text-sm">Enable Maintenance Mode</span>
                            <span className="block text-slate-400 text-xs">Prevents students from accessing the platform. Admins can still log in.</span>
                        </label>
                    </div>

                    <button 
                        type="submit" 
                        disabled={saving}
                        className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-violet-800 disabled:opacity-50 transition-all shadow-lg shadow-violet-200"
                    >
                        {saving ? <Loader className="animate-spin" size={18} /> : <Save size={18} />}
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
}