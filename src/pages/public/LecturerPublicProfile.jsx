import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    Users, Star, BookOpen, Calendar, Mail, Loader, Share2,
    MessageCircle, Globe, FileText, Award, CheckCircle, Phone, Lock
} from 'lucide-react';
import api from '../../api/axios';
import Navbar from '../../components/layout/Navbar';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';


export default function LecturerPublicProfile() {
    const { slug } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const settings = useSettings();

    const canViewContacts = user?.role === 'student' && user?.is_subscriber;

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
            if (window.confirm("You need to be logged in to contact the instructor. Go to login?")) {
                navigate('/login', { state: { from: window.location.pathname } });
            }
            return;
        }

        const phone = data.lecturer.phone || '';
        if (phone) {
            window.open(`https://wa.me/${phone}?text=Hello ${lecturer.name}, I found your profile on ${settings.platform_name} and would like to request a 30 minute private mentorship!`, '_blank');
        } else {
            alert("This instructor has not linked a phone number yet.");
        }
    };

    if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center"><Loader className="animate-spin text-emerald-400" size={40} /></div>;
    if (!data) return <div className="min-h-screen bg-slate-950 text-slate-400 text-center p-10 pt-32">Instructor not found.</div>;

    const { lecturer, courses, stats } = data;

    const socials = lecturer.social_links || { website: '', linkedin: '', twitter: '' };
    const publications = lecturer.publications || [];
    const certifications = lecturer.certifications || [];

    return (
        <div className="font-sans text-slate-400 bg-slate-950 min-h-screen">
            <Navbar />

            <div className="pb-20 relative pt-32 lg:pt-20 overflow-hidden z-0">

                {/* --- HERO HEADER --- */}
                <div className="relative border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
                    <div className="absolute inset-0 -z-10 bg-slate-950">
                        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] opacity-70" />
                    </div>

                    <div className="max-w-5xl mx-auto px-6 py-12 relative z-10">
                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">

                            {/* 1. Profile Image */}
                            <div className="relative group shrink-0">
                                <img
                                    src={lecturer.avatar_url || lecturer.avatar || `https://ui-avatars.com/api/?name=${lecturer.name}&background=random&size=200`}
                                    alt={lecturer.name}
                                    className="w-32 h-32 rounded-full object-cover border-4 border-slate-800 shadow-2xl bg-slate-900 group-hover:border-emerald-500/50 transition-colors"
                                />
                                {lecturer.is_verified && (
                                    <div className="absolute bottom-1 right-1 bg-blue-500 text-white p-1.5 rounded-full border-2 border-slate-900 shadow-xl" title="Verified Instructor">
                                        <CheckCircle size={14} />
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 text-center md:text-left">
                                <h1 className="text-4xl font-black text-white">{lecturer.name}</h1>
                                <p className="text-slate-400 font-medium mt-2 flex items-center justify-center md:justify-start gap-2">
                                    Professional Instructor
                                    {lecturer.location && <span className="text-xs bg-slate-900 px-2 py-1 border border-slate-800 rounded font-bold">{lecturer.location}</span>}
                                </p>

                                {/* Stats Row */}
                                <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-6">
                                    <div className="flex items-center gap-2 text-slate-400">
                                        <Users size={18} className="text-indigo-400" />
                                        <span className="font-bold text-white">{stats.total_students}</span> Students
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400">
                                        <BookOpen size={18} className="text-emerald-400" />
                                        <span className="font-bold text-white">{stats.total_courses}</span> Courses
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400">
                                        <Star size={18} className="text-yellow-400" />
                                        <span className="font-bold text-white">{stats.avg_rating}</span> Rating
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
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
                                    className="px-6 py-2 border border-slate-800 bg-slate-900/50 rounded-xl font-bold text-white hover:bg-slate-800 hover:border-slate-700 transition flex items-center justify-center gap-2"
                                >
                                    {copied ? <CheckCircle size={18} className="text-emerald-400" /> : <Share2 size={18} />}
                                    {copied ? 'Copied!' : 'Share Profile'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-5xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">

                    {/* --- LEFT COLUMN: BIO & CONTACT --- */}
                    <div className="lg:col-span-1 space-y-6">

                        {/* Bio & Socials */}
                        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-md sticky top-28">
                            <h3 className="font-bold text-white text-lg mb-4">About Me</h3>
                            <div className="prose prose-sm prose-invert text-slate-400 leading-relaxed mb-6">
                                {lecturer.bio ? lecturer.bio : (
                                    <p className="italic text-slate-500">{lecturer.name} hasn't added a bio yet.</p>
                                )}
                            </div>

                            {/* Contacts and Socials - Premium Only */}
                            {canViewContacts ? (
                                <>
                                    {/* 4. Social Links */}
                                    {(socials.website || socials.linkedin || socials.twitter) && (
                                        <div className="flex gap-3 mb-6">
                                            {socials.website && (
                                                <a href={socials.website} target="_blank" rel="noreferrer" className="p-2.5 bg-slate-950 border border-slate-800 rounded-full text-slate-400 hover:bg-emerald-500/10 hover:text-emerald-400 hover:border-emerald-500/30 transition">
                                                    <Globe size={18} />
                                                </a>
                                            )}
                                        </div>
                                    )}

                                    <hr className="my-6 border-slate-800" />

                                    {/* 3. WhatsApp Contact Button */}
                                    <h3 className="font-bold text-slate-300 text-sm mb-3 tracking-wide uppercase">Contact Instructor</h3>
                                    <button
                                        onClick={handleWhatsApp}
                                        className="w-full py-3 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 rounded-xl font-bold hover:bg-emerald-500 hover:text-white transition flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                                    >
                                        <MessageCircle size={18} />
                                        Chat on WhatsApp
                                    </button>
                                </>
                            ) : (
                                <div className="mt-6 p-6 bg-slate-950 border border-slate-800 rounded-xl text-center shadow-inner flex flex-col items-center justify-center gap-2">
                                    <span className="p-3 bg-slate-900 rounded-full text-emerald-500/70 shadow-sm border border-slate-800/50">
                                        <Lock size={20} />
                                    </span>
                                    <div>
                                        <p className="text-sm font-bold text-slate-300">Premium Students Only</p>
                                        <p className="text-xs text-slate-500 mt-1">Upgrade your plan to view contact details.</p>
                                    </div>
                                    {!user && (
                                        <button onClick={() => navigate('/login')} className="mt-2 text-xs text-emerald-400 hover:text-emerald-300 font-bold transition">
                                            Login to Upgrade &rarr;
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* 5. Publications Section */}
                        {publications.length > 0 && (
                            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-md">
                                <h3 className="font-bold text-white flex items-center gap-2 mb-4">
                                    <div className="p-1.5 bg-indigo-500/10 rounded-lg"><FileText size={18} className="text-indigo-400" /></div> Publications
                                </h3>
                                <ul className="space-y-4">
                                    {publications.map((pub, index) => (
                                        <li key={index} className="text-sm">
                                            <a href={pub.link || '#'} className="font-medium text-slate-300 hover:text-emerald-400 transition block">
                                                {pub.title}
                                            </a>
                                            <span className="text-xs font-bold text-slate-500 mt-1 block">{pub.year}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* 6. Certifications Section */}
                        {certifications.length > 0 && (
                            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-md">
                                <h3 className="font-bold text-white flex items-center gap-2 mb-4">
                                    <div className="p-1.5 bg-amber-500/10 rounded-lg"><Award size={18} className="text-amber-400" /></div> Certifications
                                </h3>
                                <ul className="space-y-4">
                                    {certifications.map((cert, index) => (
                                        <li key={index} className="text-sm border-l-2 border-slate-800 pl-4 py-1">
                                            <p className="font-bold text-slate-300">{cert.title}</p>
                                            <p className="text-xs font-medium text-slate-500 mt-1">{cert.issuer} • {cert.year}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* --- RIGHT COLUMN: COURSES --- */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="font-bold text-white text-2xl">My Courses</h3>
                            <span className="bg-slate-900 border border-slate-800 text-slate-400 font-bold px-3 py-1 rounded-full text-sm">{courses.length}</span>
                        </div>

                        {courses.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {courses.map(course => (
                                    <Link to={`/courses/${course.id}`} key={course.id} className="bg-slate-900/50 rounded-2xl border border-slate-800 shadow-lg overflow-hidden hover:border-emerald-500/50 hover:shadow-emerald-500/10 transition-all duration-300 group h-fit backdrop-blur-sm">
                                        <div className="h-44 bg-slate-950 relative overflow-hidden">
                                            <img
                                                src={course.thumbnail || course.thumbnail_url || 'https://source.unsplash.com/random/400x300?education'}
                                                alt={course.title}
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                            />
                                            {/* Price Tag Overlay */}
                                            <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-black text-white border border-slate-700">
                                                {course.price > 0 ? `₦${Number(course.price).toLocaleString()}` : 'Free'}
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h4 className="font-bold text-white text-lg line-clamp-2 mb-4 group-hover:text-emerald-400 transition">
                                                {course.title}
                                            </h4>
                                            <div className="flex justify-between items-center text-sm text-slate-400 font-medium border-t border-slate-800/50 pt-4">
                                                <div className="flex items-center gap-1.5">
                                                    <Users size={16} className="text-indigo-400" />
                                                    <span>{course.students_count || 0} Students</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 font-bold">
                                                    <Star size={16} className="text-yellow-400 fill-current" />
                                                    <span className="text-white">4.8</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-slate-900/30 rounded-3xl border border-slate-800 border-dashed backdrop-blur-sm">
                                <p className="text-slate-500 font-medium">No active courses yet.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
            {/* The global Footer is ideally added here if desired but keeping structure same as original */}
        </div>
    );
}