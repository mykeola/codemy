import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Loader, AlertCircle } from 'lucide-react';

const QuizTaker = ({ quizId, onFinish }) => {
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 1. Fetch Questions
    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                console.log(`Fetching quiz: /quiz/${quizId}/start`);
                const res = await api.get(`/quiz/${quizId}/start`);
                
                console.log("QUIZ DATA RECEIVED:", res.data);

                // --- CHECK FOR COMPLETION STATUS ---
                if (res.data.status === 'completed') {
                    onFinish(res.data.score, res.data.passed, true); 
                    setLoading(false);
                    return; 
                }

                const questionsData = res.data.questions || res.data || [];

                if (!Array.isArray(questionsData)) {
                    console.error("Expected array but got:", res.data);
                    setError("Server returned invalid or unexpected quiz data.");
                    setLoading(false);
                    return;
                }

                setQuestions(questionsData);
                setLoading(false);
            } catch (err) {
                console.error("Quiz Fetch Error:", err);
                if (err.response?.status === 404) {
                    setError("Quiz not found or link is broken.");
                } else {
                    setError("Failed to load quiz. Please try again.");
                }
                setLoading(false);
            }
        };

        if (quizId) fetchQuiz();
    }, [quizId, onFinish]);

    // 2. Handle Option Selection
    const handleSelect = (questionId, optionId) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: optionId
        }));
    };

    // 3. Submit Quiz
    const handleSubmit = async () => {
        if (Object.keys(answers).length < questions.length) {
            alert("Please answer all questions before submitting.");
            return;
        }

        try {
            const response = await api.post(`/quiz/${quizId}/submit`, {
                answers: answers
            });
            onFinish(response.data.score, response.data.passed);
        } catch (error) {
            alert("Submission failed. Check console.");
            console.error(error);
        }
    };

    if (loading) return <div className="p-8 text-center flex justify-center"><Loader className="animate-spin text-primary" /></div>;
    if (error) return <div className="p-8 text-center text-red-500 font-bold">{error}</div>;
    if (questions.length === 0) return <div className="p-8 text-center">No questions found for this quiz.</div>;

    return (
        <div className="quiz-container p-6 bg-white shadow-md rounded-md max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 border-b pb-4">Quiz Time</h2>
            
            {questions.map((q, index) => {
                // --- FIX: Normalize Options ---
                let parsedOptions = [];
                try {
                    // 1. Parse JSON if it's a string
                    const rawOptions = typeof q.options === 'string' ? JSON.parse(q.options) : q.options;

                    // 2. Normalize to Objects
                    if (Array.isArray(rawOptions)) {
                        parsedOptions = rawOptions.map((opt, i) => {
                            // If option is just a string "Paris", convert to { id: "Paris", text: "Paris" }
                            if (typeof opt === 'string') {
                                return { id: opt, text: opt }; 
                            }
                            // If it's already an object, ensure it has id/text properties
                            return { 
                                id: opt.id || opt.text || i, 
                                text: opt.option_text || opt.text || "Option" 
                            };
                        });
                    }
                } catch (e) {
                    console.error("Failed to parse options for question:", q.id, e);
                }

                return (
                    <div key={q.id} className="mb-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <h3 className="font-bold text-lg mb-4 text-slate-800">
                            {index + 1}. {q.question_text}
                        </h3>
                        
                        <div className="options-list flex flex-col gap-3">
                            {parsedOptions.length > 0 ? (
                                parsedOptions.map((opt, i) => (
                                    <label 
                                        key={i} 
                                        className={`flex items-center gap-3 p-3 rounded-md cursor-pointer border transition-colors
                                            ${answers[q.id] === opt.id 
                                                ? 'bg-blue-50 border-blue-500' 
                                                : 'bg-white border-gray-200 hover:bg-gray-50'
                                            }`}
                                    >
                                        <input 
                                            type="radio" 
                                            name={`q-${q.id}`} 
                                            value={opt.id}
                                            checked={answers[q.id] === opt.id}
                                            onChange={() => handleSelect(q.id, opt.id)}
                                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="text-slate-700">
                                            {opt.text}
                                        </span>
                                    </label>
                                ))
                            ) : (
                                <div className="text-red-500 text-sm flex items-center gap-2">
                                    <AlertCircle size={16} /> Options could not be loaded.
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}

            <button 
                onClick={handleSubmit}
                className="w-full mt-4 bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-lg"
            >
                Submit Answers
            </button>
        </div>
    );
};

export default QuizTaker;