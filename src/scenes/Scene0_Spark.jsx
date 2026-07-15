import React from 'react';

export const Scene0_Spark = () => {
  return (
    <section
      className="scene-container"
      id="scene-section-0"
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
        className="spark-content-wrapper"
        style={{
          textAlign: 'center',
          maxWidth: '800px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
        }}
      >
        <span 
          className="spark-subtitle"
          style={{
            fontSize: '11px',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.4)',
            opacity: 0,
            transform: 'translateY(20px)'
          }}
        >
          Epoch 01 // Cosmic Origin
        </span>
        
        <h1 
          className="spark-title"
          style={{
            fontFamily: 'var(--font-title)',
            fontSize: 'calc(2.5rem + 3vw)',
            fontWeight: 300,
            letterSpacing: '0.15em',
            lineHeight: 1.2,
            textTransform: 'uppercase',
            opacity: 0,
            transform: 'translateY(35px)'
          }}
        >
          The Spark
        </h1>
        
        <p 
          className="spark-desc"
          style={{
            fontSize: '14px',
            lineHeight: 1.8,
            color: 'var(--text-muted)',
            maxWidth: '480px',
            opacity: 0,
            transform: 'translateY(20px)',
            letterSpacing: '0.05em'
          }}
        >
          Before time, there was silence. An infinite void, dense with unwritten futures, waiting for a single breath to ignite the cosmos.
        </p>

        {/* Breathing Center Dot that expands during scrub */}
        <div
          className="spark-dot"
          style={{
            width: '10px',
            height: '10px',
            backgroundColor: '#ffffff',
            borderRadius: '50%',
            marginTop: '40px',
            boxShadow: '0 0 20px #ffffff, 0 0 40px #ffffff',
            opacity: 0.8,
            animation: 'sparkPulse 3s ease-in-out infinite'
          }}
        />
      </div>

      <style>{`
        @keyframes sparkPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; box-shadow: 0 0 20px #ffffff, 0 0 30px #ffffff; }
          50% { transform: scale(1.4); opacity: 1; box-shadow: 0 0 35px #ffffff, 0 0 50px #ffffff; }
        }
      `}</style>
    </section>
  );
};
export default Scene0_Spark;
