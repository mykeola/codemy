import React, { useState, useEffect } from 'react';
import { Video, Calendar, Plus, Trash2, ExternalLink, Clock, Loader, X } from 'lucide-react';
import api from '../../api/axios';

export default function WebinarManager() {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        google_meet_url: '',
        start_time: ''
    });

    useEffect(() => {
        fetchClasses();
    }, []);

    const fetchClasses = async () => {
        try {
            const response = await api.get('/live-classes');
            setClasses(response.data);
        } catch (error) {
            console.error("Failed to load classes", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this webinar?")) return;
        try {
            setClasses(classes.filter(c => c.id !== id)); // Optimistic UI
            await api.delete(`/live-classes/${id}`);
        } catch (error) {
            alert("Failed to delete");
            fetchClasses(); // Revert on error
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const response = await api.post('/live-classes', formData);
            setClasses([response.data, ...classes]); // Add new class to top
            setShowForm(false);
            setFormData({ title: '', description: '', google_meet_url: '', start_time: '' });
        } catch (error) {
            console.error("Error creating class", error);
            alert("Failed to create class. Check inputs.");
        } finally {
            setSubmitting(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('en-NG', { 
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
        });
    };

    if (loading) return <div className="h-96 flex items-center justify-center"><Loader className="animate-spin text-primary" /></div>;

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Live Webinars</h1>
                    <p className="text-slate-500 text-sm mt-1">Schedule Google Meets for subscribers.</p>
                </div>
                <button 
                    onClick={() => setShowForm(!showForm)}
                    className="bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-violet-800 flex items-center gap-2 font-medium transition-all"
                >
                    {showForm ? <><X size={18} /> Cancel</> : <><Plus size={18} /> Schedule Class</>}
                </button>
            </div>

            {/* --- CREATE FORM --- */}
            {showForm && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8 animate-in slide-in-from-top-4 duration-300">
                    <h3 className="font-bold text-slate-700 mb-4">New Session Details</h3>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-[2]">
                                <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Title</label>
                                <input 
                                    required
                                    type="text" 
                                    placeholder="e.g. Q&A Session: React Hooks"
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.title}
                                    onChange={e => setFormData({...formData, title: e.target.value})}
                                />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Date & Time</label>
                                <input 
                                    required
                                    type="datetime-local" 
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.start_time}
                                    onChange={e => setFormData({...formData, start_time: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Google Meet URL</label>
                            <div className="relative">
                                <Video className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    required
                                    type="url" 
                                    placeholder="https://meet.google.com/abc-defg-hij"
                                    className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.google_meet_url}
                                    onChange={e => setFormData({...formData, google_meet_url: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Description (Optional)</label>
                            <textarea 
                                rows="2"
                                placeholder="What will be covered?"
                                className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20"
                                value={formData.description}
                                onChange={e => setFormData({...formData, description: e.target.value})}
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            disabled={submitting}
                            className="bg-primary text-white py-3 rounded-xl font-bold hover:bg-violet-800 disabled:opacity-50 transition-all mt-2"
                        >
                            {submitting ? 'Scheduling...' : 'Create Live Class'}
                        </button>
                    </form>
                </div>
            )}

            {/* --- LIST --- */}
            <div className="grid gap-4">
                {classes.length > 0 ? (
                    classes.map((cls) => (
                        <div key={cls.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-violet-100 transition-all">
                            
                            <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                                    cls.status === 'live' ? 'bg-red-100 text-red-600 animate-pulse' : 
                                    cls.status === 'ended' ? 'bg-slate-100 text-slate-400' : 'bg-violet-100 text-primary'
                                }`}>
                                    <Video size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800 text-lg">{cls.title}</h3>
                                    <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                        <span className="flex items-center gap-1"><Calendar size={14} /> {formatDate(cls.start_time)}</span>
                                        {cls.status === 'live' && <span className="text-red-600 font-bold text-xs uppercase bg-red-50 px-2 py-0.5 rounded">Live Now</span>}
                                        {cls.status === 'ended' && <span className="text-slate-400 font-bold text-xs uppercase bg-slate-50 px-2 py-0.5 rounded">Ended</span>}
                                    </div>
                                    {cls.meet_link && (
                                        <a href={cls.meet_link} target="_blank" rel="noreferrer" className="text-primary text-sm hover:underline mt-2 inline-flex items-center gap-1">
                                            {cls.meet_link} <ExternalLink size={12} />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <button 
                                onClick={() => handleDelete(cls.id)}
                                className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors self-end md:self-center"
                                title="Delete Class"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                        <Calendar size={48} className="mx-auto text-slate-300 mb-4" />
                        <h3 className="text-lg font-bold text-slate-600">No scheduled webinars</h3>
                        <p className="text-slate-400">Click "Schedule Class" to create one.</p>
                    </div>
                )}
            </div>
        </div>
    );
}