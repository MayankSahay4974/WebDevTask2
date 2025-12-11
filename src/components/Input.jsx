import React from 'react';

const Input = ({ label, id, error, className = '', ...props }) => {
    return (
        <div className={`form-group ${className}`}>
            {label && <label htmlFor={id}>{label}</label>}
            <input id={id} {...props} />
            {error && <span style={{ color: 'var(--error-color)', fontSize: '0.85rem' }}>{error}</span>}
        </div>
    );
};

export default Input;
