import React from 'react';

const Card = ({ children, className = '' }) => {
    return (
        <div className={`glass-panel ${className}`} style={{ padding: '2rem' }}>
            {children}
        </div>
    );
};

export default Card;
