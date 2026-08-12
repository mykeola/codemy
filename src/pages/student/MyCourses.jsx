import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, PlayCircle, Loader, User, Download, CreditCard } from 'lucide-react'; // Added CreditCard icon
import api from '../../api/axios';
import CertificateButton from '../../components/ui/CertificateButton'; // <--- IMPORT

const MyCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // --- STATE FOR ALERTS & PAYMENT DATA ---
    const [alertMessage, setAlertMessage] = useState(null);
    const [alertType, setAlertType] = useState('info'); // 'success', 'error', 'payment'
    const [paymentDetails, setPaymentDetails] = useState(null);
    const [eligibleCourses, setEligibleCourses] = useState([]);
    const [activeTab, setActiveTab] = useState('active');
    const [enrollingId, setEnrollingId] = useState(null);
    // ----------------------------
    
    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            try {
                const [activeRes, eligibleRes] = await Promise.all([
                    api.get('/student/courses'),
                    api.get('/student/eligible-courses')
                ]);
                setCourses(activeRes.data.data || []);
                setEligibleCourses(eligibleRes.data.data || []);
            } catch (error) {
                console.error("Failed to fetch courses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, []);

    const handleEnroll = async (courseId) => {
        setEnrollingId(courseId);
        try {
            const response = await api.post(`/student/courses/${courseId}/enroll`);
            setAlertMessage(response.data.message || "Enrolled successfully!");
            setAlertType('success');
            
            // Refresh data
            const activeRes = await api.get('/student/courses');
            const eligibleRes = await api.get('/student/eligible-courses');
            setCourses(activeRes.data.data || []);
            setEligibleCourses(eligibleRes.data.data || []);
            setActiveTab('active');
        } catch (error) {
            setAlertMessage(error.response?.data?.message || "Enrollment failed.");
            setAlertType('error');
        } finally {
            setEnrollingId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // --- NEW HANDLER FUNCTION ---
    // const handleDownloadCertificate = async (courseId, courseSlug) => {
    //     setAlertMessage(null); // Clear previous alerts
    //     setPaymentDetails(null);
        
    //     try {
    //         // Hitting the existing route: /api/student/courses/{courseId}/certificate
    //         const response = await api.get(`/student/courses/${courseId}/certificate`, {
    //             responseType: 'blob', 
    //         });

    //         // SUCCESS BLOCK (PDF Download)
    //         if (response.headers['content-type'] === 'application/pdf') {
                
    //             const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
    //             const link = document.createElement('a');
    //             link.href = url;
                
    //             const contentDisposition = response.headers['content-disposition'];
    //             let fileName = 'Certificate.pdf';
    //             if (contentDisposition) {
    //                 const matches = /filename="([^"]*)"/.exec(contentDisposition);
    //                 if (matches != null && matches[1]) {
    //                     fileName = matches[1];
    //                 }
    //             }
                
    //             link.setAttribute('download', fileName);
    //             document.body.appendChild(link);
    //             link.click();
    //             link.remove();
    //             window.URL.revokeObjectURL(url);
    //             setAlertMessage(`Certificate for ${courseSlug} started downloading!`);
    //             setAlertType('success');
    //         } else {
    //             setAlertMessage('Download failed: Unexpected server file response.');
    //             setAlertType('error');
    //         }

    //     } catch (error) {
    //         // ERROR BLOCK (Handle JSON responses from Controller)
    //         const errorResponse = error.response;
    //         if (errorResponse && errorResponse.data) {
                
    //             const reader = new FileReader();
    //             reader.onload = function() {
    //                 try {
    //                     const errorJson = JSON.parse(reader.result);
                        
    //                     if (errorResponse.status === 402 && errorJson.action_required === 'payment') {
    //                         setAlertMessage(errorJson.message || 'You need to pay for more attempts.');
    //                         setPaymentDetails({ // Store payment data
    //                             cost: errorJson.cost || 1000,
    //                             courseId: courseId,
    //                             // You might need other data like price_id, etc.
    //                         });
    //                         setAlertType('payment');
    //                     } else {
    //                         setAlertMessage(errorJson.message || 'An unexpected error occurred during validation.');
    //                         setAlertType('error');
    //                     }
    //                 } catch (e) {
    //                     setAlertMessage("An unknown error occurred. Check server logs.");
    //                     setAlertType('error');
    //                 }
    //             };
    //             reader.readAsText(errorResponse.data);
    //         } else {
    //             setAlertMessage(`Request failed: ${error.message}`);
    //             setAlertType('error');
    //         }
    //     }
    // };

    // Placeholder function for initiating payment (Replace with actual payment logic/redirect)
    
    const handlePaymentRequired = (data) => {
        setAlertMessage(data.message || "You have exhausted your free downloads.");
        setPaymentDetails({
            cost: data.cost || 1000,
            courseId: data.courseId
        });
        setAlertType('payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePayNow = async (cost, courseId) => {
        try {
            // 1. Initialize the retry payment on the backend
            const response = await api.post(`/student/courses/${courseId}/certificate-retry`, {
                amount: cost
            });

            // 2. Redirect the user to Paystack's payment page
            if (response.data.authorization_url) {
                window.location.href = response.data.authorization_url;
            } else {
                alert("Payment initialization failed. Please try again.");
            }
        } catch (error) {
            console.error("Retry payment error:", error);
            alert(error.response?.data?.message || "Something went wrong.");
        }
    };

    if (loading) return <div className="p-10 text-center text-slate-500">Loading your learning path...</div>;

    return (
        <div className="p-6">
            
            {/* --- Alert Display --- */}
            {alertMessage && (
                <div 
                    className={`p-4 mb-4 rounded-lg font-medium text-sm flex justify-between items-center ${
                        alertType === 'success' ? 'bg-emerald-100 text-emerald-800' : 
                        alertType === 'payment' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'
                    }`}
                >
                    <div>{alertMessage}</div>
                    
                    {/* PAY NOW BUTTON - Appears ONLY when alertType is 'payment' */}
                    {alertType === 'payment' && paymentDetails && (
                        <button 
                            onClick={() => handlePayNow(paymentDetails.cost, paymentDetails.courseId)}
                            className="flex items-center bg-yellow-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-yellow-700 transition ml-4 shrink-0"
                        >
                            <CreditCard size={18} className="mr-2" /> 
                            Pay Now (₦{paymentDetails.cost})
                        </button>
                    )}
                </div>
            )}
            {/* --- End Alert Display --- */}

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-dark">My Learning</h1>
                    <p className="text-slate-500 text-sm">Pick up where you left off or explore your pool.</p>
                </div>

                <div className="flex bg-slate-100 p-1 rounded-xl">
                    <button 
                        onClick={() => setActiveTab('active')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'active' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Active Learning
                    </button>
                    <button 
                        onClick={() => setActiveTab('pool')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'pool' ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Subscription Pool
                    </button>
                </div>
            </div>

            {activeTab === 'active' ? (
                courses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => {
                            const percent = Number(course.progress) || 0;
                            const isCompleted = percent === 100;
                            
                            return (
                                <div key={course.id} className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col h-full group">
                                    <div className="relative h-48 bg-slate-200 overflow-hidden">
                                        <img 
                                            src={course.thumbnail_url || `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500`} 
                                            alt={course.title} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                        />
                                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                                            <Link to={`/classroom/${course.slug || course.id}`} className="bg-white/90 p-3 rounded-full text-primary hover:scale-110 transition">
                                                <PlayCircle size={32} fill="currentColor" />
                                            </Link>
                                        </div>
                                        {isCompleted && (
                                            <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                                                COMPLETED
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="bg-emerald-50 text-emerald-600 text-xs font-bold px-2 py-1 rounded">
                                                {course.pivot?.access_type === 'enrolled' ? 'Enrolled' : 'Purchased'}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-dark mb-2 line-clamp-2 text-lg">{course.title}</h3>
                                        <div className="flex items-center text-sm text-slate-500 mb-4">
                                            <User size={14} className="mr-1" />
                                            <span>{course.lecturer?.name || 'Instructor'}</span>
                                        </div>
                                        <div className="mt-auto pt-4 border-t border-slate-50">
                                            <div className="flex justify-between text-xs mb-1.5 text-slate-500 font-medium">
                                                <span className={isCompleted ? "text-emerald-600 font-bold" : ""}>{course.progress}% Complete</span>
                                            </div>
                                            <div className="w-full bg-slate-100 rounded-full h-2 mb-4 overflow-hidden">
                                                <div className={`h-full rounded-full transition-all duration-700 ${course.progress === 100 ? 'bg-emerald-500' : 'bg-primary'}`} style={{ width: `${course.progress}%` }}></div>
                                            </div>
                                            {isCompleted ? (
                                                <CertificateButton courseId={course.id} courseSlug={course.slug} progress={course.progress} onPaymentRequired={handlePaymentRequired} className="w-full" />
                                            ) : (
                                                <Link to={`/classroom/${course.slug || course.id}`} className="block w-full text-center font-bold py-3 rounded-lg transition shadow-md bg-primary text-white hover:bg-violet-700 shadow-violet-100">Continue Learning</Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400"><BookOpen size={24} /></div>
                        <h3 className="text-lg font-bold text-dark mb-1">No Active Courses</h3>
                        <p className="text-slate-500 mb-6">You aren't currently studying any courses.</p>
                        <button onClick={() => setActiveTab('pool')} className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-violet-700 transition">Browse Your Pool</button>
                    </div>
                )
            ) : (
                eligibleCourses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {eligibleCourses.map((course) => (
                            <div key={course.id} className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col h-full group">
                                <div className="relative h-48 bg-slate-200 overflow-hidden">
                                    <img 
                                        src={course.thumbnail_url || `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500`} 
                                        alt={course.title} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 text-primary text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-tighter">
                                        Eligible
                                    </div>
                                </div>
                                <div className="p-5 flex-1 flex flex-col">
                                    <h3 className="font-bold text-dark mb-2 line-clamp-2 text-lg">{course.title}</h3>
                                    <p className="text-slate-500 text-sm line-clamp-2 mb-4">{course.description}</p>
                                    <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                                        <div className="text-xs font-bold text-slate-400 uppercase">{course.lessons_count || 0} Lessons</div>
                                        <button 
                                            disabled={enrollingId === course.id}
                                            onClick={() => handleEnroll(course.id)}
                                            className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg text-sm font-bold hover:bg-emerald-600 hover:text-white transition-all duration-300 disabled:opacity-50"
                                        >
                                            {enrollingId === course.id ? 'Enrolling...' : 'Claim Course'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400"><BookOpen size={24} /></div>
                        <h3 className="text-lg font-bold text-dark mb-1">Pool is Empty</h3>
                        <p className="text-slate-500 mb-6">No new eligible courses found in your subscription pool.</p>
                        <Link to="/courses" className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-violet-700 transition">Explore Marketplace</Link>
                    </div>
                )
            )}
        </div>
    );
};

export default MyCourses;