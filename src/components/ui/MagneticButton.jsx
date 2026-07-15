import React, { useRef, useEffect } from 'react';

export const MagneticButton = ({ children, className = '', onClick, dataCursorText = '', style = {} }) => {
  const containerRef = useRef(null);
  const elementRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const element = elementRef.current;
    if (!container || !element) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      // Center coordinates
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      // Attraction factor
      const magneticStrength = 0.38; 
      
      element.style.transform = `translate3d(${relX * magneticStrength}px, ${relY * magneticStrength}px, 0)`;
    };

    const handleMouseLeave = () => {
      element.style.transform = 'translate3d(0px, 0px, 0)';
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        display: 'inline-block',
        padding: '16px', // Expand hit target zone for magnetic effect
        ...style
      }}
    >
      <button
        ref={elementRef}
        onClick={onClick}
        className={`magnetic-target ${className}`}
        data-cursor-text={dataCursorText}
        style={{
          background: 'none',
          border: 'none',
          outline: 'none',
          padding: '0',
          margin: '0',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'transform'
        }}
      >
        {children}
      </button>
    </div>
  );
};
