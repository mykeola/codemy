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
    const { user, token } = useAuth();
    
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
                await api.post(`/student/courses/${course.id}/enroll`);
                setAccessGranted(true);
                navigate(`/classroom/${course.id}`); 
            } else {
                const response = await api.post(`/courses/${course.id}/buy`);
                if (response.data.authorization_url) {
                    window.location.href = response.data.authorization_url;
                }
            }
        } catch (error) {
            console.error("Enrollment failed", error);
            if (error.response?.data?.message === "Already enrolled") {
                setAccessGranted(true);
                navigate(`/classroom/${course.id}`);
            } else {
                alert(error.response?.data?.message || "Enrollment failed.");
            }
        } finally {
            setBuying(false);
        }
    };

    // --- SUBMIT REVIEW LOGIC ---
    const handleSubmitReview = async (e) => {
        e.preventDefault();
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

    if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader className="animate-spin text-primary" size={40} /></div>;
    if (!course) return <div className="text-center py-20">Course not found.</div>;

    return (
        <div className="font-sans text-slate-600 bg-slate-50">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-20 bg-violet-50">
                 <div className="max-w-7xl mx-auto px-4">
                     <div className="flex items-center space-x-2 text-sm text-primary font-bold mb-4 uppercase tracking-wider">
                        <span className="bg-white px-3 py-1 rounded-full shadow-sm">Lecturer</span>
                        <span>•</span>
                        <Link 
                            to={`/instructor/${getInstructorSlug(course.lecturer?.name, course.lecturer_id)}`} 
                            className="hover:text-primary font-bold"
                        >
                            {course.lecturer?.name || 'Instructor'}
                        </Link>
                     </div>

                     <h1 className="text-3xl md:text-4xl font-bold text-dark mb-6 leading-tight">
                        {course.title}
                     </h1>

                     {/* ✅ DYNAMIC STATS (Fetched from Backend) */}
                     <div className="flex flex-wrap gap-6 text-slate-500 font-medium">
                        <div className="flex items-center space-x-2">
                            <Star className="text-yellow-400 fill-current" size={20} />
                            <span className="text-dark font-bold">{course.average_rating || 0}</span>
                            <span>({course.rating_count || 0} ratings)</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Users size={20} />
                            <span>{course.students_count || 0} Students</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Clock size={20} />
                            <span>{course.total_hours || 0} Hours</span>
                        </div>
                     </div>
                 </div>
            </section>

            {/* --- MAIN CONTENT --- */}
            <section className="py-12 relative">
                <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-8">
                    
                    {/* LEFT CONTENT */}
                    <div className="lg:col-span-2">
                         {/* Thumbnail */}
                         <div className="relative rounded-xl overflow-hidden shadow-lg mb-8 bg-black aspect-video group">
                            <img 
                                src={course.thumbnail_url || course.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"} 
                                alt={course.title} 
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition duration-700"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button className="bg-white/20 backdrop-blur-sm p-5 rounded-full hover:scale-110 transition duration-300 group-hover:bg-primary group-hover:text-white text-white border-2 border-white">
                                    <Play size={40} fill="currentColor" className="ml-1" />
                                </button>
                            </div>
                         </div>

                         {/* Tabs */}
                         <div className="flex border-b border-slate-200 mb-8 sticky top-20 bg-slate-50 z-10 pt-4 overflow-x-auto">
                            {['Overview', 'Curriculum', 'Reviews'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-3 font-bold text-sm transition-all border-b-2 whitespace-nowrap ${
                                        activeTab === tab 
                                            ? 'border-primary text-primary' 
                                            : 'border-transparent text-slate-500 hover:text-dark'
                                    }`}
                                >
                                    {tab}
                                </button>
                            ))}
                         </div>

                         {/* TAB CONTENT AREA */}
                         <div className="min-h-[300px]">
                             
                             {/* 1. OVERVIEW */}
                             {activeTab === 'Overview' && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <h3 className="text-2xl font-bold text-dark mb-4">Course Description</h3>
                                    <div className="prose prose-slate max-w-none mb-8 text-slate-600 leading-relaxed">
                                        <p>{course.description || "No description provided."}</p>
                                    </div>
                                    <h3 className="text-2xl font-bold text-dark mb-4">What you'll learn</h3>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {[1,2,3,4].map((i) => (
                                            <div key={i} className="flex items-start space-x-3">
                                                <CheckCircle className="text-emerald-500 shrink-0 mt-1" size={20} />
                                                <span>Build real-world applications using modern tools.</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                             )}

                             {/* 2. CURRICULUM */}
                             {activeTab === 'Curriculum' && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-2xl font-bold text-dark">Course Content</h3>
                                        <span className="text-sm font-bold text-slate-500">{course.lessons?.length || 0} Lessons</span>
                                    </div>
                                    {course.lessons && course.lessons.length > 0 ? (
                                        course.lessons.map((lesson, index) => (
                                            <div key={lesson.id} className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between hover:border-primary transition group cursor-pointer">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm">
                                                        {index + 1}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-dark group-hover:text-primary">{lesson.title}</span>
                                                        <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                                                            {lesson.type === 'video' ? <Play size={12} /> : <FileText size={12} />}
                                                            <span>{lesson.duration_minutes} min</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                {accessGranted || lesson.is_preview ? (
                                                    <div className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded text-xs font-bold">Play</div>
                                                ) : (
                                                    <Lock size={18} className="text-slate-300" />
                                                )}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center p-8 border border-dashed rounded-lg">No lessons yet.</div>
                                    )}
                                </div>
                             )}

                             {/* 3. REVIEWS */}
                             {activeTab === 'Reviews' && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                                    
                                    {/* Review Form */}
                                    {accessGranted ? (
                                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                                                <MessageSquare size={18} /> Leave a Review
                                            </h4>
                                            <form onSubmit={handleSubmitReview} className="space-y-4">
                                                <div className="flex gap-2">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <Star 
                                                            key={star} 
                                                            size={28} 
                                                            className={`cursor-pointer transition ${star <= reviewForm.rating ? 'text-yellow-400 fill-current transform scale-110' : 'text-slate-300 hover:text-yellow-200'}`}
                                                            onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                                                        />
                                                    ))}
                                                </div>
                                                <textarea 
                                                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition" 
                                                    rows="3" 
                                                    placeholder="Share your experience..."
                                                    value={reviewForm.comment}
                                                    onChange={e => setReviewForm({...reviewForm, comment: e.target.value})}
                                                    required
                                                />
                                                <button 
                                                    disabled={submittingReview} 
                                                    className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-violet-700 transition disabled:opacity-70"
                                                >
                                                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                                                </button>
                                            </form>
                                        </div>
                                    ) : (
                                        <div className="bg-slate-50 p-6 rounded-xl text-center border border-slate-100">
                                            <p className="text-slate-500">
                                                {user ? "You must enroll in this course to leave a review." : <span><Link to="/login" className="text-primary font-bold hover:underline">Login</Link> to leave a review.</span>}
                                            </p>
                                        </div>
                                    )}

                                    {/* Reviews List */}
                                    <div className="space-y-6">
                                        {course.reviews && course.reviews.length > 0 ? (
                                            course.reviews.map((review) => (
                                                <div key={review.id} className="border-b border-slate-100 pb-6 last:border-0">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center font-bold text-violet-700">
                                                                {review.user?.name?.charAt(0) || 'U'}
                                                            </div>
                                                            <div>
                                                                <h5 className="font-bold text-dark text-sm">{review.user?.name || 'Student'}</h5>
                                                                <div className="flex text-yellow-400 text-xs">
                                                                    {[...Array(5)].map((_, i) => (
                                                                        <Star key={i} size={12} className={i < review.rating ? "fill-current" : "text-slate-200"} />
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <span className="text-xs text-slate-400">
                                                            {new Date(review.created_at).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                    <p className="text-slate-600 text-sm leading-relaxed mt-2">{review.comment}</p>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-10 text-slate-400 italic">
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
                        <div className="sticky top-24 space-y-8">
                            <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-6">
                                <div className="flex items-end space-x-2 mb-6">
                                    <span className="text-3xl font-bold text-dark">
                                        {(course.price == 0 || course.is_free_tier) ? "Free" : `₦${Number(course.price).toLocaleString()}`}
                                    </span>
                                    {course.price > 0 && (
                                        <span className="text-slate-400 line-through text-lg mb-1">
                                            ₦{Number(course.price * 1.5).toLocaleString()}
                                        </span>
                                    )}
                                </div>

                                <button 
                                    onClick={handleBuy}
                                    disabled={buying}
                                    className="w-full bg-primary text-white py-3.5 rounded-md font-bold hover:bg-violet-700 transition shadow-lg shadow-violet-200 mb-3 disabled:bg-violet-300 disabled:cursor-not-allowed"
                                >
                                    {buying ? (
                                        <span className="flex items-center justify-center">
                                            <Loader className="animate-spin mr-2" size={20} /> Processing...
                                        </span>
                                    ) : (
                                        (accessGranted ? 'Continue Learning' : ((course.price == 0 || course.is_free_tier) ? 'Enroll for Free' : 'Buy Now'))
                                    )}
                                </button>
                                
                                <p className="text-center text-xs text-slate-400 mb-6">Lifetime Access • Money-Back Guarantee</p>

                                <div className="space-y-4 text-sm text-slate-600 mb-6 border-t border-slate-50 pt-6">
                                     <div className="flex justify-between">
                                         <div className="flex items-center"><Monitor size={16} className="mr-2"/> Access</div>
                                         <span className="font-bold text-dark">Lifetime</span>
                                     </div>
                                     <div className="flex justify-between">
                                         <div className="flex items-center"><FileText size={16} className="mr-2"/> Certificate</div>
                                         <span className="font-bold text-dark">Yes</span>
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