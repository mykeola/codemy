// src/pages/lecturer/CreateQuiz.jsx
import { useState, useEffect } from 'react'; // Added useEffect
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Save, Plus, Trash, CheckCircle } from 'lucide-react';
import api from '../../api/axios';

const CreateQuiz = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    // 1. GET IDs FROM URL
    const courseId = searchParams.get('courseId');
    const urlLessonId = searchParams.get('lessonId'); // <--- ADD THIS

    const [step, setStep] = useState(1); 
    const [quizId, setQuizId] = useState(null);
    const [lessons, setLessons] = useState([]); 

    // Step 1 State
    const [quizData, setQuizData] = useState({
        title: '',
        course_id: courseId || '',    
        // 2. AUTO-SELECT LOGIC
        // Convert string "5" from URL to number 5 so dropdown matches
        lesson_id: urlLessonId ? Number(urlLessonId) : '', 
        duration_minutes: 30,
        questions_to_show: 10 
    });

    // Step 2 State
    const [questions, setQuestions] = useState([
        { question_text: '', options: ['', '', '', ''], correct_option_index: 0 }
    ]);

    // 1. FETCH LESSONS ON LOAD (To populate dropdown)
    useEffect(() => {
        const fetchLessons = async () => {
            if (!courseId) return;
            try {
                // We fetch the course details to get the list of lessons
                const response = await api.get(`/courses/${courseId}`);
                // Adjust based on your API structure (e.g. response.data.data.lessons)
                setLessons(response.data.data.lessons || []);
            } catch (error) {
                console.error("Failed to load lessons", error);
            }
        };
        fetchLessons();
    }, [courseId]);


    // --- STEP 1: CREATE QUIZ METADATA ---
    const handleCreateQuiz = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/quiz/create', quizData);
            setQuizId(response.data.id); 
            setStep(2); 
        } catch (error) {
            console.error(error);
            // specific error handling
            if (error.response && error.response.data.errors) {
                 alert("Error: " + JSON.stringify(error.response.data.errors));
            } else {
                 alert("Failed to create quiz.");
            }
        }
    };

    // --- STEP 2: ADD QUESTIONS ---
    const handleAddQuestion = () => {
        setQuestions([...questions, { question_text: '', options: ['', '', '', ''], correct_option_index: 0 }]);
    };

    const updateQuestion = (index, field, value) => {
        const newQuestions = [...questions];
        newQuestions[index][field] = value;
        setQuestions(newQuestions);
    };

    const updateOption = (qIndex, oIndex, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex] = value;
        setQuestions(newQuestions);
    };

    const handleSaveQuestions = async () => {
        try {
            // 1. Transform the data to match Backend requirements
            const formattedQuestions = questions.map(q => ({
                question_text: q.question_text,
                options: q.options, // Send the array of options
                // CONVERSION: Get the actual text of the correct option using the index
                correct_answer: q.options[q.correct_option_index] 
            }));

            // 2. Send the formatted payload
            await api.post(`/quiz/${quizId}/questions`, { questions: formattedQuestions });
            
            alert("Quiz published successfully!");
            navigate('/lecturer/courses');
        } catch (error) {
            console.error(error);
            if (error.response && error.response.data.errors) {
                // Show specific validation error from backend
                alert("Error: " + JSON.stringify(error.response.data.errors));
            } else {
                alert("Failed to save questions.");
            }
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Create New Quiz</h1>

            {/* STEP 1: QUIZ DETAILS */}
            {step === 1 && (
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <h2 className="text-lg font-bold mb-4 text-violet-900">Step 1: Quiz Details</h2>
                    <form onSubmit={handleCreateQuiz} className="space-y-4">
                        
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-bold text-slate-700">Quiz Title</label>
                            <input 
                                type="text" 
                                className="w-full p-2 border rounded-lg" 
                                required
                                value={quizData.title}
                                onChange={e => setQuizData({...quizData, title: e.target.value})}
                            />
                        </div>

                        {/* Lesson Selection (Dropdown) */}
                        <div>
                            <label className="block text-sm font-bold text-slate-700">Attach to Lesson</label>
                            <select 
                                className="w-full p-2 border rounded-lg bg-white" 
                                required
                                value={quizData.lesson_id}
                                onChange={e => setQuizData({
                                    ...quizData, 
                                    // lesson_id: e.target.value
                                    lesson_id: Number(e.target.value)
                                })}
                            >
                                {/* <option value="">-- Select a Lesson --</option> */}
                                {lessons.map(lesson => (
                                    <option key={lesson.id} value={lesson.id}>
                                        {lesson.title}
                                    </option>
                                ))}
                            </select>
                            {lessons.length === 0 && <p className="text-xs text-red-500 mt-1">No lessons found. Please add lessons to the course first.</p>}
                        </div>

                        {/* Settings Row */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700">Duration (Minutes)</label>
                                <input 
                                    type="number" 
                                    className="w-full p-2 border rounded-lg" 
                                    value={quizData.duration_minutes}
                                    onChange={e => setQuizData({...quizData, duration_minutes: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700">Questions to Show</label>
                                <input 
                                    type="number" 
                                    className="w-full p-2 border rounded-lg" 
                                    placeholder="e.g. 10"
                                    required
                                    value={quizData.questions_to_show}
                                    onChange={e => setQuizData({...quizData, questions_to_show: e.target.value})}
                                />
                                <p className="text-xs text-slate-500 mt-1">How many questions per attempt?</p>
                            </div>
                        </div>

                        {/* Hidden Course ID */}
                        <input type="hidden" value={quizData.course_id} />

                        <button type="submit" className="bg-violet-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-violet-800 w-full mt-4">
                            Next: Add Questions
                        </button>
                    </form>
                </div>
            )}

            {/* STEP 2: QUESTIONS */}
            {step === 2 && (
                <div className="space-y-6">
                    {questions.map((q, qIndex) => (
                        <div key={qIndex} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <div className="flex justify-between mb-4">
                                <h3 className="font-bold text-slate-700">Question {qIndex + 1}</h3>
                                {questions.length > 1 && (
                                    <button onClick={() => {
                                        const n = [...questions]; n.splice(qIndex, 1); setQuestions(n);
                                    }} className="text-red-500 hover:text-red-700"><Trash size={18}/></button>
                                )}
                            </div>

                            <input 
                                type="text" 
                                placeholder="Enter question here..."
                                className="w-full p-3 border rounded-lg mb-4 bg-slate-50 font-medium"
                                value={q.question_text}
                                onChange={(e) => updateQuestion(qIndex, 'question_text', e.target.value)}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {q.options.map((opt, oIndex) => (
                                    <div key={oIndex} className="flex items-center gap-2">
                                        <input 
                                            type="radio"
                                            name={`correct-${qIndex}`}
                                            checked={q.correct_option_index === oIndex}
                                            onChange={() => updateQuestion(qIndex, 'correct_option_index', oIndex)}
                                        />
                                        <input 
                                            type="text" 
                                            placeholder={`Option ${oIndex + 1}`}
                                            className="w-full p-2 border rounded-lg text-sm"
                                            value={opt}
                                            onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="flex gap-4">
                        <button onClick={handleAddQuestion} className="flex items-center gap-2 text-violet-900 font-bold px-4 py-2 border border-violet-200 rounded-lg hover:bg-violet-50">
                            <Plus size={18} /> Add Question
                        </button>
                        <button onClick={handleSaveQuestions} className="flex items-center gap-2 bg-green-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-green-700 ml-auto">
                            <CheckCircle size={18} /> Publish Quiz
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CreateQuiz;