import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const Result = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state || !state.result || !state.quiz) {
        return (
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <p>No result found.</p>
                <Button onClick={() => navigate('/dashboard')} style={{ marginTop: '1rem' }}>Go to Dashboard</Button>
            </div>
        );
    }

    const { result, quiz } = state;
    const percentage = Math.round((result.score / result.totalQuestions) * 100);

    // Grade color
    let gradeColor = 'var(--error-color)';
    if (percentage >= 80) gradeColor = 'var(--success-color)';
    else if (percentage >= 50) gradeColor = '#facc15'; // yellow/orange

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '2rem' }}>
            <Card style={{ textAlign: 'center', padding: '3rem', marginBottom: '2rem' }}>
                <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Quiz Completed!</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>You have finished <strong style={{ color: 'var(--text-main)' }}>{quiz.title}</strong></p>

                <div style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    border: `6px solid ${gradeColor}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: '0 auto 2rem'
                }}>
                    <span style={{ fontSize: '3rem', fontWeight: 'bold', lineHeight: 1 }}>{percentage}%</span>
                    <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Score</span>
                </div>

                <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                    You got <strong style={{ color: gradeColor }}>{result.score}</strong> out of <strong>{result.totalQuestions}</strong> correct.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
                    <Button variant="secondary" onClick={() => navigate(`/take-quiz/${quiz.id}`)}>Retake Quiz</Button>
                </div>
            </Card>

            <h3 style={{ marginBottom: '1rem', marginLeft: '0.5rem' }}>Review Answers</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {quiz.questions.map((q, index) => {
                    const userAnswerIndex = result.answers[index];
                    const isCorrect = userAnswerIndex === q.correctAnswerIndex;

                    return (
                        <Card key={index} style={{ borderLeft: `4px solid ${isCorrect ? 'var(--success-color)' : 'var(--error-color)'}` }}>
                            <p style={{ fontWeight: 'bold', marginBottom: '1rem' }}>{index + 1}. {q.text}</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {q.options.map((option, oIndex) => {
                                    let optionStyle = { padding: '0.5rem 1rem', borderRadius: '4px', opacity: 0.7 };
                                    let icon = null;

                                    if (oIndex === q.correctAnswerIndex) {
                                        optionStyle = { ...optionStyle, background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', opacity: 1 };
                                        icon = '✓';
                                    }
                                    if (oIndex === userAnswerIndex && !isCorrect) {
                                        optionStyle = { ...optionStyle, background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', opacity: 1 };
                                        icon = '✗';
                                    }

                                    return (
                                        <div key={oIndex} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...optionStyle }}>
                                            <span>{option}</span>
                                            {icon && <span style={{ fontWeight: 'bold' }}>{icon}</span>}
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default Result;
