import React from 'react';
import { MagneticButton } from '../components/ui/MagneticButton';
import { ChevronUp } from 'lucide-react';

export const Scene6_Outro = () => {
  const handleResetScroll = () => {
    // Reset scroll back to the top by dispatching custom jump event
    const event = new CustomEvent('jump-to-scene', { detail: { sceneIndex: 0 } });
    window.dispatchEvent(event);
  };

  return (
    <section
      className="scene-container"
      id="scene-section-6"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 10vw',
        zIndex: 5,
        pointerEvents: 'none'
      }}
    >
      <div 
        className="outro-content-wrapper"
        style={{
          textAlign: 'center',
          maxWidth: '800px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '28px'
        }}
      >
        <span 
          className="outro-tagline"
          style={{
            fontSize: '11px',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--accent-cyan)',
            fontWeight: 600,
            opacity: 0,
            transform: 'translateY(20px)'
          }}
        >
          PROJECT CHRONOS // EPILOGUE
        </span>
        
        <h2 
          className="outro-title"
          style={{
            fontFamily: 'var(--font-title)',
            fontSize: 'calc(1.8rem + 1.8vw)',
            fontWeight: 300,
            letterSpacing: '0.1em',
            lineHeight: 1.4,
            textTransform: 'uppercase',
            color: '#ffffff',
            maxWidth: '750px',
            opacity: 0,
            transform: 'translateY(35px)'
          }}
        >
          "The future is not written. It is built by those who dare to look forward."
        </h2>
        
        <p 
          className="outro-desc"
          style={{
            fontSize: '14px',
            lineHeight: 1.8,
            color: 'var(--text-muted)',
            maxWidth: '520px',
            opacity: 0,
            transform: 'translateY(20px)',
            letterSpacing: '0.05em'
          }}
        >
          Human innovation is a continuous leap across space and time. Our journey continues with every inquiry, every spark of curiosity, and every line of code we write today.
        </p>

        {/* Magnetic CTA reset button */}
        <div className="outro-btn-group" style={{ opacity: 0, transform: 'translateY(25px)', marginTop: '32px', pointerEvents: 'auto' }}>
          <MagneticButton
            onClick={handleResetScroll}
            dataCursorText="Scroll Up"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 28px',
                borderRadius: '30px',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'var(--accent-cyan)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 240, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
              }}
            >
              <ChevronUp size={14} style={{ color: 'var(--accent-cyan)' }} />
              <span>Begin Journey Again</span>
            </div>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
export default Scene6_Outro;
