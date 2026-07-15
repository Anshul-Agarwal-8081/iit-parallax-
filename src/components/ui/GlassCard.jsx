import React from 'react';

export const GlassCard = ({ children, className = '', style = {}, delay = 0 }) => {
  return (
    <div 
      className={`glass-card ${className}`}
      style={{
        opacity: 0,
        transform: 'translate3d(0, 30px, 0)',
        animation: `slideUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s forwards`,
        ...style
      }}
    >
      {children}
    </div>
  );
};
