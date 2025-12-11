import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const variantClass = variant === 'secondary' ? 'btn-secondary' : 'btn-primary';
  return (
    <button className={`btn ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
