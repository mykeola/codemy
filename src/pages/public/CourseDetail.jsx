import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import {
    Clock, BookOpen, Users, Star, Play, CheckCircle,
    FileText, Monitor, Share2, MessageSquare, Loader, Lock
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { getInstructorSlug } from '../../utils/helpers';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { user, token, refreshUser, logout } = useAuth();

    const [course, setCourse] = useState(null);
    const [accessGranted, setAccessGranted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('Overview');
    const [buying, setBuying] = useState(false);

    // Review Form State
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
    const [submittingReview, setSubmittingReview] = useState(false);

    // --- FETCH DATA ---
    useEffect(() => {
        const fetchCourseDetail = async () => {
            try {
                // Ensure backend CourseController returns 'total_hours', 'average_rating', etc.
                const response = await api.get(`/courses/${id}`);
                setCourse(response.data.data);
                setAccessGranted(response.data.access_granted);
            } catch (error) {
                console.error("Failed to fetch course:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourseDetail();
    }, [id]);

    // --- ENROLL / BUY LOGIC ---
    const handleBuy = async () => {
        if (accessGranted) {
            navigate(`/classroom/${course.id || id}`);
            return;
        }
        if (!token) {
            navigate('/login', { state: { from: location } });
            return;
        }

        // Subscriber Check
        const isSubscriberOnly = !course.is_free_tier && Number(course.price) === 0;
        if (isSubscriberOnly && (!user || !user.is_subscriber)) {
            alert("Enroll with Subscription");
            navigate('/subscribe');
            return;
        }

        setBuying(true);
        try {
            const isFree = course.price == 0 || course.is_free_tier;
            if (isFree) {
                const response = await api.post(`/student/courses/${course.id}/enroll`);
                setAccessGranted(true);
                await refreshUser(); // 🔄 Refresh user state to update Quota in Top Bar
                alert(response.data.message || "Enrolled successfully!");
                navigate(`/classroom/${course.id}`);
            } else {
                const response = await api.post(`/courses/${course.id}/buy`);
                if (response.data.authorization_url) {
                    window.location.href = response.data.authorization_url;
                }
            }
        } catch (error) {
            console.error("Enrollment failed", error);
            const msg = error.response?.data?.message || "Enrollment failed.";
            
            if (error.response?.status === 403) {
                 alert(msg); // This handles the quota limit message from backend
            } else if (msg === "Already enrolled") {
                setAccessGranted(true);
                navigate(`/classroom/${course.id}`);
            } else {
                alert(msg);
            }
        } finally {
            setBuying(false);
        }
    };

    // --- SUBMIT REVIEW LOGIC ---
    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (!reviewForm.comment.trim()) return;

        setSubmittingReview(true);
        try {
            await api.post(`/courses/${course.id}/reviews`, reviewForm);

            // Optimistic Update: Add review to list immediately
            const newReview = {
                id: Date.now(),
                user: { name: user.name, avatar: user.avatar },
                rating: reviewForm.rating,
                comment: reviewForm.comment,
                created_at: new Date().toISOString()
            };

            setCourse(prev => ({
                ...prev,
                reviews: [newReview, ...(prev.reviews || [])],
                rating_count: (prev.rating_count || 0) + 1
            }));

            setReviewForm({ rating: 5, comment: '' });
            alert("Review submitted successfully!");
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Failed to submit review.");
        } finally {
            setSubmittingReview(false);
        }
    };

    if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center"><Loader className="animate-spin text-emerald-400" size={40} /></div>;

    if (!course) {
        return (
            <div className="min-h-screen bg-slate-950 pt-32 text-center flex flex-col items-center">
                <Navbar />
                <h2 className="text-2xl font-bold text-white mb-4">Course not found.</h2>
                <Link to="/courses" className="text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-6 py-2 rounded-xl transition-all">Back to Courses</Link>
            </div>
        );
    }

    return (
        <div className="font-sans text-slate-400 bg-slate-950 min-h-screen">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-20 relative overflow-hidden border-b border-slate-800">
                <div className="absolute inset-0 -z-10 bg-slate-950">
                    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] opacity-70" />
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex items-center space-x-2 text-sm text-emerald-400 font-bold mb-6 uppercase tracking-widest">
                        <span className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-xs box-shadow-sm">Mentor</span>
                        <span className="text-slate-600">•</span>
                        <Link
                            to={`/instructor/${getInstructorSlug(course.lecturer?.name, course.lecturer_id)}`}
                            className="hover:text-emerald-300 font-bold transition-colors"
                        >
                            {course.lecturer?.name || 'Instructor'}
                        </Link>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-tight max-w-4xl">
                        {course.title}
                    </h1>

                    {/* ✅ DYNAMIC STATS */}
                    <div className="flex flex-wrap gap-8 text-slate-400 font-medium">
                        <div className="flex items-center space-x-2">
                            <Star className="text-yellow-400 fill-current" size={20} />
                            <span className="text-white font-bold">{course.average_rating || 0}</span>
                            <span>({course.rating_count || 0} ratings)</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Users size={20} className="text-indigo-400" />
                            <span><span className="text-white font-bold">{course.students_count || 0}</span> Students</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Clock size={20} className="text-emerald-400" />
                            <span><span className="text-white font-bold">{course.total_hours || 0}</span> Hours</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- MAIN CONTENT --- */}
            <section className="py-16 relative">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-12">

                    {/* LEFT CONTENT */}
                    <div className="lg:col-span-2">
                        {/* Thumbnail */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-12 bg-slate-900 border border-slate-800 aspect-video group">
                            <img
                                src={course.thumbnail_url || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"}
                                alt={course.title}
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-700"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition duration-500">
                                <button className="bg-emerald-500 p-5 rounded-full hover:scale-110 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/30 text-white border-2 border-emerald-400 group-hover:border-emerald-300">
                                    <Play size={40} fill="currentColor" className="ml-1" />
                                </button>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-slate-800 mb-8 sticky top-20 bg-slate-950/90 backdrop-blur-md z-20 pt-4 overflow-x-auto scrollbar-hide">
                            {['Overview', 'Curriculum', 'Reviews'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-8 py-4 font-bold text-sm md:text-base transition-all border-b-2 whitespace-nowrap ${activeTab === tab
                                            ? 'border-emerald-400 text-emerald-400 bg-emerald-500/5'
                                            : 'border-transparent text-slate-500 hover:text-white hover:bg-slate-900'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* TAB CONTENT AREA */}
                        <div className="min-h-[400px]">

                            {/* 1. OVERVIEW */}
                            {activeTab === 'Overview' && (
                                <div className="animate-fade-in space-y-10">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-6">Course Description</h3>
                                        <div className="prose prose-invert prose-emerald max-w-none text-slate-400 leading-relaxed text-lg">
                                            <p className="whitespace-pre-wrap">{course.description || "No description provided."}</p>
                                        </div>
                                    </div>

                                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm shadow-xl">
                                        <h3 className="text-2xl font-bold text-white mb-6">What you'll learn</h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div key={i} className="flex items-start space-x-3 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                                                    <CheckCircle className="text-emerald-400 shrink-0 mt-0.5" size={20} />
                                                    <span className="text-slate-300 text-sm">Build real-world applications using modern tools.</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 2. CURRICULUM */}
                            {activeTab === 'Curriculum' && (
                                <div className="animate-fade-in space-y-6">
                                    <div className="flex justify-between items-center mb-6 bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                                        <h3 className="text-2xl font-bold text-white">Course Content</h3>
                                        <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">{course.lessons?.length || 0} Lessons</span>
                                    </div>

                                    <div className="space-y-4">
                                        {course.lessons && course.lessons.length > 0 ? (
                                            course.lessons.map((lesson, index) => (
                                                <div key={lesson.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 flex items-center justify-between hover:border-emerald-500/50 transition-all group cursor-pointer backdrop-blur-sm">
                                                    <div className="flex items-center space-x-5">
                                                        <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center text-slate-400 font-black text-sm border border-slate-800 group-hover:bg-emerald-500/10 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-colors">
                                                            {index + 1}
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-bold text-slate-200 group-hover:text-emerald-400 transition-colors">{lesson.title}</span>
                                                            <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1.5 font-medium">
                                                                {lesson.type === 'video' ? <Play size={14} className="text-indigo-400" /> : <FileText size={14} className="text-amber-400" />}
                                                                <span>{lesson.duration_minutes} min</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {accessGranted || lesson.is_preview ? (
                                                        <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide">Play</div>
                                                    ) : (
                                                        <Lock size={20} className="text-slate-600" />
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center p-12 border border-dashed border-slate-800 rounded-2xl bg-slate-900/30 text-slate-500">
                                                No lessons yet.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* 3. REVIEWS */}
                            {activeTab === 'Reviews' && (
                                <div className="animate-fade-in space-y-10">

                                    {/* Review Form */}
                                    {accessGranted ? (
                                        <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-sm">
                                            <h4 className="font-bold text-xl text-white mb-6 flex items-center gap-3">
                                                <div className="p-2 bg-emerald-500/10 rounded-xl">
                                                    <MessageSquare size={20} className="text-emerald-400" />
                                                </div>
                                                Leave a Review
                                            </h4>
                                            <form onSubmit={handleSubmitReview} className="space-y-6">
                                                <div className="flex gap-2 bg-slate-950 w-max p-2 rounded-xl border border-slate-800">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <Star
                                                            key={star}
                                                            size={32}
                                                            className={`cursor-pointer transition-all ${star <= reviewForm.rating ? 'text-yellow-400 fill-current drop-shadow-[0_0_8px_rgba(250,204,21,0.5)] transform scale-110' : 'text-slate-700 hover:text-yellow-400/50'}`}
                                                            onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                                                        />
                                                    ))}
                                                </div>
                                                <textarea
                                                    className="w-full p-4 bg-slate-950 border border-slate-800 text-white rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all resize-none placeholder-slate-600"
                                                    rows="4"
                                                    placeholder="Share your experience..."
                                                    value={reviewForm.comment}
                                                    onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                                    required
                                                />
                                                <div className="flex justify-end">
                                                    <button
                                                        disabled={submittingReview}
                                                        className="bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-400 transition-all disabled:opacity-50 shadow-lg shadow-emerald-500/20"
                                                    >
                                                        {submittingReview ? 'Submitting...' : 'Submit Review'}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    ) : (
                                        <div className="bg-slate-900/50 p-10 rounded-2xl text-center border border-slate-800">
                                            <p className="text-slate-400 text-lg">
                                                {user ? "You must enroll in this course to leave a review." : <span><Link to="/login" className="text-emerald-400 font-bold hover:underline">Login</Link> to leave a review.</span>}
                                            </p>
                                        </div>
                                    )}

                                    {/* Reviews List */}
                                    <div className="space-y-6">
                                        <h4 className="font-bold text-xl text-white mb-6">Student Feedback</h4>
                                        {course.reviews && course.reviews.length > 0 ? (
                                            course.reviews.map((review) => (
                                                <div key={review.id} className="bg-slate-900/30 border border-slate-800 p-6 rounded-2xl transition-all hover:bg-slate-900/60">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center font-bold text-emerald-400">
                                                                {review.user?.name?.charAt(0) || 'U'}
                                                            </div>
                                                            <div>
                                                                <h5 className="font-bold text-white text-base">{review.user?.name || 'Student'}</h5>
                                                                <div className="flex text-yellow-400 mt-1 gap-0.5">
                                                                    {[...Array(5)].map((_, i) => (
                                                                        <Star key={i} size={14} className={i < review.rating ? "fill-current" : "text-slate-700"} />
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <span className="text-xs font-bold text-slate-500 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                                                            {new Date(review.created_at).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                    <p className="text-slate-400 text-sm leading-relaxed mt-2 pl-16">"{review.comment}"</p>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-16 text-slate-500 border border-dashed border-slate-800 rounded-2xl bg-slate-900/30">
                                                No reviews yet. Be the first to review!
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT SIDEBAR (Buy Box) */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-8">
                            {/* Decorative glowing background for the sidebar */}
                            <div className="absolute top-0 right-0 w-full h-64 bg-emerald-500/10 blur-[80px] -z-10 rounded-full"></div>

                            <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800 p-8 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-indigo-500"></div>

                                <div className="flex items-end space-x-3 mb-8">
                                    <span className="text-4xl font-black text-white">
                                        {(course.price == 0 || course.is_free_tier) ? "Free" : `₦${Number(course.price).toLocaleString()}`}
                                    </span>
                                    {course.price > 0 && (
                                        <span className="text-slate-500 line-through text-xl mb-1 flex items-center">
                                            ₦{Number(course.price * 1.5).toLocaleString()}
                                        </span>
                                    )}
                                </div>

                                {user && ['admin', 'super_admin', 'lecturer'].includes(user.role) ? (
                                    <div className="w-full bg-slate-800 border border-slate-700 text-slate-300 p-4 rounded-xl text-center space-y-3 mb-4">
                                        <p className="font-medium text-sm">Admins and Mentors cannot directly enroll in courses.</p>
                                        <button 
                                            onClick={async () => {
                                                await logout();
                                                navigate('/register');
                                            }}
                                            className="w-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 py-3 rounded-xl font-bold text-sm hover:bg-indigo-500 transition-all hover:text-white"
                                        >
                                            Logout & Register as Student
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={handleBuy}
                                        disabled={buying}
                                        className="w-full bg-emerald-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 mb-4 disabled:bg-emerald-500/30 disabled:text-emerald-300 disabled:cursor-not-allowed active:scale-[0.98]"
                                    >
                                        {buying ? (
                                            <span className="flex items-center justify-center">
                                                <Loader className="animate-spin mr-2" size={20} /> Processing...
                                            </span>
                                        ) : (
                                            (accessGranted ? 'Continue Learning' : ((course.price == 0 || course.is_free_tier) ? 'Enroll for Free' : 'Buy Now'))
                                        )}
                                    </button>
                                )}

                                <p className="text-center text-xs font-bold text-slate-500 mb-8 uppercase tracking-widest">Lifetime Access • Money-Back Guarantee</p>

                                <div className="space-y-4 text-sm text-slate-400 mb-4">
                                    <div className="flex justify-between items-center py-2 border-b border-slate-800">
                                        <div className="flex items-center"><Monitor size={18} className="mr-3 text-indigo-400" /> Access</div>
                                        <span className="font-bold text-white bg-slate-950 px-3 py-1 rounded-md border border-slate-800 text-xs">Lifetime</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-slate-800">
                                        <div className="flex items-center"><FileText size={18} className="mr-3 text-emerald-400" /> Certificate</div>
                                        <span className="font-bold text-white bg-slate-950 px-3 py-1 rounded-md border border-slate-800 text-xs">Yes</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            <Footer />
        </div>
    );
};

export default CourseDetail;