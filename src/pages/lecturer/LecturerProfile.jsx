
// import { useState, useEffect } from 'react';
// import { User, Globe, Linkedin, Twitter, Save, Phone, Plus, Trash2, Award, FileText } from 'lucide-react';
// import api from '../../api/axios';
// import { useAuth } from '../../context/AuthContext';

// const LecturerProfile = () => {
//     const { user, refreshUser } = useAuth();
//     const [loading, setLoading] = useState(false);
    
//     // Initial State
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         bio: '',
//         phone: '',
//         // Socials
//         linkedin: '',
//         twitter: '',
//         website: '',
//         // Arrays for dynamic sections
//         publications: [],
//         certifications: []
//     });

//     useEffect(() => {
//         if (user) {
//             // Safe JSON Parsing helper
//             const parseJSON = (data) => {
//                 try {
//                     return typeof data === 'string' ? JSON.parse(data) : (data || []);
//                 } catch (e) {
//                     return [];
//                 }
//             };

//             const socials = typeof user.social_links === 'string' 
//                 ? JSON.parse(user.social_links || '{}') 
//                 : (user.social_links || {});

//             setFormData({
//                 name: user.name || '',
//                 email: user.email || '',
//                 bio: user.bio || '',
//                 phone: user.phone || '', // Using root phone column
//                 linkedin: socials.linkedin || '',
//                 twitter: socials.twitter || '',
//                 website: socials.website || '',
//                 publications: parseJSON(user.publications),
//                 certifications: parseJSON(user.certifications)
//             });
//         }
//     }, [user]);

//     // --- Dynamic Field Handlers ---
//     const handleArrayChange = (section, index, field, value) => {
//         const updated = [...formData[section]];
//         updated[index][field] = value;
//         setFormData({ ...formData, [section]: updated });
//     };

//     const addItem = (section, template) => {
//         setFormData({ ...formData, [section]: [...formData[section], template] });
//     };

//     const removeItem = (section, index) => {
//         const updated = formData[section].filter((_, i) => i !== index);
//         setFormData({ ...formData, [section]: updated });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         try {
//             const payload = {
//                 name: formData.name,
//                 bio: formData.bio,
//                 phone: formData.phone, // Direct column
//                 social_links: {
//                     linkedin: formData.linkedin,
//                     twitter: formData.twitter,
//                     website: formData.website
//                 },
//                 // Send arrays as JSON data
//                 publications: formData.publications,
//                 certifications: formData.certifications
//             };

//             await api.post(`/lecturer/profile`, payload);
//             await refreshUser(); // Sync Context
//             alert("Profile updated successfully!");
//         } catch (error) {
//             console.error(error);
//             alert("Failed to update profile.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="p-8 max-w-4xl mx-auto">
//             <h1 className="text-2xl font-bold text-slate-800 mb-6">Edit Profile</h1>

//             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                
//                 {/* Header Info */}
//                 <div className="flex items-center gap-4 mb-8 border-b border-slate-100 pb-6">
//                     <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center text-violet-900">
//                         <User size={32} />
//                     </div>
//                     <div>
//                         <h2 className="font-bold text-lg">{formData.name}</h2>
//                         <p className="text-slate-500">{formData.email}</p>
//                     </div>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-8">
                    
//                     {/* 1. Basic Bio */}
//                     <div>
//                         <label className="block text-sm font-bold text-slate-700 mb-2">Biography</label>
//                         <textarea 
//                             rows="4"
//                             className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-violet-500"
//                             placeholder="Tell students about your expertise..."
//                             value={formData.bio}
//                             onChange={(e) => setFormData({...formData, bio: e.target.value})}
//                         />
//                     </div>

//                     {/* 2. Contact & Socials */}
//                     <div>
//                         <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
//                             <Globe size={16} /> Online Presence
//                         </h3>
//                         <div className="grid md:grid-cols-2 gap-4">
//                             <div className="relative">
//                                 <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                                 <input 
//                                     type="text" 
//                                     className="w-full pl-10 p-2 border rounded-lg" 
//                                     placeholder="WhatsApp (e.g. 23480...)"
//                                     value={formData.phone}
//                                     onChange={(e) => setFormData({...formData, phone: e.target.value})}
//                                 />
//                             </div>
//                             <div className="relative">
//                                 <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                                 <input 
//                                     type="text" 
//                                     className="w-full pl-10 p-2 border rounded-lg" 
//                                     placeholder="LinkedIn URL"
//                                     value={formData.linkedin}
//                                     onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
//                                 />
//                             </div>
//                             <div className="relative">
//                                 <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                                 <input 
//                                     type="text" 
//                                     className="w-full pl-10 p-2 border rounded-lg" 
//                                     placeholder="Twitter URL"
//                                     value={formData.twitter}
//                                     onChange={(e) => setFormData({...formData, twitter: e.target.value})}
//                                 />
//                             </div>
//                             <div className="relative">
//                                 <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                                 <input 
//                                     type="text" 
//                                     className="w-full pl-10 p-2 border rounded-lg" 
//                                     placeholder="Personal Website"
//                                     value={formData.website}
//                                     onChange={(e) => setFormData({...formData, website: e.target.value})}
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     {/* 3. Publications Section */}
//                     <div>
//                         <div className="flex justify-between items-center mb-4">
//                             <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
//                                 <FileText size={16} /> Publications
//                             </h3>
//                             <button type="button" onClick={() => addItem('publications', { title: '', link: '', year: '' })} className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
//                                 <Plus size={14} /> Add New
//                             </button>
//                         </div>
//                         <div className="space-y-3">
//                             {formData.publications.map((pub, index) => (
//                                 <div key={index} className="flex gap-2 items-start">
//                                     <input 
//                                         type="text" 
//                                         placeholder="Article Title"
//                                         className="flex-1 p-2 border rounded-lg text-sm"
//                                         value={pub.title}
//                                         onChange={(e) => handleArrayChange('publications', index, 'title', e.target.value)}
//                                     />
//                                     <input 
//                                         type="text" 
//                                         placeholder="Link (Optional)"
//                                         className="flex-1 p-2 border rounded-lg text-sm"
//                                         value={pub.link}
//                                         onChange={(e) => handleArrayChange('publications', index, 'link', e.target.value)}
//                                     />
//                                     <input 
//                                         type="text" 
//                                         placeholder="Year"
//                                         className="w-20 p-2 border rounded-lg text-sm"
//                                         value={pub.year}
//                                         onChange={(e) => handleArrayChange('publications', index, 'year', e.target.value)}
//                                     />
//                                     <button type="button" onClick={() => removeItem('publications', index)} className="p-2 text-red-400 hover:text-red-600">
//                                         <Trash2 size={16} />
//                                     </button>
//                                 </div>
//                             ))}
//                             {formData.publications.length === 0 && <p className="text-xs text-slate-400 italic">No publications added.</p>}
//                         </div>
//                     </div>

//                     {/* 4. Certifications Section */}
//                     <div>
//                         <div className="flex justify-between items-center mb-4">
//                             <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
//                                 <Award size={16} /> Certifications
//                             </h3>
//                             <button type="button" onClick={() => addItem('certifications', { title: '', issuer: '', year: '' })} className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
//                                 <Plus size={14} /> Add New
//                             </button>
//                         </div>
//                         <div className="space-y-3">
//                             {formData.certifications.map((cert, index) => (
//                                 <div key={index} className="flex gap-2 items-start">
//                                     <input 
//                                         type="text" 
//                                         placeholder="Certification Name"
//                                         className="flex-1 p-2 border rounded-lg text-sm"
//                                         value={cert.title}
//                                         onChange={(e) => handleArrayChange('certifications', index, 'title', e.target.value)}
//                                     />
//                                     <input 
//                                         type="text" 
//                                         placeholder="Issuer (e.g. Google)"
//                                         className="flex-1 p-2 border rounded-lg text-sm"
//                                         value={cert.issuer}
//                                         onChange={(e) => handleArrayChange('certifications', index, 'issuer', e.target.value)}
//                                     />
//                                     <input 
//                                         type="text" 
//                                         placeholder="Year"
//                                         className="w-20 p-2 border rounded-lg text-sm"
//                                         value={cert.year}
//                                         onChange={(e) => handleArrayChange('certifications', index, 'year', e.target.value)}
//                                     />
//                                     <button type="button" onClick={() => removeItem('certifications', index)} className="p-2 text-red-400 hover:text-red-600">
//                                         <Trash2 size={16} />
//                                     </button>
//                                 </div>
//                             ))}
//                             {formData.certifications.length === 0 && <p className="text-xs text-slate-400 italic">No certifications added.</p>}
//                         </div>
//                     </div>

//                     <button 
//                         type="submit" 
//                         disabled={loading}
//                         className="w-full bg-violet-900 text-white font-bold py-4 rounded-xl hover:bg-violet-800 transition shadow-lg shadow-violet-200 flex justify-center items-center gap-2"
//                     >
//                         <Save size={20} /> {loading ? 'Saving Profile...' : 'Save Changes'}
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default LecturerProfile;

import { useState, useEffect } from 'react';
import { User, Globe, Linkedin, Twitter, Save, Phone, Plus, Trash2, Award, FileText, Camera } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const LecturerProfile = () => {
    const { user, refreshUser } = useAuth();
    const [loading, setLoading] = useState(false);
    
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
            alert("Profile updated successfully!");
        } catch (error) {
            console.error(error);
            alert("Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-800 mb-6">Edit Profile</h1>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                
                {/* Header Info & Image Upload */}
                <div className="flex flex-col md:flex-row items-center gap-6 mb-8 border-b border-slate-100 pb-6">
                    
                    {/* Image Circle */}
                    <div className="relative group">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-100 bg-slate-50 flex items-center justify-center">
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User size={40} className="text-slate-300" />
                            )}
                        </div>
                        
                        {/* Upload Button Overlay */}
                        <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-violet-700 transition shadow-sm border-2 border-white">
                            <Camera size={16} />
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
                        <h2 className="font-bold text-xl text-slate-800">{formData.name}</h2>
                        <p className="text-slate-500 text-sm mb-2">{formData.email}</p>
                        <span className="text-xs bg-violet-50 text-violet-700 px-3 py-1 rounded-full font-medium">
                            Lecturer Account
                        </span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* 1. Basic Bio */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Biography</label>
                        <textarea 
                            rows="4"
                            className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-violet-500"
                            placeholder="Tell students about your expertise..."
                            value={formData.bio}
                            onChange={(e) => setFormData({...formData, bio: e.target.value})}
                        />
                    </div>

                    {/* 2. Contact & Socials */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Globe size={16} /> Online Presence
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-10 p-2 border rounded-lg" 
                                    placeholder="WhatsApp (e.g. 23480...)"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>
                            <div className="relative">
                                <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-10 p-2 border rounded-lg" 
                                    placeholder="LinkedIn URL"
                                    value={formData.linkedin}
                                    onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                                />
                            </div>
                            <div className="relative">
                                <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-10 p-2 border rounded-lg" 
                                    placeholder="Twitter URL"
                                    value={formData.twitter}
                                    onChange={(e) => setFormData({...formData, twitter: e.target.value})}
                                />
                            </div>
                            <div className="relative">
                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input 
                                    type="text" 
                                    className="w-full pl-10 p-2 border rounded-lg" 
                                    placeholder="Personal Website"
                                    value={formData.website}
                                    onChange={(e) => setFormData({...formData, website: e.target.value})}
                                />
                            </div>
                        </div>
                    </div>

                    {/* 3. Publications Section */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                <FileText size={16} /> Publications
                            </h3>
                            <button type="button" onClick={() => addItem('publications', { title: '', link: '', year: '' })} className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
                                <Plus size={14} /> Add New
                            </button>
                        </div>
                        <div className="space-y-3">
                            {formData.publications.map((pub, index) => (
                                <div key={index} className="flex gap-2 items-start">
                                    <input 
                                        type="text" 
                                        placeholder="Article Title"
                                        className="flex-1 p-2 border rounded-lg text-sm"
                                        value={pub.title}
                                        onChange={(e) => handleArrayChange('publications', index, 'title', e.target.value)}
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Link (Optional)"
                                        className="flex-1 p-2 border rounded-lg text-sm"
                                        value={pub.link}
                                        onChange={(e) => handleArrayChange('publications', index, 'link', e.target.value)}
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Year"
                                        className="w-20 p-2 border rounded-lg text-sm"
                                        value={pub.year}
                                        onChange={(e) => handleArrayChange('publications', index, 'year', e.target.value)}
                                    />
                                    <button type="button" onClick={() => removeItem('publications', index)} className="p-2 text-red-400 hover:text-red-600">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                            {formData.publications.length === 0 && <p className="text-xs text-slate-400 italic">No publications added.</p>}
                        </div>
                    </div>

                    {/* 4. Certifications Section */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                <Award size={16} /> Certifications
                            </h3>
                            <button type="button" onClick={() => addItem('certifications', { title: '', issuer: '', year: '' })} className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
                                <Plus size={14} /> Add New
                            </button>
                        </div>
                        <div className="space-y-3">
                            {formData.certifications.map((cert, index) => (
                                <div key={index} className="flex gap-2 items-start">
                                    <input 
                                        type="text" 
                                        placeholder="Certification Name"
                                        className="flex-1 p-2 border rounded-lg text-sm"
                                        value={cert.title}
                                        onChange={(e) => handleArrayChange('certifications', index, 'title', e.target.value)}
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Issuer (e.g. Google)"
                                        className="flex-1 p-2 border rounded-lg text-sm"
                                        value={cert.issuer}
                                        onChange={(e) => handleArrayChange('certifications', index, 'issuer', e.target.value)}
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Year"
                                        className="w-20 p-2 border rounded-lg text-sm"
                                        value={cert.year}
                                        onChange={(e) => handleArrayChange('certifications', index, 'year', e.target.value)}
                                    />
                                    <button type="button" onClick={() => removeItem('certifications', index)} className="p-2 text-red-400 hover:text-red-600">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                            {formData.certifications.length === 0 && <p className="text-xs text-slate-400 italic">No certifications added.</p>}
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-violet-900 text-white font-bold py-4 rounded-xl hover:bg-violet-800 transition shadow-lg shadow-violet-200 flex justify-center items-center gap-2"
                    >
                        <Save size={20} /> {loading ? 'Saving Profile...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LecturerProfile;