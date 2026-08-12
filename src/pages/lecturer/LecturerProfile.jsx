import { useState, useEffect } from 'react';
import { User, Globe, Linkedin, Twitter, Save, Phone, Plus, Trash2, Award, FileText, Camera } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const LecturerProfile = () => {
    const { user, refreshUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    // Image State
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);

    // Initial State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        bio: '',
        phone: '',
        linkedin: '',
        twitter: '',
        website: '',
        publications: [],
        certifications: []
    });

    useEffect(() => {
        if (user) {
            const parseJSON = (data) => {
                try {
                    return typeof data === 'string' ? JSON.parse(data) : (data || []);
                } catch (e) {
                    return [];
                }
            };

            const socials = typeof user.social_links === 'string' 
                ? JSON.parse(user.social_links || '{}') 
                : (user.social_links || {});

            setFormData({
                name: user.name || '',
                email: user.email || '',
                bio: user.bio || '',
                phone: user.phone || '',
                linkedin: socials.linkedin || '',
                twitter: socials.twitter || '',
                website: socials.website || '',
                publications: parseJSON(user.publications),
                certifications: parseJSON(user.certifications)
            });

            // Set initial avatar
            setAvatarPreview(user.avatar || null);
        }
    }, [user]);

    // --- Image Handler ---
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            if (!validTypes.includes(file.type)) {
                setError("Image format not supported. Upload PNG or JPG.");
                e.target.value = '';
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                setError("Profile picture is larger than 2MB.");
                e.target.value = '';
                return;
            }
            setError(null);
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file)); // Show immediate preview
        }
    };

    // --- Dynamic Field Handlers ---
    const handleArrayChange = (section, index, field, value) => {
        const updated = [...formData[section]];
        updated[index][field] = value;
        setFormData({ ...formData, [section]: updated });
    };

    const addItem = (section, template) => {
        setFormData({ ...formData, [section]: [...formData[section], template] });
    };

    const removeItem = (section, index) => {
        const updated = formData[section].filter((_, i) => i !== index);
        setFormData({ ...formData, [section]: updated });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // 🚨 Use FormData for File Uploads
            const data = new FormData();
            data.append('name', formData.name);
            data.append('bio', formData.bio);
            data.append('phone', formData.phone);
            
            // Complex objects must be stringified when using FormData
            data.append('social_links', JSON.stringify({
                linkedin: formData.linkedin,
                twitter: formData.twitter,
                website: formData.website
            }));
            data.append('publications', JSON.stringify(formData.publications));
            data.append('certifications', JSON.stringify(formData.certifications));

            // Append File if selected
            if (avatarFile instanceof File) {
                data.append('avatar', avatarFile);
            }

            // Note: Axios automatically sets 'Content-Type': 'multipart/form-data' when using FormData
            await api.post(`/lecturer/profile`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            
            await refreshUser(); // Sync Context to update sidebar image
            // alert("Profile updated successfully!");
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Failed to update profile. Please try again.");
            // alert("Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-800 mb-6 px-2">Edit Profile</h1>

            <div className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between">
                        <span>{error}</span>
                        <button type="button" onClick={() => setError(null)} className="text-red-500 hover:text-red-700">×</button>
                    </div>
                )}
                
                {/* Header Info & Image Upload */}
                <div className="flex flex-col md:flex-row items-center gap-6 mb-10 border-b border-slate-100 pb-8">
                    
                    {/* Image Circle */}
                    <div className="relative group shrink-0">
                        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-slate-50 bg-slate-50 flex items-center justify-center shadow-inner">
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User size={48} className="text-slate-300" />
                            )}
                        </div>
                        
                        {/* Upload Button Overlay */}
                        <label htmlFor="avatar-upload" className="absolute bottom-1 right-1 bg-primary text-white p-2.5 rounded-full cursor-pointer hover:bg-violet-700 transition shadow-lg border-2 border-white ring-2 ring-transparent hover:ring-violet-100">
                            <Camera size={18} />
                        </label>
                        <input 
                            id="avatar-upload" 
                            type="file" 
                            accept="image/*" 
                            onChange={handleImageChange} 
                            className="hidden" 
                        />
                    </div>

                    <div className="text-center md:text-left">
                        <h2 className="font-black text-2xl text-slate-800 tracking-tight">{formData.name}</h2>
                        <p className="text-slate-500 font-medium mb-3">{formData.email}</p>
                        <span className="text-[10px] uppercase tracking-widest bg-violet-100 text-violet-700 px-3 py-1.5 rounded-full font-black">
                            Lecturer Account
                        </span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                    
                    {/* 1. Basic Bio */}
                    <div className="space-y-3">
                        <label className="block text-sm font-black text-slate-700 uppercase tracking-widest">Biography</label>
                        <textarea 
                            rows="4"
                            className="w-full p-4 border border-slate-200 rounded-xl focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500 outline-none transition-all"
                            placeholder="Tell students about your expertise..."
                            value={formData.bio}
                            onChange={(e) => setFormData({...formData, bio: e.target.value})}
                        />
                    </div>

                    {/* 2. Contact & Socials */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                            <Globe size={18} className="text-primary" /> Online Presence
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative group">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-12 p-3 bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl outline-none transition-all" 
                                    placeholder="WhatsApp Phone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>
                            <div className="relative group">
                                <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-12 p-3 bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl outline-none transition-all" 
                                    placeholder="LinkedIn URL"
                                    value={formData.linkedin}
                                    onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                                />
                            </div>
                            <div className="relative group">
                                <Twitter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-12 p-3 bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl outline-none transition-all" 
                                    placeholder="Twitter URL"
                                    value={formData.twitter}
                                    onChange={(e) => setFormData({...formData, twitter: e.target.value})}
                                />
                            </div>
                            <div className="relative group">
                                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-12 p-3 bg-slate-50 border border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-xl outline-none transition-all" 
                                    placeholder="Personal Website"
                                    value={formData.website}
                                    onChange={(e) => setFormData({...formData, website: e.target.value})}
                                />
                            </div>
                        </div>
                    </div>

                    {/* 3. Publications Section */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                                <FileText size={18} className="text-primary" /> Publications
                            </h3>
                            <button type="button" onClick={() => addItem('publications', { title: '', link: '', year: '' })} className="px-3 py-1.5 bg-white text-primary text-xs font-black rounded-lg border border-slate-200 hover:border-primary hover:shadow-sm transition-all flex items-center gap-1">
                                <Plus size={14} /> Add New
                            </button>
                        </div>
                        <div className="space-y-4">
                            {formData.publications.map((pub, index) => (
                                <div key={index} className="flex flex-col sm:flex-row gap-3 p-4 bg-white border border-slate-100 rounded-xl relative shadow-sm">
                                    <div className="flex-1 space-y-3">
                                        <input 
                                            type="text" 
                                            placeholder="Article Title"
                                            className="w-full p-2.5 border border-slate-200 rounded-lg text-sm"
                                            value={pub.title}
                                            onChange={(e) => handleArrayChange('publications', index, 'title', e.target.value)}
                                        />
                                        <div className="flex gap-3">
                                            <input 
                                                type="text" 
                                                placeholder="Link"
                                                className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm"
                                                value={pub.link}
                                                onChange={(e) => handleArrayChange('publications', index, 'link', e.target.value)}
                                            />
                                            <input 
                                                type="text" 
                                                placeholder="Year"
                                                className="w-24 p-2.5 border border-slate-200 rounded-lg text-sm"
                                                value={pub.year}
                                                onChange={(e) => handleArrayChange('publications', index, 'year', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <button type="button" onClick={() => removeItem('publications', index)} className="self-end sm:self-center p-2.5 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                            {formData.publications.length === 0 && <div className="text-center py-6 text-slate-400 text-sm italic border-2 border-dashed border-slate-100 rounded-xl">No publications added yet.</div>}
                        </div>
                    </div>

                    {/* 4. Certifications Section */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                                <Award size={18} className="text-primary" /> Certifications
                            </h3>
                            <button type="button" onClick={() => addItem('certifications', { title: '', issuer: '', year: '' })} className="px-3 py-1.5 bg-white text-primary text-xs font-black rounded-lg border border-slate-200 hover:border-primary hover:shadow-sm transition-all flex items-center gap-1">
                                <Plus size={14} /> Add New
                            </button>
                        </div>
                        <div className="space-y-4">
                            {formData.certifications.map((cert, index) => (
                                <div key={index} className="flex flex-col sm:flex-row gap-3 p-4 bg-white border border-slate-100 rounded-xl relative shadow-sm">
                                    <div className="flex-1 space-y-3">
                                        <input 
                                            type="text" 
                                            placeholder="Certification Name"
                                            className="w-full p-2.5 border border-slate-200 rounded-lg text-sm"
                                            value={cert.title}
                                            onChange={(e) => handleArrayChange('certifications', index, 'title', e.target.value)}
                                        />
                                        <div className="flex gap-3">
                                            <input 
                                                type="text" 
                                                placeholder="Issuer"
                                                className="flex-1 p-2.5 border border-slate-200 rounded-lg text-sm"
                                                value={cert.issuer}
                                                onChange={(e) => handleArrayChange('certifications', index, 'issuer', e.target.value)}
                                            />
                                            <input 
                                                type="text" 
                                                placeholder="Year"
                                                className="w-24 p-2.5 border border-slate-200 rounded-lg text-sm"
                                                value={cert.year}
                                                onChange={(e) => handleArrayChange('certifications', index, 'year', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <button type="button" onClick={() => removeItem('certifications', index)} className="self-end sm:self-center p-2.5 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                            {formData.certifications.length === 0 && <div className="text-center py-6 text-slate-400 text-sm italic border-2 border-dashed border-slate-100 rounded-xl">No certifications added yet.</div>}
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-primary transition shadow-xl shadow-slate-200 flex justify-center items-center gap-3 disabled:opacity-50"
                    >
                        <Save size={20} /> {loading ? 'Saving Profile...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LecturerProfile;