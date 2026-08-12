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
        maintenance_mode: false,
        free_tier_monthly_quota: 0,
        premium_monthly_quota: 0,
        monthly_subscription_price: 0,
        yearly_subscription_price: 0,
        student_intro_video: '',
        lecturer_intro_video: '',
        admin_intro_video: ''
    });

    // 1. Fetch Current Settings on Load
    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get('/admin/settings');
                setFormData({
                    platform_name: response.data.platform_name,
                    maintenance_mode: Boolean(response.data.maintenance_mode),
                    free_tier_monthly_quota: response.data.free_tier_monthly_quota || 0,
                    premium_monthly_quota: response.data.premium_monthly_quota || 0,
                    monthly_subscription_price: response.data.monthly_subscription_price || 0,
                    yearly_subscription_price: response.data.yearly_subscription_price || 0,
                    student_intro_video: response.data.student_intro_video || '',
                    lecturer_intro_video: response.data.lecturer_intro_video || '',
                    admin_intro_video: response.data.admin_intro_video || ''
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

        const data = new FormData();
        
        // Use a cleaner way to build FormData
        data.append('platform_name', formData.platform_name || '');
        data.append('maintenance_mode', formData.maintenance_mode ? '1' : '0');
        data.append('free_tier_monthly_quota', formData.free_tier_monthly_quota || 0);
        data.append('premium_monthly_quota', formData.premium_monthly_quota || 0);
        data.append('monthly_subscription_price', formData.monthly_subscription_price || 0);
        data.append('yearly_subscription_price', formData.yearly_subscription_price || 0);
        data.append('student_intro_video', formData.student_intro_video || '');
        data.append('lecturer_intro_video', formData.lecturer_intro_video || '');
        data.append('admin_intro_video', formData.admin_intro_video || '');

        try {
            const response = await api.post('/admin/settings', data, {
                headers: {
                    'Content-Type': undefined
                }
            });
            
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

                    {/* Quota Settings */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Free Tier Monthly Quota</label>
                            <input 
                                type="number" 
                                required
                                value={formData.free_tier_monthly_quota}
                                onChange={(e) => setFormData({...formData, free_tier_monthly_quota: parseInt(e.target.value)})}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                                placeholder="e.g. 10"
                            />
                            <p className="text-xs text-slate-400 mt-2">Courses a free user can enroll in per month.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Premium Monthly Quota</label>
                            <input 
                                type="number" 
                                required
                                value={formData.premium_monthly_quota}
                                onChange={(e) => setFormData({...formData, premium_monthly_quota: parseInt(e.target.value)})}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                                placeholder="e.g. 100"
                            />
                            <p className="text-xs text-slate-400 mt-2">Courses a premium user can enroll in per month.</p>
                        </div>
                    </div>

                    {/* Subscription Pricing */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Monthly Subscription Price (₦)</label>
                            <input 
                                type="number" 
                                required
                                value={formData.monthly_subscription_price}
                                onChange={(e) => setFormData({...formData, monthly_subscription_price: parseInt(e.target.value)})}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-mono" 
                                placeholder="e.g. 4990"
                            />
                            <p className="text-xs text-slate-400 mt-2">Price charged for one month of premium access.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Yearly Subscription Price (₦)</label>
                            <input 
                                type="number" 
                                required
                                value={formData.yearly_subscription_price}
                                onChange={(e) => setFormData({...formData, yearly_subscription_price: parseInt(e.target.value)})}
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-mono" 
                                placeholder="e.g. 49900"
                            />
                            <p className="text-xs text-slate-400 mt-2">Price charged for one year of premium access.</p>
                        </div>
                    </div>

                    {/* Intro Videos */}
                    <div className="space-y-6 border-t border-slate-100 pt-6">
                        <h3 className="text-lg font-bold text-slate-800">Introductory Videos</h3>
                        <p className="text-sm text-slate-500">Add YouTube or Vimeo URLs for the dashboard welcome videos.</p>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Student Dashboard Video URL</label>
                                <input 
                                    type="url" 
                                    value={formData.student_intro_video}
                                    onChange={(e) => setFormData({...formData, student_intro_video: e.target.value})}
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                                    placeholder="https://youtube.com/watch?v=..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Lecturer Dashboard Video URL</label>
                                <input 
                                    type="url" 
                                    value={formData.lecturer_intro_video}
                                    onChange={(e) => setFormData({...formData, lecturer_intro_video: e.target.value})}
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                                    placeholder="https://youtube.com/watch?v=..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Admin Dashboard Video URL</label>
                                <input 
                                    type="url" 
                                    value={formData.admin_intro_video}
                                    onChange={(e) => setFormData({...formData, admin_intro_video: e.target.value})}
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                                    placeholder="https://youtube.com/watch?v=..."
                                />
                            </div>
                        </div>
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