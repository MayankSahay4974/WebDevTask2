import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getQuizzes } from '../services/data';
import Button from '../components/Button';
import Card from '../components/Card';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [quizzes, setQuizzes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setQuizzes(getQuizzes());
    }, []);

    const handleCreateQuiz = () => {
        navigate('/create-quiz');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome back, <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{user?.name}</span>!</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Button onClick={handleCreateQuiz}>+ Create Quiz</Button>
                    <Button variant="secondary" onClick={logout}>Logout</Button>
                </div>
            </div>

            <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Available Quizzes</h3>

            {quizzes.length === 0 ? (
                <Card style={{ textAlign: 'center', padding: '3rem' }}>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>No quizzes available yet. Be the first to create one!</p>
                    <Button onClick={handleCreateQuiz}>Create Your First Quiz</Button>
                </Card>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                    {quizzes.map((quiz) => (
                        <Card key={quiz.id} className="quiz-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{quiz.title}</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>{quiz.description || 'No description provided.'}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{quiz.questions?.length || 0} Questions</span>
                                <Link to={`/take-quiz/${quiz.id}`} style={{ textDecoration: 'none' }}>
                                    <Button variant="secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Take Quiz</Button>
                                </Link>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
