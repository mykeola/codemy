import React, { useState } from 'react'; // <--- MUST IMPORT THIS
import api from '../../api/axios';       // <--- ENSURE PATH IS CORRECT

const CreateWebinar = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        google_meet_url: '',
        start_time: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/live-classes', formData);
            alert("Webinar Scheduled Successfully!");
            // Optional: Clear form
            setFormData({ title: '', description: '', google_meet_url: '', start_time: '' });
        } catch (error) {
            console.error("Webinar creation error:", error);
            alert(error.response?.data?.message || "Check your inputs and try again");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 bg-slate-50 min-h-screen">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Schedule New Live Class</h2>
            
            <form onSubmit={handleSubmit} className="max-w-2xl bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold mb-2">Class Title</label>
                        <input 
                            type="text" 
                            value={formData.title}
                            className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary outline-none"
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Description (Optional)</label>
                        <textarea 
                            value={formData.description}
                            className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary outline-none"
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                            rows="3"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Meet Link (URL)</label>
                        <input 
                            type="url" 
                            value={formData.google_meet_url}
                            placeholder="https://met.google.com/..."
                            className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary outline-none"
                            onChange={(e) => setFormData({...formData, google_meet_url: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Start Date & Time</label>
                        <input 
                            type="datetime-local" 
                            value={formData.start_time}
                            className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary outline-none"
                            onChange={(e) => setFormData({...formData, start_time: e.target.value})}
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition disabled:bg-indigo-300"
                    >
                        {loading ? "Scheduling..." : "Schedule Webinar"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateWebinar;