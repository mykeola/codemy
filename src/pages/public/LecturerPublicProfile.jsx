// import React, { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { Users, Star, BookOpen, Calendar, Mail, Loader, Share2 } from 'lucide-react';
// import api from '../../api/axios';
// import Navbar from '../../components/layout/Navbar';
// import CourseListCardProfile from '../../components/ui/CourseListCardProfile';

// export default function LecturerPublicProfile() {
//     const { slug } = useParams();
//     const [data, setData] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const fetchProfile = async () => {
//             try {
//                 const response = await api.get(`/instructors/${slug}`);
//                 setData(response.data);
//             } catch (error) {
//                 console.error("Failed to load instructor", error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchProfile();
//     }, [slug]);

//     if (loading) return <div className="h-screen flex items-center justify-center"><Loader className="animate-spin text-primary" /></div>;
//     if (!data) return <div className="text-center p-10">Instructor not found.</div>;

//     const { lecturer, courses, stats } = data;

//     return (
//         <div className="font-sans text-slate-600 bg-white ">
//             <Navbar />
//         <div className="bg-slate-50 pb-20 relative pt-32 lg:pt-20  overflow-hidden">
//             {/* --- HERO HEADER --- */}
//             <div className="bg-white border-b border-slate-200">
//                 <div className="max-w-5xl mx-auto px-6 py-12">
//                     <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
//                         {/* Avatar */}
//                         <img 
//                             src={lecturer.profile_image_url || `https://ui-avatars.com/api/?name=${lecturer.name}&background=random&size=200`} 
//                             alt={lecturer.name}
//                             className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
//                         />
                        
//                         {/* Info */}
//                         <div className="flex-1 text-center md:text-left">
//                             <h1 className="text-3xl font-bold text-slate-900">{lecturer.name}</h1>
//                             <p className="text-slate-500 font-medium mt-1">Professional Instructor</p>
                            
//                             {/* Stats Row */}
//                             <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4">
//                                 <div className="flex items-center gap-2 text-slate-600">
//                                     <Users size={18} className="text-primary" />
//                                     <span className="font-bold">{stats.total_students}</span> Students
//                                 </div>
//                                 <div className="flex items-center gap-2 text-slate-600">
//                                     <BookOpen size={18} className="text-primary" />
//                                     <span className="font-bold">{stats.total_courses}</span> Courses
//                                 </div>
//                                 <div className="flex items-center gap-2 text-slate-600">
//                                     <Star size={18} className="text-yellow-500" />
//                                     <span className="font-bold">{stats.avg_rating}</span> Rating
//                                 </div>
//                                 <div className="flex items-center gap-2 text-slate-400 text-sm">
//                                     <Calendar size={16} />
//                                     Joined {stats.joined_at}
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Action Buttons */}
//                         <div className="flex gap-3">
//                             <button className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 transition flex items-center gap-2">
//                                 <Share2 size={18} /> Share
//                             </button>
//                             <button className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-violet-800 transition shadow-lg shadow-violet-200">
//                                 Follow
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <div className="max-w-5xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                
//                 {/* --- LEFT COLUMN: BIO --- */}
//                 <div className="lg:col-span-1">
//                     <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-24">
//                         <h3 className="font-bold text-slate-800 text-lg mb-4">About Me</h3>
//                         <div className="prose prose-sm text-slate-600 leading-relaxed">
//                             {lecturer.bio ? lecturer.bio : (
//                                 <p className="italic text-slate-400">This instructor hasn't added a bio yet.</p>
//                             )}
//                         </div>
                        
//                         <hr className="my-6 border-slate-100" />
                        
//                         <h3 className="font-bold text-slate-800 text-sm mb-3">Contact</h3>
//                         <button className="w-full py-2.5 border border-slate-200 rounded-xl text-slate-600 font-bold hover:border-primary hover:text-primary transition flex items-center justify-center gap-2">
//                             <Mail size={18} /> Send Message
//                         </button>
//                     </div>
//                 </div>

//                 {/* --- RIGHT COLUMN: COURSES --- */}
//                  <div className="lg:col-span-2">
//                      <h3 className="font-bold text-slate-800 text-xl mb-6">My Courses ({courses.length})</h3>
                    
//                      {courses.length > 0 ? (
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
//                             {courses.map(course => (
//                                 <Link to={`/courses/${course.id}`} key={course.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition group">
//                                     <div className="h-40 bg-slate-200 relative overflow-hidden">
//                                         <img 
//                                             src={course.thumbnail || 'https://source.unsplash.com/random/400x300?education'} 
//                                             alt={course.title} 
//                                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                                         />
//                                     </div>
//                                     <div className="p-5">
//                                         <h4 className="font-bold text-slate-800 line-clamp-2 mb-2 group-hover:text-primary transition">
//                                             {course.title}
//                                         </h4>
//                                         <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
//                                             <span>{course.students_count || 0} Students</span>
//                                             <span className="bg-green-50 text-green-700 px-2 py-1 rounded">
//                                                 {course.price > 0 ? `₦${Number(course.price).toLocaleString()}` : 'Free'}
//                                             </span>
//                                         </div>
//                                     </div>
//                                 </Link>
//                             ))}
//                         </div>
//                     ) : (
//                         <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 border-dashed">
//                             <p className="text-slate-400">No active courses yet.</p>
//                         </div>
//                     )}
//                 </div>

//             </div>
//         </div>
//         </div>
//     );
// }


import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
    Users, Star, BookOpen, Calendar, Mail, Loader, Share2, 
    MessageCircle, Globe, FileText, Award, CheckCircle, Phone
} from 'lucide-react';
import api from '../../api/axios';
import Navbar from '../../components/layout/Navbar';
import { useAuth } from '../../context/AuthContext'; // Import Auth to check login status

export default function LecturerPublicProfile() {
    const { slug } = useParams();
    const { user } = useAuth(); // Get current logged in user
    const navigate = useNavigate();
    
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get(`/instructors/${slug}`);
                setData(response.data);
            } catch (error) {
                console.error("Failed to load instructor", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [slug]);

    // --- SHARE FUNCTION ---
    const handleShare = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // --- WHATSAPP HANDLER ---
    const handleWhatsApp = () => {
        if (!user) {
            // If not logged in, redirect to login with return url
            if(window.confirm("You need to be logged in to contact the instructor. Go to login?")) {
                navigate('/login', { state: { from: window.location.pathname } });
            }
            return;
        }
        
        // If logged in, open WhatsApp
        // Assuming lecturer.phone contains the number (e.g., 23480...)
        const phone = data.lecturer.phone || ''; 
        if (phone) {
            window.open(`https://wa.me/${phone}?text=Hello, I found your profile on EduPath...`, '_blank');
        } else {
            alert("This instructor has not linked a phone number yet.");
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center"><Loader className="animate-spin text-primary" /></div>;
    if (!data) return <div className="text-center p-10 mt-20">Instructor not found.</div>;

    const { lecturer, courses, stats } = data;

    // Mock data structures if backend doesn't return them yet
    const socials = lecturer.social_links || { website: '', linkedin: '', twitter: '' };
    const publications = lecturer.publications || []; // Expecting array of { title, link, year }
    const certifications = lecturer.certifications || []; // Expecting array of { title, issuer, year }

    return (
        <div className="font-sans text-slate-600 bg-white">
            <Navbar />
            
            <div className="bg-slate-50 pb-20 relative pt-32 lg:pt-20 overflow-hidden">
                
                {/* --- HERO HEADER --- */}
                <div className="bg-white border-b border-slate-200">
                    <div className="max-w-5xl mx-auto px-6 py-12">
                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                            
                            {/* 1. Profile Image */}
                            <div className="relative group">
                                <img 
                                    src={lecturer.avatar_url || lecturer.avatar || `https://ui-avatars.com/api/?name=${lecturer.name}&background=random&size=200`} 
                                    alt={lecturer.name}
                                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg bg-slate-100"
                                />
                                {lecturer.is_verified && (
                                    <div className="absolute bottom-1 right-1 bg-blue-500 text-white p-1 rounded-full border-2 border-white" title="Verified Instructor">
                                        <CheckCircle size={14} />
                                    </div>
                                )}
                            </div>
                            
                            {/* Info */}
                            <div className="flex-1 text-center md:text-left">
                                <h1 className="text-3xl font-bold text-slate-900">{lecturer.name}</h1>
                                <p className="text-slate-500 font-medium mt-1 flex items-center justify-center md:justify-start gap-2">
                                    Professional Instructor
                                    {lecturer.location && <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-500">{lecturer.location}</span>}
                                </p>
                                
                                {/* Stats Row */}
                                <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4">
                                    <div className="flex items-center gap-2 text-slate-600">
                                        <Users size={18} className="text-primary" />
                                        <span className="font-bold">{stats.total_students}</span> Students
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-600">
                                        <BookOpen size={18} className="text-primary" />
                                        <span className="font-bold">{stats.total_courses}</span> Courses
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-600">
                                        <Star size={18} className="text-yellow-500" />
                                        <span className="font-bold">{stats.avg_rating}</span> Rating
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <Calendar size={16} />
                                        Joined {stats.joined_at}
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                {/* 2. Share Button */}
                                <button 
                                    onClick={handleShare}
                                    className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 transition flex items-center justify-center gap-2"
                                >
                                    {copied ? <CheckCircle size={18} className="text-green-500" /> : <Share2 size={18} />}
                                    {copied ? 'Copied!' : 'Share Profile'}
                                </button>
                                
                                {/* <button className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-violet-800 transition shadow-lg shadow-violet-200">
                                    Follow
                                </button> */}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* --- LEFT COLUMN: BIO & CONTACT --- */}
                    <div className="lg:col-span-1 space-y-6">
                        
                        {/* Bio & Socials */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-24">
                            <h3 className="font-bold text-slate-800 text-lg mb-4">About Me</h3>
                            <div className="prose prose-sm text-slate-600 leading-relaxed mb-6">
                                {lecturer.bio ? lecturer.bio : (
                                    <p className="italic text-slate-400">This instructor hasn't added a bio yet.</p>
                                )}
                            </div>

                            {/* 4. Social Links */}
                            {(socials.website || socials.linkedin || socials.twitter) && (
                                <div className="flex gap-3 mb-6">
                                    {socials.website && (
                                        <a href={socials.website} target="_blank" rel="noreferrer" className="p-2 bg-slate-50 rounded-full text-slate-500 hover:bg-primary hover:text-white transition">
                                            <Globe size={18} />
                                        </a>
                                    )}
                                    {/* Add other icons based on data */}
                                </div>
                            )}
                            
                            <hr className="my-6 border-slate-100" />
                            
                            {/* 3. WhatsApp Contact Button */}
                            <h3 className="font-bold text-slate-800 text-sm mb-3">Contact Instructor</h3>
                            <button 
                                onClick={handleWhatsApp}
                                className="w-full py-3 border border-green-200 bg-green-50 text-green-700 rounded-xl font-bold hover:bg-green-100 transition flex items-center justify-center gap-2"
                            >
                                <MessageCircle size={18} /> 
                                {user ? 'Chat on WhatsApp' : 'Login to Chat'}
                            </button>
                        </div>

                        {/* 5. Publications Section */}
                        {publications.length > 0 && (
                            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                                <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
                                    <FileText size={18} className="text-primary" /> Publications
                                </h3>
                                <ul className="space-y-3">
                                    {publications.map((pub, index) => (
                                        <li key={index} className="text-sm">
                                            <a href={pub.link || '#'} className="font-medium text-slate-700 hover:text-primary hover:underline block">
                                                {pub.title}
                                            </a>
                                            <span className="text-xs text-slate-400">{pub.year}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* 6. Certifications Section */}
                        {certifications.length > 0 && (
                            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                                <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
                                    <Award size={18} className="text-orange-500" /> Certifications
                                </h3>
                                <ul className="space-y-3">
                                    {certifications.map((cert, index) => (
                                        <li key={index} className="text-sm border-l-2 border-slate-200 pl-3">
                                            <p className="font-medium text-slate-700">{cert.title}</p>
                                            <p className="text-xs text-slate-400">{cert.issuer} • {cert.year}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* --- RIGHT COLUMN: COURSES --- */}
                    <div className="lg:col-span-2">
                        <h3 className="font-bold text-slate-800 text-xl mb-6">My Courses ({courses.length})</h3>
                        
                        {courses.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {courses.map(course => (
                                    <Link to={`/courses/${course.id}`} key={course.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition group h-fit">
                                        {/* 7. Fetch Course Image */}
                                        <div className="h-40 bg-slate-200 relative overflow-hidden">
                                            <img 
                                                src={course.thumbnail || course.thumbnail_url || 'https://source.unsplash.com/random/400x300?education'} 
                                                alt={course.title} 
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            {/* Price Tag Overlay */}
                                            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-slate-800 shadow-sm">
                                                {course.price > 0 ? `₦${Number(course.price).toLocaleString()}` : 'Free'}
                                            </div>
                                        </div>
                                        <div className="p-5">
                                            <h4 className="font-bold text-slate-800 line-clamp-2 mb-2 group-hover:text-primary transition">
                                                {course.title}
                                            </h4>
                                            <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
                                                <div className="flex items-center gap-1">
                                                    <Users size={14} />
                                                    <span>{course.students_count || 0} Students</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-yellow-500">
                                                    <Star size={14} fill="currentColor" />
                                                    <span>4.8</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 border-dashed">
                                <p className="text-slate-400">No active courses yet.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}