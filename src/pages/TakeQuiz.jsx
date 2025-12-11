import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getQuizzes, saveResult } from '../services/data';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';

const TakeQuiz = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [quiz, setQuiz] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({}); // { questionIndex: optionIndex }
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const quizzes = getQuizzes();
        const foundQuiz = quizzes.find(q => q.id === id);
        if (foundQuiz) {
            setQuiz(foundQuiz);
        } else {
            // Handle quiz not found
            navigate('/dashboard');
        }
    }, [id, navigate]);

    const handleOptionSelect = (optionIndex) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [currentQuestionIndex]: optionIndex
        });
    };

    const handleNext = () => {
        if (currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            finishQuiz();
        }
    };

    const finishQuiz = () => {
        // Calculate score
        let score = 0;
        quiz.questions.forEach((q, index) => {
            if (selectedAnswers[index] === q.correctAnswerIndex) {
                score++;
            }
        });

        const result = {
            quizId: quiz.id,
            quizTitle: quiz.title,
            userId: user?.id,
            score: score,
            totalQuestions: quiz.questions.length,
            answers: selectedAnswers,
            timestamp: new Date().toISOString()
        };

        saveResult(result);
        // Pass result state to result page to avoid refetching complex logic immediately
        navigate('/result', { state: { result, quiz } });
    };

    if (!quiz) return <div style={{ textAlign: 'center', marginTop: '3rem' }}>Loading quiz...</div>;

    const currentQuestion = quiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h2 className="text-gradient" style={{ marginBottom: '0.5rem' }}>{quiz.title}</h2>
                <div style={{ height: '6px', width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${progress}%`, background: 'var(--accent-color)', transition: 'width 0.3s ease' }}></div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Question {currentQuestionIndex + 1} of {quiz.questions.length}
                </div>
            </div>

            <Card style={{ padding: '2.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '2rem' }}>{currentQuestion.text}</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {currentQuestion.options.map((option, index) => (
                        <div
                            key={index}
                            onClick={() => handleOptionSelect(index)}
                            style={{
                                padding: '1rem 1.5rem',
                                borderRadius: 'var(--radius-sm)',
                                background: selectedAnswers[currentQuestionIndex] === index ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255,255,255,0.05)',
                                border: `1px solid ${selectedAnswers[currentQuestionIndex] === index ? 'var(--primary-color)' : 'var(--glass-border)'}`,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center'
                            }}
                        >
                            <div style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                border: `2px solid ${selectedAnswers[currentQuestionIndex] === index ? 'var(--primary-color)' : 'var(--text-muted)'}`,
                                marginRight: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {selectedAnswers[currentQuestionIndex] === index && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary-color)' }}></div>}
                            </div>
                            {option}
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        onClick={handleNext}
                        disabled={selectedAnswers[currentQuestionIndex] === undefined}
                        style={{ opacity: selectedAnswers[currentQuestionIndex] === undefined ? 0.5 : 1 }}
                    >
                        {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default TakeQuiz;
