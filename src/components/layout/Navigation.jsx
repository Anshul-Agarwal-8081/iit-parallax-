import React from 'react';
import { useExperience } from '../../context/ExperienceContext';

export const Navigation = () => {
  const { activeSceneIndex, eraMetadata } = useExperience();

  const handleNavClick = (index) => {
    // Dispatch custom event that SceneManager will listen to to trigger Lenis scroll
    const event = new CustomEvent('jump-to-scene', { detail: { sceneIndex: index } });
    window.dispatchEvent(event);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        right: '40px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 998,
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        alignItems: 'center'
      }}
    >
      {eraMetadata.map((era) => {
        const isActive = activeSceneIndex === era.index;
        const activeColor = eraMetadata[activeSceneIndex]?.accent || 'var(--accent-cyan)';
        
        return (
          <button
            key={era.index}
            onClick={() => handleNavClick(era.index)}
            className="nav-dot"
            aria-label={`Jump to ${era.title}`}
            data-cursor-text={era.title}
            style={{
              background: 'none',
              border: 'none',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'auto',
              outline: 'none'
            }}
          >
            <div 
              style={{
                width: isActive ? '8px' : '4px',
                height: isActive ? '8px' : '4px',
                borderRadius: '50%',
                backgroundColor: isActive ? activeColor : 'rgba(255, 255, 255, 0.2)',
                boxShadow: isActive ? `0 0 10px ${activeColor}, 0 0 5px ${activeColor}` : 'none',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: isActive ? 'scale(1.2)' : 'scale(1)'
              }}
            />
          </button>
        );
      })}
    </div>
  );
};
