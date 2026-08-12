// import { useState, useEffect } from 'react';
// import { User, Mail, Calendar, Shield, CreditCard, LogOut, Loader, Lock, CheckCircle, AlertCircle } from 'lucide-react';
// import api from '../../api/axios';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';

// const Profile = () => {
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const navigate = useNavigate();

//     // --- PASSWORD FORM STATE ---
//     const [passData, setPassData] = useState({
//         current_password: '',
//         password: '',
//         password_confirmation: ''
//     });
//     const [passMessage, setPassMessage] = useState({ type: '', text: '' });
//     const [passLoading, setPassLoading] = useState(false);

//     // 1. Fetch User Data
//     useEffect(() => {
//         const fetchUserProfile = async () => {
//             try {
//                 const response = await api.get('/user');
//                 setUser(response.data);
//             } catch (error) {
//                 console.error("Failed to load profile:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchUserProfile();
//     }, []);

//     // 2. Handle Logout
//     const handleLogout = async () => {
//         try {
//             await api.post('/logout'); 
//             localStorage.removeItem('token');
//             navigate('/login');
//         } catch (error) {
//             console.error("Logout failed:", error);
//             localStorage.removeItem('token');
//             navigate('/login');
//         }
//     };

//     // 3. Handle Password Change
//     const handlePasswordChange = async (e) => {
//         e.preventDefault();
//         setPassLoading(true);
//         setPassMessage({ type: '', text: '' });

//         try {
//             // This assumes a standard Laravel route. 
//             // If this 404s, we might need to add Route::put('/user/password', ...) to your api.php
//             await api.put('/user/password', passData);
            
//             setPassMessage({ type: 'success', text: 'Password updated successfully.' });
//             setPassData({ current_password: '', password: '', password_confirmation: '' }); // Reset form
//         } catch (error) {
//             const msg = error.response?.data?.message || 'Failed to update password. Check your current password.';
//             setPassMessage({ type: 'error', text: msg });
//         } finally {
//             setPassLoading(false);
//         }
//     };

//     if (loading) {
//         return (
//             <div className="h-96 flex items-center justify-center">
//                 <Loader className="animate-spin text-primary" size={32} />
//             </div>
//         );
//     }

//     if (!user) return <div className="p-6 text-red-500">Failed to load user data.</div>;

//     const formatDate = (dateString) => {
//         return new Date(dateString).toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric'
//         });
//     };

//     return (
//         <div className="p-6 max-w-4xl mx-auto">
//             <div className="mb-8">
//                 <h1 className="text-2xl font-bold text-dark">My Profile</h1>
//                 <p className="text-slate-500">Manage your account settings and security.</p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
//                 {/* --- LEFT COLUMN: Profile Card --- */}
//                 <div className="md:col-span-1">
//                     <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 text-center">
//                         <div className="w-24 h-24 bg-violet-100 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold border-4 border-white shadow-sm">
//                             {user.name.charAt(0).toUpperCase()}
//                         </div>
//                         <h2 className="text-xl font-bold text-dark">{user.name}</h2>
//                         <p className="text-slate-500 text-sm mb-4">{user.email}</p>
                        
//                         <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
//                             <Shield size={12} className="mr-1" />
//                             {user.role ? user.role.toUpperCase() : 'STUDENT'}
//                         </div>
//                     </div>

//                     {/* Actions */}
//                     <div className="mt-6">
//                         <button 
//                             onClick={handleLogout}
//                             className="w-full flex items-center justify-center space-x-2 bg-red-50 text-red-600 py-3 rounded-lg hover:bg-red-100 transition font-medium border border-red-100"
//                         >
//                             <LogOut size={18} />
//                             <span>Sign Out</span>
//                         </button>
//                     </div>
//                 </div>

//                 {/* --- RIGHT COLUMN: Details --- */}
//                 <div className="md:col-span-2 space-y-6">
                    
//                     {/* 1. Personal Information */}
//                     <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
//                         <h3 className="font-bold text-dark mb-4 border-b border-slate-50 pb-2 flex items-center">
//                             <User size={18} className="mr-2 text-primary" /> Personal Information
//                         </h3>
                        
//                         <div className="space-y-4">
//                             <div>
//                                 <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Full Name</label>
//                                 <div className="text-slate-700 bg-slate-50 p-3 rounded-lg font-medium">
//                                     {user.name}
//                                 </div>
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Address</label>
//                                 <div className="text-slate-700 bg-slate-50 p-3 rounded-lg font-medium">
//                                     {user.email}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* 2. Subscription Status */}
//                     <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
//                         <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-2">
//                             <h3 className="font-bold text-dark flex items-center">
//                                 <CreditCard size={18} className="mr-2 text-primary" /> Subscription
//                             </h3>
//                             {user.is_subscriber ? (
//                                 <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">ACTIVE</span>
//                             ) : (
//                                 <span className="bg-slate-100 text-slate-500 text-xs font-bold px-2 py-1 rounded">FREE PLAN</span>
//                             )}
//                         </div>

//                         <div className="flex items-start">
//                             <div className={`p-3 rounded-lg mr-4 ${user.is_subscriber ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
//                                 <CreditCard size={24} />
//                             </div>
//                             <div>
//                                 <p className="text-dark font-medium">
//                                     {user.is_subscriber ? 'Premium Access' : 'Basic Access'}
//                                 </p>
//                                 <p className="text-sm text-slate-500 mt-1">
//                                     {user.is_subscriber 
//                                         ? `Your subscription is active.`
//                                         : 'Upgrade to unlock all premium courses.'
//                                     }
//                                 </p>
//                                 {user.subscription_expires_at && (
//                                     <p className="text-xs text-emerald-600 mt-2 font-medium">
//                                         Valid until: {formatDate(user.subscription_expires_at)}
//                                     </p>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* 3. Security (Change Password) */}
//                     <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
//                         <h3 className="font-bold text-dark mb-4 border-b border-slate-50 pb-2 flex items-center">
//                             <Lock size={18} className="mr-2 text-primary" /> Security
//                         </h3>

//                         {passMessage.text && (
//                             <div className={`mb-4 p-3 rounded-lg text-sm flex items-start ${
//                                 passMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
//                             }`}>
//                                 {passMessage.type === 'success' ? <CheckCircle size={16} className="mr-2 mt-0.5" /> : <AlertCircle size={16} className="mr-2 mt-0.5" />}
//                                 {passMessage.text}
//                             </div>
//                         )}

//                         <form onSubmit={handlePasswordChange} className="space-y-4">
//                             <div>
//                                 <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Current Password</label>
//                                 <input 
//                                     type="password"
//                                     required
//                                     className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
//                                     value={passData.current_password}
//                                     onChange={(e) => setPassData({...passData, current_password: e.target.value})}
//                                 />
//                             </div>
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                 <div>
//                                     <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Password</label>
//                                     <input 
//                                         type="password"
//                                         required
//                                         className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
//                                         value={passData.password}
//                                         onChange={(e) => setPassData({...passData, password: e.target.value})}
//                                     />
//                                 </div>
//                                 <div>
//                                     <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Confirm New Password</label>
//                                     <input 
//                                         type="password"
//                                         required
//                                         className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
//                                         value={passData.password_confirmation}
//                                         onChange={(e) => setPassData({...passData, password_confirmation: e.target.value})}
//                                     />
//                                 </div>
//                             </div>
//                             <div className="text-right pt-2">
//                                 <button 
//                                     type="submit" 
//                                     disabled={passLoading}
//                                     className="bg-primary text-white font-bold py-2.5 px-6 rounded-lg hover:bg-violet-700 transition disabled:opacity-50"
//                                 >
//                                     {passLoading ? 'Updating...' : 'Update Password'}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Profile;

import { useState, useEffect } from 'react';
import { User, Mail, Shield, CreditCard, LogOut, Loader, Lock, CheckCircle, AlertCircle, Camera, Save } from 'lucide-react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // Import context to refresh global user state

const Profile = () => {
    const { user, logout, refreshUser } = useAuth(); // Get refreshUser to update Navbar immediately
    const navigate = useNavigate();
    
    const [loading, setLoading] = useState(false); // Initial load is handled by AuthContext usually, but kept local for safety

    // --- PROFILE EDIT STATE ---
    const [profileData, setProfileData] = useState({ name: '' });
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [profileLoading, setProfileLoading] = useState(false);
    const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

    // --- PASSWORD FORM STATE ---
    const [passData, setPassData] = useState({
        current_password: '',
        password: '',
        password_confirmation: ''
    });
    const [passMessage, setPassMessage] = useState({ type: '', text: '' });
    const [passLoading, setPassLoading] = useState(false);

    // 1. Sync Local State with Auth User Data
    useEffect(() => {
        if (user) {
            setProfileData({ name: user.name || '' });
            // If user has an avatar, set it as preview, otherwise null
            setAvatarPreview(user.avatar || null); 
        }
    }, [user]);

    // 2. Handle Image Selection & Preview
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
            if (!validTypes.includes(file.type)) {
                setProfileMessage({ type: 'error', text: "Image format not supported. Upload PNG or JPG." });
                e.target.value = '';
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                setProfileMessage({ type: 'error', text: "Profile picture is larger than 2MB max allowed size." });
                e.target.value = '';
                return;
            }
            setProfileMessage({ type: '', text: '' });
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file)); // Create local preview URL
        }
    };

    // 3. Handle Profile Update (Name & Avatar)
    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setProfileLoading(true);
        setProfileMessage({ type: '', text: '' });

        try {
            const formData = new FormData();
            formData.append('name', profileData.name);
            
            // Only append avatar if a new file was selected
            if (avatarFile) {
                formData.append('avatar', avatarFile);
            }

            // NOTE: Ensure your backend route handles POST with multipart/form-data
            await api.post('/student/profile-update', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            await refreshUser(); // Update the global user context (Navbar image, etc.)
            setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (error) {
            console.error("Profile update failed:", error);
            setProfileMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update profile.' });
        } finally {
            setProfileLoading(false);
        }
    };

    // 4. Handle Password Change
    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setPassLoading(true);
        setPassMessage({ type: '', text: '' });

        try {
            await api.put('/user/password', passData);
            setPassMessage({ type: 'success', text: 'Password updated successfully.' });
            setPassData({ current_password: '', password: '', password_confirmation: '' }); 
        } catch (error) {
            const msg = error.response?.data?.message || 'Failed to update password.';
            setPassMessage({ type: 'error', text: msg });
        } finally {
            setPassLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await api.post('/logout');
            logout(); // Use context logout
            navigate('/login');
        } catch (error) {
            logout();
            navigate('/login');
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    if (!user) return <div className="h-96 flex items-center justify-center"><Loader className="animate-spin text-primary" size={32} /></div>;

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-dark">My Profile</h1>
                <p className="text-slate-500">Manage your account settings and security.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* --- LEFT COLUMN: Profile Card & Avatar Edit --- */}
                <div className="md:col-span-1">
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 text-center">
                        
                        {/* Avatar Image Wrapper */}
                        <div className="relative inline-block mx-auto mb-4 group">
                            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-50 shadow-sm bg-slate-100 flex items-center justify-center">
                                {avatarPreview ? (
                                    <img src={avatarPreview} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl font-bold text-slate-400">{user.name.charAt(0).toUpperCase()}</span>
                                )}
                            </div>
                            
                            {/* Camera Icon Overlay */}
                            <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-violet-700 transition shadow-md border-2 border-white">
                                <Camera size={16} />
                            </label>
                            <input 
                                id="avatar-upload" 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={handleImageChange}
                            />
                        </div>

                        <h2 className="text-xl font-bold text-dark truncate">{user.name}</h2>
                        <p className="text-slate-500 text-sm mb-4 truncate">{user.email}</p>
                        
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                            <Shield size={12} className="mr-1" />
                            {user.role ? user.role.toUpperCase() : 'STUDENT'}
                        </div>
                    </div>

                    <div className="mt-6">
                        <button 
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center space-x-2 bg-red-50 text-red-600 py-3 rounded-lg hover:bg-red-100 transition font-medium border border-red-100"
                        >
                            <LogOut size={18} />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>

                {/* --- RIGHT COLUMN: Forms --- */}
                <div className="md:col-span-2 space-y-6">
                    
                    {/* 1. Edit Profile Form */}
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                        <h3 className="font-bold text-dark mb-4 border-b border-slate-50 pb-2 flex items-center">
                            <User size={18} className="mr-2 text-primary" /> Personal Information
                        </h3>

                        {profileMessage.text && (
                            <div className={`mb-4 p-3 rounded-lg text-sm flex items-center ${
                                profileMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                            }`}>
                                {profileMessage.type === 'success' ? <CheckCircle size={16} className="mr-2" /> : <AlertCircle size={16} className="mr-2" />}
                                {profileMessage.text}
                            </div>
                        )}

                        <form onSubmit={handleProfileUpdate} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    className="w-full p-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary transition outline-none"
                                    value={profileData.name}
                                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Address</label>
                                <div className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 cursor-not-allowed flex justify-between items-center">
                                    <span>{user.email}</span>
                                    <Lock size={14} />
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">Email cannot be changed.</p>
                            </div>

                            <div className="text-right">
                                <button 
                                    type="submit" 
                                    disabled={profileLoading}
                                    className="bg-primary text-white font-bold py-2.5 px-6 rounded-lg hover:bg-violet-700 transition disabled:opacity-50 flex items-center justify-center ml-auto"
                                >
                                    {profileLoading ? <Loader size={18} className="animate-spin" /> : <><Save size={18} className="mr-2"/> Save Changes</>}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* 2. Subscription Status (Read Only) */}
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                        <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-2">
                            <h3 className="font-bold text-dark flex items-center">
                                <CreditCard size={18} className="mr-2 text-primary" /> Subscription
                            </h3>
                            {user.is_subscriber ? (
                                <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">ACTIVE</span>
                            ) : (
                                <span className="bg-slate-100 text-slate-500 text-xs font-bold px-2 py-1 rounded">FREE PLAN</span>
                            )}
                        </div>

                        <div className="flex items-start justify-between">
                            <div className="flex items-start">
                                <div className={`p-3 rounded-lg mr-4 ${user.is_subscriber ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                                    <CreditCard size={24} />
                                </div>
                                <div>
                                    <p className="text-dark font-bold text-lg">
                                        {user.is_subscriber 
                                            ? `${user.subscription_plan === 'yearly' ? 'Yearly' : 'Monthly'} Premium` 
                                            : 'Basic Free Plan'}
                                    </p>
                                    <p className="text-sm text-slate-500 mt-1">
                                        {user.is_subscriber 
                                            ? `Enjoy unlimited access to all courses.` 
                                            : 'Upgrade to unlock all premium courses and certificates.'}
                                    </p>
                                    
                                    {user.is_subscriber && user.subscription_days_left !== null && (
                                        <div className="mt-4 flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                                                    user.subscription_days_left <= 3 ? 'bg-red-500 text-white animate-pulse' : 
                                                    user.subscription_days_left <= 7 ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'
                                                }`}>
                                                    {user.subscription_days_left} {user.subscription_days_left === 1 ? 'Day' : 'Days'} Left
                                                </div>
                                                <span className="text-xs text-slate-400 font-medium italic">
                                                    to renew
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-400 font-medium">
                                                Subscription expires on: <span className="text-slate-600 font-bold">{formatDate(user.subscription_expires_at)}</span>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {!user.is_subscriber && (
                                <button 
                                    onClick={() => navigate('/subscribe')}
                                    className="bg-primary text-white text-xs font-bold py-2 px-4 rounded-lg hover:bg-violet-700 transition shadow-sm border border-primary/20"
                                >
                                    Upgrade Plan
                                </button>
                            )}
                        </div>
                    </div>

                    {/* 3. Security (Change Password) */}
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                        <h3 className="font-bold text-dark mb-4 border-b border-slate-50 pb-2 flex items-center">
                            <Lock size={18} className="mr-2 text-primary" /> Security
                        </h3>

                        {passMessage.text && (
                            <div className={`mb-4 p-3 rounded-lg text-sm flex items-start ${
                                passMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                            }`}>
                                {passMessage.type === 'success' ? <CheckCircle size={16} className="mr-2 mt-0.5" /> : <AlertCircle size={16} className="mr-2 mt-0.5" />}
                                {passMessage.text}
                            </div>
                        )}

                        <form onSubmit={handlePasswordChange} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Current Password</label>
                                <input 
                                    type="password" required
                                    className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                    value={passData.current_password}
                                    onChange={(e) => setPassData({...passData, current_password: e.target.value})}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Password</label>
                                    <input 
                                        type="password" required
                                        className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                        value={passData.password}
                                        onChange={(e) => setPassData({...passData, password: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Confirm New Password</label>
                                    <input 
                                        type="password" required
                                        className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                        value={passData.password_confirmation}
                                        onChange={(e) => setPassData({...passData, password_confirmation: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="text-right pt-2">
                                <button 
                                    type="submit" disabled={passLoading}
                                    className="bg-primary text-white font-bold py-2.5 px-6 rounded-lg hover:bg-violet-700 transition disabled:opacity-50"
                                >
                                    {passLoading ? 'Updating...' : 'Update Password'}
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Profile;