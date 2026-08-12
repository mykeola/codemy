import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    Play, CheckCircle, ChevronLeft, Menu, X, 
    FileText, HelpCircle, ArrowRight,
    Music, Download, File, MessageCircle, Star
} from 'lucide-react';
import api from '../../api/axios';
import QuizTaker from './QuizTaker'; 
import CertificateButton from '../../components/ui/CertificateButton';
import CourseForum from './CourseForum';
import { API_BASE_URL } from '../../utils/imageHelper';

const LessonPlayer = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();

    // --- DATA STATE ---
    const [user, setUser] = useState(null);
    const [course, setCourse] = useState(null);
    const [currentLesson, setCurrentLesson] = useState(null);
    const [completedLessonIds, setCompletedLessonIds] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // --- UI STATE ---
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [viewMode, setViewMode] = useState('learning'); // 'learning' (Video) or 'quiz' (QuizTaker)

    // --- QUIZ RESULTS STATE ---
    const [quizScore, setQuizScore] = useState(null); 
    const [quizPassed, setQuizPassed] = useState(null);

    // 1. Fetch Data
    useEffect(() => {
        const loadClassroom = async () => {
            try {
                setLoading(true);
                const [courseRes, progressRes, userRes] = await Promise.all([
                    api.get(`/courses/${courseId}`),
                    api.get(`/student/courses/${courseId}/progress`),
                    api.get(`/auth/student/me`) // Fetch current user for chat identity
                ]);

                const courseData = courseRes.data.data;
                setCourse(courseData);
                setUser(userRes.data);

                // Default to first lesson
                if (courseData.lessons && courseData.lessons.length > 0) {
                    setCurrentLesson(courseData.lessons[0]);
                }

                // Load progress
                const completedIds = progressRes.data.completed_lessons 
                    ? progressRes.data.completed_lessons.map(l => l.id) 
                    : [];
                setCompletedLessonIds(completedIds);

            } catch (error) {
                console.error("Classroom Load Error:", error);
                if (error.response?.status === 403 || error.response?.status === 401) {
                    alert("You must be enrolled to access this classroom.");
                    navigate(`/courses/${courseId}`);
                }
            } finally {
                setLoading(false);
            }
        };
        loadClassroom();
    }, [courseId, navigate]);
    
    // 2. Reset View Mode when Lesson Changes
    useEffect(() => {
        setViewMode('learning'); // Always start with video when changing lessons
        setQuizScore(null);
        setQuizPassed(null);
    }, [currentLesson]);

    // 3. Mark Lesson Complete (Only called if no quiz, or after passing quiz)
    const markLessonAsComplete = async () => {
        if (!currentLesson) return;
        try {
            await api.post(`/student/lessons/${currentLesson.id}/complete`);
            if (!completedLessonIds.includes(currentLesson.id)) {
                setCompletedLessonIds(prev => [...prev, currentLesson.id]);
            }
        } catch (error) {
            console.error("Failed to mark complete", error);
        }
    };

    // 4. Handle "Proceed" Button Click
    const handleProceed = () => {
        // If lesson has a quiz, switch to Quiz Mode
        if (currentLesson?.quiz_id) {
            setViewMode('quiz');
        } else {
            // No quiz? Just mark complete.
            markLessonAsComplete();
            // Optional: Auto-advance to next lesson here
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center text-slate-500">Loading Classroom...</div>;
    if (!course) return null;

    const isLessonCompleted = currentLesson && completedLessonIds.includes(currentLesson.id);

    return (
        <div className="flex h-screen bg-slate-100 font-sans overflow-hidden">
            
            {/* --- LEFT: MAIN CONTENT AREA --- */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                
                {/* Mobile Header */}
                <div className="bg-white border-b p-4 flex justify-between items-center md:hidden z-20">
                    <button onClick={() => navigate('/my-courses')} className="text-slate-600"><ChevronLeft /></button>
                    <span className="font-bold truncate px-2">{course.title}</span>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? <X /> : <Menu />}</button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-4xl mx-auto">
                        
                        {/* --- DYNAMIC PLAYER WRAPPER --- */}
                        <div className="bg-black rounded-xl overflow-hidden shadow-2xl aspect-video mb-6 relative group">
                            
                            {/* VIEW 1: QUIZ MODE */}
                            {viewMode === 'quiz' && currentLesson?.quiz_id ? (
                                <div className="w-full h-full bg-white overflow-y-auto p-6">
                                    <button 
                                        onClick={() => setViewMode('learning')} 
                                        className="mb-4 text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"
                                    >
                                        <ChevronLeft size={14} /> Back to Video
                                    </button>

                                    {quizScore !== null ? (
                                        <div className="p-10 text-center flex flex-col items-center justify-center h-full">
                                            <h1 className="text-3xl font-extrabold mb-2 text-slate-800">
                                                {quizPassed ? '🎉 Quiz Passed!' : '❌ Quiz Failed'}
                                            </h1>
                                            <p className="text-lg text-slate-600 mb-6">
                                                Score: <span className={quizPassed ? 'text-green-600' : 'text-red-600'}>{quizScore}%</span>
                                            </p>
                                            {quizPassed ? (
                                                 <div className="flex flex-col gap-2">
                                                    <p className="text-slate-500 mb-4">Lesson marked as complete.</p>
                                                    <button onClick={() => setViewMode('learning')} className="bg-slate-100 px-6 py-2 rounded-lg font-bold">Review Material</button>
                                                 </div>
                                            ) : (
                                                <button onClick={() => { setQuizScore(null); }} className="bg-primary text-white px-6 py-2 rounded-lg font-bold">Retake Quiz</button>
                                            )}
                                        </div>
                                    ) : (
                                        <QuizTaker 
                                            quizId={currentLesson.quiz_id} 
                                            onFinish={(score, passed) => {
                                                setQuizScore(score);
                                                setQuizPassed(passed);
                                                if (passed) markLessonAsComplete();
                                            }} 
                                        />
                                    )}
                                </div>
                            ) : (
                                /* VIEW 2: LEARNING MODE (Video/Content) */
                                currentLesson?.video_url ? (
                                    <iframe 
                                        src={currentLesson.video_url} 
                                        className="w-full h-full" 
                                        title={currentLesson.title}
                                        allowFullScreen
                                        frameBorder="0"
                                    ></iframe>
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-white flex-col">
                                        <FileText size={48} className="mb-4 opacity-50" />
                                        <p>No video content. Read the description below.</p>
                                    </div>
                                )
                            )}
                        </div>

                        {/* --- LESSON INFO & ACTIONS --- */}
                        {currentLesson && (
                            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                    <div>
                                        <h1 className="text-2xl font-bold text-slate-800 mb-1">{currentLesson.title}</h1>
                                        <p className="text-slate-500 text-sm">
                                            Lesson {course.lessons.findIndex(l => l.id === currentLesson.id) + 1}
                                        </p>
                                    </div>

                                    {/* DYNAMIC ACTION BUTTON */}
                                    <div className="flex gap-3">
                                        {/* If Quiz exists, allow manual toggle */}
                                        {currentLesson.quiz_id && viewMode === 'learning' && (
                                            <button 
                                                onClick={() => setViewMode('quiz')}
                                                className="flex items-center px-6 py-3 rounded-lg font-bold bg-violet-100 text-violet-700 hover:bg-violet-200 transition"
                                            >
                                                <HelpCircle size={18} className="mr-2" /> Take Quiz
                                            </button>
                                        )}

                                        {/* Main Progression Button */}
                                        <button 
                                            onClick={handleProceed}
                                            disabled={isLessonCompleted && viewMode === 'learning'}
                                            className={`flex items-center px-6 py-3 rounded-lg font-bold transition shadow-sm
                                                ${isLessonCompleted 
                                                    ? 'bg-emerald-100 text-emerald-700 cursor-default border border-emerald-200' 
                                                    : 'bg-primary text-white hover:bg-violet-700'
                                                }
                                            `}
                                        >
                                            {isLessonCompleted ? (
                                                <><CheckCircle size={20} className="mr-2" /> Completed</>
                                            ) : (
                                                currentLesson.quiz_id && viewMode === 'learning' 
                                                    ? <><ArrowRight size={20} className="mr-2" /> Proceed to Quiz</>
                                                    : "Mark as Complete"
                                            )}
                                        </button>
                                    </div>
                                </div>
                                
                                {/* --- LESSON DESCRIPTION --- */}
                                <div className="prose max-w-none text-slate-600 border-t pt-4">
                                    <h3 className="text-lg font-bold text-slate-800 mb-2">Description</h3>
                                    <p>{currentLesson.description || "No description provided."}</p>
                                </div>

                                {/* --- 🚀 NEW: STUDY MATERIALS SECTION --- */}
                                {currentLesson.materials && currentLesson.materials.length > 0 && (
                                    <div className="mt-8 pt-6 border-t border-slate-100">
                                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                            <FileText size={20} className="text-primary" />
                                            Study Materials
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {currentLesson.materials.map((file) => (
                                                <div 
                                                    key={file.id} 
                                                    className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-primary/30 transition-colors group"
                                                >
                                                    <div className="flex items-center gap-3 overflow-hidden">
                                                        <div className="p-2 bg-white rounded-lg shadow-sm group-hover:bg-violet-50 transition-colors">
                                                            {/* Logic to choose icon based on file type */}
                                                            {['mp3', 'wav', 'aac'].includes(file.file_type) ? (
                                                                <Music size={18} className="text-violet-600" />
                                                            ) : (
                                                                <File size={18} className="text-slate-500" />
                                                            )}
                                                        </div>
                                                        <div className="overflow-hidden">
                                                            <p className="text-sm font-bold text-slate-700 truncate" title={file.title}>
                                                                {file.title}
                                                            </p>
                                                            <p className="text-[10px] uppercase font-black text-slate-400">
                                                                {file.file_type}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Download Link */}
                                                    <a 
                                                        href={`${API_BASE_URL}/storage/${file.file_path}`} 
                                                        download 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="p-2 text-slate-400 hover:text-primary transition-colors"
                                                    >
                                                        <Download size={18} />
                                                    </a>

                                                    
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

<br />
                                <CourseForum 
                                className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
                                courseId={courseId} 
                                currentUser={user} 
                                />

                            </div>
                        )}


                    </div>
                </div>
            </div>

            {/* --- RIGHT: SIDEBAR --- */}
            <div className={`
                fixed md:relative top-0 right-0 h-full w-80 bg-white border-l border-slate-200 shadow-xl md:shadow-none transform transition-transform duration-300 z-30 flex flex-col
                ${sidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
            `}>
                <div className="p-5 border-b border-slate-100 bg-slate-50">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-bold text-slate-800">Course Content</h2>
                        <button onClick={() => navigate('/my-courses')} className="text-xs text-primary font-bold hover:underline">Back</button>
                    </div>
                    
                    <div className="text-xs font-semibold text-slate-500 mb-1 flex justify-between">
                        <span>{Math.round((completedLessonIds.length / course.lessons.length) * 100)}%</span>
                        <span>{completedLessonIds.length}/{course.lessons.length}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-4">
                        <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${(completedLessonIds.length / course.lessons.length) * 100}%` }}></div>
                    </div>

                     <CertificateButton 
                        courseId={courseId}
                        courseSlug={course.slug}
                        progress={Math.round((completedLessonIds.length / course.lessons.length) * 100)}
                        className="w-full"
                    />
                </div>

                <div className="flex-1 overflow-y-auto">
                    {course.lessons.map((lesson, idx) => {
                        const isActive = currentLesson?.id === lesson.id;
                        const isCompleted = completedLessonIds.includes(lesson.id);
                        const hasQuiz = !!lesson.quiz_id;

                        return (
                            <button
                                key={lesson.id}
                                onClick={() => {
                                    setCurrentLesson(lesson);
                                    if (window.innerWidth < 768) setSidebarOpen(false);
                                }}
                                className={`w-full text-left p-4 border-b border-slate-50 hover:bg-slate-50 transition flex gap-3
                                    ${isActive ? 'bg-violet-50 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}
                                `}
                            >
                                <div className="mt-0.5">
                                    {isCompleted ? <CheckCircle size={18} className="text-emerald-500" /> : 
                                     isActive ? <Play size={18} className="text-primary fill-current" /> :
                                     <div className="w-[18px] h-[18px] rounded-full border-2 border-slate-300 flex items-center justify-center text-[10px] text-slate-400 font-bold">{idx + 1}</div>
                                    }
                                </div>
                                
                                <div>
                                    <h4 className={`text-sm font-medium leading-tight mb-1 ${isActive ? 'text-primary' : 'text-slate-700'}`}>{lesson.title}</h4>
                                    <div className="flex items-center text-xs text-slate-400 space-x-2">
                                        <span>{lesson.duration || "10 min"}</span>
                                        {hasQuiz && <span className="bg-violet-100 text-violet-600 px-1.5 rounded text-[10px] font-bold">QUIZ</span>}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
            
            {sidebarOpen && <div className="fixed inset-0 bg-black/20 z-20 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
        </div>
    );
};

export default LessonPlayer;