import React, { useEffect, useRef, useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';

export const CustomCursor = () => {
  const { activeSceneIndex, eraMetadata } = useExperience();
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorTextRef = useRef(null);
  
  const [hoveredState, setHoveredState] = useState({
    active: false,
    text: '',
    magnetic: false
  });

  const mouse = useRef({ x: 0, y: 0 });
  const posDot = useRef({ x: 0, y: 0 });
  const posRing = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    // Only enable custom cursor on devices with fine pointer (desktop)
    const isMobile = window.matchMedia('(pointer: coarse)').matches;
    if (isMobile) return;

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      // Update CSS variables for spotlight mapping
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };

    const handleMouseOver = (e) => {
      // Find closest interactive element
      const interactive = e.target.closest('a, button, [role="button"], .nav-dot, .magnetic-target');
      if (interactive) {
        const text = interactive.getAttribute('data-cursor-text') || '';
        const magnetic = interactive.classList.contains('magnetic-target');
        setHoveredState({
          active: true,
          text: text,
          magnetic: magnetic
        });
      } else {
        setHoveredState({
          active: false,
          text: '',
          magnetic: false
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    // Animation Loop (Lerping position for lag/inertia look)
    let animationId = null;
    const updatePosition = () => {
      // DOT position tracking (high speed)
      posDot.current.x += (mouse.current.x - posDot.current.x) * 0.25;
      posDot.current.y += (mouse.current.y - posDot.current.y) * 0.25;
      
      // RING position tracking (delayed momentum)
      posRing.current.x += (mouse.current.x - posRing.current.x) * 0.12;
      posRing.current.y += (mouse.current.y - posRing.current.y) * 0.12;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${posDot.current.x}px, ${posDot.current.y}px, 0)`;
      }
      
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${posRing.current.x}px, ${posRing.current.y}px, 0)`;
      }

      animationId = requestAnimationFrame(updatePosition);
    };
    
    updatePosition();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  const activeColor = eraMetadata[activeSceneIndex]?.accent || 'var(--accent-cyan)';

  return (
    <>
      {/* Small Pointer Core Dot */}
      <div 
        ref={cursorDotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: activeColor,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 10001,
          transform: 'translate3d(-100px, -100px, 0)',
          willChange: 'transform',
          transition: 'background-color 0.4s ease'
        }}
      />
      
      {/* External Halo Ring */}
      <div 
        ref={cursorRingRef}
        style={{
          position: 'fixed',
          border: `1px solid ${hoveredState.active ? activeColor : 'rgba(255, 255, 255, 0.25)'}`,
          backgroundColor: hoveredState.active ? 'rgba(255, 255, 255, 0.03)' : 'transparent',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 10000,
          transform: 'translate3d(-100px, -100px, 0)',
          willChange: 'transform',
          transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), top 0.3s cubic-bezier(0.16, 1, 0.3, 1), left 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease',
          width: hoveredState.active ? (hoveredState.text ? '70px' : '56px') : '40px',
          height: hoveredState.active ? (hoveredState.text ? '70px' : '56px') : '40px',
          top: hoveredState.active ? (hoveredState.text ? -35 : -28) : -20,
          left: hoveredState.active ? (hoveredState.text ? -35 : -28) : -20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
      >
        {hoveredState.text && (
          <span 
            ref={cursorTextRef}
            style={{
              color: '#ffffff',
              fontSize: '9px',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              pointerEvents: 'none',
              animation: 'fadeIn 0.2s ease forwards'
            }}
          >
            {hoveredState.text}
          </span>
        )}
      </div>
    </>
  );
};
