import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Award, Calendar, CheckCircle, XCircle, BookOpen } from 'lucide-react';
import api from '../../api/axios';

const QuizResultDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Initial state matching the expected API structure
    const [data, setData] = useState({ quiz_title: 'Loading...', attempts: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                console.log("Fetching results for quiz:", id); // DEBUG 1
                const response = await api.get(`/quiz/lecturer/${id}/results`);
                
                console.log("API Response:", response.data); // DEBUG 2
                
                // Safety check: Ensure attempts is always an array
                const safeData = {
                    ...response.data,
                    attempts: response.data.attempts || []
                };
                
                setData(safeData);
            } catch (err) {
                console.error("Failed to load results", err);
                setError("Failed to load quiz data. Please check your network or server logs.");
            } finally {
                setLoading(false);
            }
        };
        fetchResults();
    }, [id]);

    if (loading) return <div className="p-10 text-center text-slate-500">Loading Report...</div>;
    if (error) return <div className="p-10 text-center text-red-500 font-bold">{error}</div>;

    return (
        <div className="p-8 max-w-6xl mx-auto">
            {/* Header / Back Button */}
            <button onClick={() => navigate('/lecturer/quizzes')} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition">
                <ArrowLeft size={18} /> Back to Library
            </button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">{data.quiz_title}</h1>
                    <div className="flex items-center gap-2 text-slate-500 mt-2">
                        <BookOpen size={16} />
                        <span>Lesson: {data.lesson_title || 'N/A'}</span>
                    </div>
                </div>
                <div className="bg-violet-50 text-violet-900 px-5 py-3 rounded-xl border border-violet-100 font-bold">
                    {data.attempts?.length || 0} Student Attempt{data.attempts?.length !== 1 && 's'}
                </div>
            </div>

            {/* Results Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
                            <th className="p-4 font-bold">Student</th>
                            <th className="p-4 font-bold">Score</th>
                            <th className="p-4 font-bold">Performance</th>
                            <th className="p-4 font-bold">Date Taken</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {data.attempts && data.attempts.length > 0 ? (
                            data.attempts.map((attempt) => (
                                <tr key={attempt.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                                    {/* Student Info */}
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center text-slate-500">
                                                <User size={18} />
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-800">{attempt.user?.name || 'Unknown Student'}</div>
                                                <div className="text-slate-500 text-xs flex items-center gap-1">
                                                    <Mail size={10} /> {attempt.user?.email || 'N/A'}
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Score */}
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <Award size={18} className={attempt.score >= 70 ? "text-green-500" : "text-amber-500"} />
                                            <span className="font-bold text-lg text-slate-700">{attempt.score}%</span>
                                        </div>
                                    </td>

                                    {/* Pass/Fail Badge */}
                                    <td className="p-4">
                                        {attempt.score >= 70 ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                                <CheckCircle size={12} /> Passed
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">
                                                <XCircle size={12} /> Needs Improvement
                                            </span>
                                        )}
                                    </td>

                                    {/* Date */}
                                    <td className="p-4 text-slate-500">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} />
                                            {new Date(attempt.created_at).toLocaleDateString()}
                                        </div>
                                        <div className="text-xs text-slate-400 mt-0.5">
                                            {new Date(attempt.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="p-12 text-center text-slate-400">
                                    No students have taken this quiz yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default QuizResultDetail;