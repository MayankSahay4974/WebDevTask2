import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveQuiz } from '../services/data';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';

const CreateQuiz = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([
        { id: 1, text: '', options: [{ id: 1, text: '' }, { id: 2, text: '' }], correctAnswerIndex: 0 }
    ]);
    const [error, setError] = useState('');

    const handleAddQuestion = () => {
        setQuestions([
            ...questions,
            {
                id: Date.now(),
                text: '',
                options: [{ id: Date.now() + 1, text: '' }, { id: Date.now() + 2, text: '' }],
                correctAnswerIndex: 0
            }
        ]);
    };

    const handleRemoveQuestion = (index) => {
        if (questions.length === 1) return;
        const newQuestions = [...questions];
        newQuestions.splice(index, 1);
        setQuestions(newQuestions);
    };

    const handleQuestionChange = (index, value) => {
        const newQuestions = [...questions];
        newQuestions[index].text = value;
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex, oIndex, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex].text = value;
        setQuestions(newQuestions);
    };

    const handleCorrectAnswerChange = (qIndex, oIndex) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].correctAnswerIndex = oIndex;
        setQuestions(newQuestions);
    };

    const handleAddOption = (qIndex) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options.push({ id: Date.now(), text: '' });
        setQuestions(newQuestions);
    };

    const handleRemoveOption = (qIndex, oIndex) => {
        if (questions[qIndex].options.length <= 2) return;
        const newQuestions = [...questions];
        newQuestions[qIndex].options.splice(oIndex, 1);
        // Adjust correct answer index if needed (simple logic: reset to 0 if removed selected)
        if (newQuestions[qIndex].correctAnswerIndex === oIndex) {
            newQuestions[qIndex].correctAnswerIndex = 0;
        } else if (newQuestions[qIndex].correctAnswerIndex > oIndex) {
            newQuestions[qIndex].correctAnswerIndex--;
        }
        setQuestions(newQuestions);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!title.trim()) {
            setError('Quiz title is required');
            return;
        }

        // Validate questions
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            if (!q.text.trim()) {
                setError(`Question ${i + 1} can't be empty`);
                return;
            }
            for (let j = 0; j < q.options.length; j++) {
                if (!q.options[j].text.trim()) {
                    setError(`Option ${j + 1} in Question ${i + 1} can't be empty`);
                    return;
                }
            }
        }

        const quizData = {
            title,
            description,
            questions: questions.map(q => ({
                text: q.text,
                options: q.options.map(o => o.text),
                correctAnswerIndex: q.correctAnswerIndex
            }))
        };

        saveQuiz(quizData);
        navigate('/dashboard');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 className="text-gradient">Create New Quiz</h2>
                <Button variant="secondary" onClick={() => navigate('/dashboard')}>Cancel</Button>
            </div>

            <form onSubmit={handleSubmit}>
                <Card style={{ marginBottom: '2rem' }}>
                    <Input
                        label="Quiz Title"
                        placeholder="e.g., General Knowledge Trivia"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <div style={{ marginTop: '1rem' }}>
                        <label htmlFor="desc">Description (Optional)</label>
                        <textarea
                            id="desc"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Briefly describe your quiz..."
                            rows="3"
                            style={{ fontFamily: 'inherit' }}
                        />
                    </div>
                    {error && <div style={{ color: 'var(--error-color)', marginTop: '1rem' }}>{error}</div>}
                </Card>

                {questions.map((q, qIndex) => (
                    <Card key={q.id} className="glass-panel" style={{ marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <h4 style={{ color: 'var(--accent-color)' }}>Question {qIndex + 1}</h4>
                            {questions.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveQuestion(qIndex)}
                                    style={{ background: 'none', border: 'none', color: 'var(--error-color)', cursor: 'pointer' }}
                                >
                                    Remove Question
                                </button>
                            )}
                        </div>

                        <Input
                            placeholder="Enter question text..."
                            value={q.text}
                            onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
                            style={{ marginBottom: '1.5rem' }}
                        />

                        <label style={{ marginBottom: '0.5rem', display: 'block' }}>Answer Options (Select the correct one)</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {q.options.map((option, oIndex) => (
                                <div key={option.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <input
                                        type="radio"
                                        name={`correct-${q.id}`}
                                        checked={q.correctAnswerIndex === oIndex}
                                        onChange={() => handleCorrectAnswerChange(qIndex, oIndex)}
                                        style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                                    />
                                    <Input
                                        placeholder={`Option ${oIndex + 1}`}
                                        value={option.text}
                                        onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                        style={{ flexGrow: 1, margin: 0 }} // Override Input margin
                                        className="form-group-no-margin"
                                    />
                                    {q.options.length > 2 && (
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveOption(qIndex, oIndex)}
                                            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}
                                        >
                                            &times;
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => handleAddOption(qIndex)}
                            style={{ marginTop: '1rem', fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                        >
                            + Add Option
                        </Button>
                    </Card>
                ))}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                    <Button type="button" onClick={handleAddQuestion} variant="secondary" style={{ border: '1px dashed var(--glass-border)' }}>
                        + Add Another Question
                    </Button>
                    <Button type="submit" style={{ padding: '0.8rem 2.5rem', fontSize: '1.1rem' }}>
                        Create Quiz
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default CreateQuiz;
