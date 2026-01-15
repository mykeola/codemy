// import { useState, useEffect } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { useSettings } from '../../context/SettingsContext';
// import { CheckSquare, UserCircle, Loader, AlertCircle } from 'lucide-react';

// const LecturerRegister = () => {
//     const { register } = useAuth();
//     const navigate = useNavigate();
//     const location = useLocation();
//     const settings = useSettings();
    
//     // 1. Smart Default: If URL contains 'lecturer', default to lecturer role
//     const isLecturerRoute = location.pathname.includes('/lecturer');
//     const [role, setRole] = useState(isLecturerRoute ? 'lecturer' : 'student');
    
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [terms, setTerms] = useState(false);
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);

//     // Update role if user navigates back and forth
//     useEffect(() => {
//         if(location.pathname.includes('/lecturer')) setRole('lecturer');
//     }, [location.pathname]);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError('');
//         setLoading(true);

//         if (!email || !password) {
//             setError("Please enter both email and password.");
//             setLoading(false);
//             return;
//         }

//         // Pass the selected role to AuthContext
//         const success = await register(name, email, password, role); 

//         if (success) {
//             // Handle Redirects
//             if (role === 'admin' || role === 'super_admin') {
//                 navigate('/admin/dashboard', { replace: true });
//             } 
//             else if (role === 'lecturer') {
//                 navigate('/lecturer/dashboard', { replace: true });
//             } 
//             else {
//                 // Students return to previous page or dashboard
//                 const destination = location.state?.from || '/dashboard';
//                 navigate(destination, { replace: true });
//             }
//         } else {
//             setError(`Invalid ${role} credentials. Please try again.`);
//         }
//         setLoading(false);
//     };

//     return (
//         <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
//             <div className="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-md p-8 md:p-10">
                
//                 {/* Header */}
//                 <div className="text-center mb-8">
//                     <Link to="/" className="inline-flex items-center space-x-2 justify-center mb-6">
//                         <div className="w-10 h-10 flex items-center justify-center">
//                             <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-primary" stroke="currentColor" strokeWidth="2">
//                                 <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
//                             </svg>
//                         </div>
//                         <span className="text-3xl font-bold text-dark tracking-tight">{settings?.platform_name || 'Edupath'}</span>
//                     </Link>
//                     <h2 className="text-2xl font-bold text-dark">
//                         {role === 'lecturer' ? 'Instructor Login' : role === 'admin' ? 'Admin Access' : 'Welcome Back'}
//                     </h2>
//                 </div>

//                 {error && (
//                     <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm mb-6 flex items-center gap-2 font-medium border border-red-100">
//                         <AlertCircle size={16} /> {error}
//                     </div>
//                 )}

//                 <form onSubmit={handleSubmit} className="space-y-5">
                    
//                     {/* Role Selector */}
//                     <div>
//                         <label className="block text-sm font-semibold text-dark mb-2">Login as:</label>
//                         <div className="relative">
//                             <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//                             <select
//                                 value={role}
//                                 onChange={(e) => setRole(e.target.value)}
//                                 className="w-full pl-12 pr-4 py-3 rounded-md border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition text-slate-700 bg-white appearance-none cursor-pointer"
//                             >
//                                 <option value="student">Student</option>
//                                 <option value="lecturer">Lecturer</option>
//                                 <option value="admin">Admin</option>
//                             </select>
//                         </div>
//                     </div>

//                     {/* Inputs */}
//                     <div>
//                         <input 
//                             type="email" 
//                             placeholder="Email Address" 
//                             value={email}
//                             onChange={e => setEmail(e.target.value)}
//                             className="w-full px-4 py-3 rounded-md border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
//                             required
//                         />
//                     </div>
//                     <div>
//                         <input 
//                             type="password" 
//                             placeholder="Password" 
//                             value={password}
//                             onChange={e => setPassword(e.target.value)}
//                             className="w-full px-4 py-3 rounded-md border border-slate-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
//                             required
//                         />
//                     </div>

//                     {/* Checkbox & Forgot Password */}
//                     <div className="flex items-center justify-between text-sm">
//                         <label className="flex items-center space-x-2 cursor-pointer group">
//                             <div className={`w-5 h-5 rounded border flex items-center justify-center transition ${rememberMe ? 'bg-primary border-primary text-white' : 'border-slate-300 group-hover:border-primary'}`}>
//                                 {rememberMe && <CheckSquare size={14} fill="currentColor" />}
//                             </div>
//                             <input type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} className="hidden" />
//                             <span className="text-slate-600 font-medium group-hover:text-primary transition">Remember me</span>
//                         </label>
//                         <Link to="/forgot-password" className="text-slate-500 hover:text-primary font-medium transition">
//                             Forgot password?
//                         </Link>
//                     </div>

//                     {/* Submit Button */}
//                     <button 
//                         type="submit" 
//                         disabled={loading}
//                         className={`w-full py-3.5 rounded-md font-bold text-white transition shadow-lg shadow-violet-200 flex justify-center items-center gap-2
//                             ${loading ? 'bg-violet-400 cursor-not-allowed' : 'bg-primary hover:bg-violet-700'}`}
//                     >
//                         {loading && <Loader className="animate-spin" size={18} />}
//                         {loading ? 'Signing in...' : 'Login'}
//                     </button>
//                 </form>

//                 {/* Footer Links */}
//                 <div className="text-center mt-8 text-sm font-medium text-slate-600 space-y-2">
//                     {/* Standard Sign Up */}
//                     <div>
//                         Don't have an account? 
//                         <Link to="/register" className="text-primary hover:underline font-bold ml-1">Sign Up</Link>
//                     </div>

//                     {/* Lecturer Application Link (Shows even if 'student' is selected, for visibility) */}
//                     <div className="pt-2 border-t border-slate-100">
//                         Want to teach? 
//                         <Link to="/become-instructor" className="text-violet-700 font-bold hover:underline ml-1">
//                             Apply to be an Instructor
//                         </Link>
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default LecturerRegister;