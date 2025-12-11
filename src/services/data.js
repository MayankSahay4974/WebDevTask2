const STORAGE_KEYS = {
    USERS: 'quiz_users',
    QUIZZES: 'quiz_quizzes',
    RESULTS: 'quiz_results',
    CURRENT_USER: 'quiz_current_user',
};

// --- Users ---

export const getUsers = () => {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
};

export const registerUser = (name, email, password) => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
        throw new Error('User already exists');
    }
    const newUser = { id: Date.now().toString(), name, email, password }; // In real app, hash password!
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return newUser;
};

export const loginUser = (email, password) => {
    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
        throw new Error('Invalid email or password');
    }
    return user;
};

// --- Quizzes ---

export const getQuizzes = () => {
    const quizzes = localStorage.getItem(STORAGE_KEYS.QUIZZES);
    return quizzes ? JSON.parse(quizzes) : [];
};

export const saveQuiz = (quiz) => {
    const quizzes = getQuizzes();
    const newQuiz = { ...quiz, id: Date.now().toString(), createdAt: new Date().toISOString() };
    quizzes.push(newQuiz);
    localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(quizzes));
    return newQuiz;
};

// --- Results ---
export const saveResult = (result) => {
    const results = JSON.parse(localStorage.getItem(STORAGE_KEYS.RESULTS) || '[]');
    results.push({ ...result, id: Date.now().toString(), date: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(results));
}

export const getResultsForUser = (userId) => {
    const results = JSON.parse(localStorage.getItem(STORAGE_KEYS.RESULTS) || '[]');
    return results.filter(r => r.userId === userId);
}
