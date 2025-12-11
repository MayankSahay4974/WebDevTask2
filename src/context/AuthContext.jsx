import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser } from '../services/data';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('quiz_current_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        try {
            const loggedInUser = loginUser(email, password);
            setUser(loggedInUser);
            localStorage.setItem('quiz_current_user', JSON.stringify(loggedInUser));
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const register = (name, email, password) => {
        try {
            const newUser = registerUser(name, email, password);
            setUser(newUser);
            localStorage.setItem('quiz_current_user', JSON.stringify(newUser));
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('quiz_current_user');
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
