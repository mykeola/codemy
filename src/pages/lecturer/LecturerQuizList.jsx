import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileQuestion, BarChart2, BookOpen, Clock } from 'lucide-react';
import api from '../../api/axios'; // Ensure path is correct

const LecturerQuizList = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                // Correct Endpoint based on your routes: /api/quiz/lecturer/all
                const response = await api.get('/quiz/lecturer/all');
                setQuizzes(response.data.data);
            } catch (error) {
                console.error("Failed to fetch quizzes", error);
            } finally {
                setLoading(false);
            }
        };
        fetchQuizzes();
    }, []);

    if (loading) return <div className="p-10 text-center text-slate-500">Loading your library...</div>;

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-slate-900">My Quiz Library</h1>
            </div>

            {quizzes.length === 0 ? (
                <div className="text-center p-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <FileQuestion size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-700">No Quizzes Yet</h3>
                    <p className="text-slate-500">Add quizzes to your lessons to see them here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map((quiz) => (
                        <div key={quiz.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition">
                            {/* Card Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-violet-100 text-violet-700 rounded-lg">
                                    <FileQuestion size={24} />
                                </div>
                                <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded flex items-center gap-1">
                                    <Clock size={12} /> {quiz.duration_minutes}m
                                </span>
                            </div>
                            
                            {/* Content */}
                            <h3 className="font-bold text-lg text-slate-800 mb-1 line-clamp-1">{quiz.title}</h3>
                            
                            <div className="text-sm text-slate-500 flex items-center gap-2 mb-2">
                                <BookOpen size={14} />
                                <span className="truncate max-w-[200px]">
                                    {quiz.lesson?.title || "Unknown Lesson"}
                                </span>
                            </div>

                            <p className="text-xs text-slate-400 mb-6">
                                {quiz.questions_count} Questions • {quiz.questions_to_show} Shown per attempt
                            </p>

                            {/* Action Button */}
                            <button 
                                onClick={() => navigate(`/lecturer/quizzes/${quiz.id}/results`)}
                                className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-2.5 rounded-lg hover:bg-slate-800 transition font-medium text-sm"
                            >
                                <BarChart2 size={16} /> View Student Results
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LecturerQuizList;