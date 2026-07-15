import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const Scene1_Cosmos = () => {
  return (
    <section
      className="scene-container"
      id="scene-section-1"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 8vw',
        zIndex: 4,
        pointerEvents: 'none'
      }}
    >
      {/* Left side: Narrative Card */}
      <div 
        className="cosmos-card-wrapper"
        style={{
          maxWidth: '440px',
          pointerEvents: 'auto'
        }}
      >
        <GlassCard className="cosmos-card">
          <span 
            style={{
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--accent-blue)',
              fontWeight: 600,
              display: 'block',
              marginBottom: '12px'
            }}
          >
            Epoch 02 // Planetary Formation
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '2rem',
              fontWeight: 400,
              letterSpacing: '0.08em',
              marginBottom: '16px',
              textTransform: 'uppercase'
            }}
            className="gradient-text-cyan"
          >
            Cosmic Cradle
          </h2>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: 'var(--text-muted)',
              marginBottom: '20px'
            }}
          >
            Nebulae collapse under gravity. Stars ignite. Around a new sun, dust grains collide to form worlds—including a rare blue marble, suspended in the cosmic dark, teeming with potential.
          </p>
        </GlassCard>
      </div>

      {/* Right side: Orbital Vector graphics (SVG) */}
      <div 
        className="cosmos-orbit-wrapper"
        style={{
          width: '40vw',
          height: '40vw',
          maxHeight: '400px',
          maxWidth: '400px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative'
        }}
      >
        <svg 
          className="cosmos-orbit-svg"
          viewBox="0 0 200 200" 
          style={{
            width: '100%',
            height: '100%',
            overflow: 'visible',
            opacity: 0,
            transform: 'scale(0.8)'
          }}
        >
          <defs>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="30%" stopColor="#80d8ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0066cc" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#00f0ff" />
              <stop offset="100%" stopColor="#004488" />
            </radialGradient>
            <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Orbital path guides */}
          <ellipse cx="100" cy="100" rx="80" ry="32" fill="none" stroke="rgba(0, 240, 255, 0.06)" strokeWidth="0.8" strokeDasharray="3 3" />
          <ellipse cx="100" cy="100" rx="60" ry="24" fill="none" stroke="rgba(0, 240, 255, 0.08)" strokeWidth="0.8" />
          <ellipse cx="100" cy="100" rx="42" ry="16" fill="none" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="0.8" strokeDasharray="6 2" />

          {/* Central Sun core */}
          <circle cx="100" cy="100" r="16" fill="url(#sunGlow)" filter="url(#bloom)" />

          {/* Planetary orbit node (Earth) */}
          <g className="cosmos-earth-node" style={{ transformOrigin: '100px 100px' }}>
            {/* Earth vector indicator */}
            <circle cx="160" cy="100" r="6.5" fill="url(#earthGlow)" filter="url(#bloom)" />
            {/* Small atmospheric ring */}
            <circle cx="160" cy="100" r="10" fill="none" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="0.5" />
          </g>
        </svg>
      </div>

      <style>{`
        /* Slow rotation loop for the Earth group */
        .cosmos-earth-node {
          animation: orbitClockwise 24s linear infinite;
        }
        @keyframes orbitClockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};
export default Scene1_Cosmos;
