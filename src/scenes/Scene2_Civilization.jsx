import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const Scene2_Civilization = () => {
  return (
    <section
      className="scene-container"
      id="scene-section-2"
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
        zIndex: 3,
        pointerEvents: 'none'
      }}
    >
      {/* Right side layout order swapped for page variety */}
      {/* Left side: SVG Wireframe Monuments */}
      <div
        className="civ-monuments-wrapper"
        style={{
          width: '45vw',
          height: '35vw',
          maxHeight: '380px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <svg
          className="civ-svg-path"
          viewBox="0 0 300 200"
          style={{
            width: '100%',
            height: '100%',
            overflow: 'visible',
            opacity: 0,
            transform: 'scale(0.85)'
          }}
        >
          <defs>
            <linearGradient id="bronzeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#c5a880" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#c5a880" stopOpacity="0.05" />
            </linearGradient>
            <filter id="bronzeBloom" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Stonehenge Wireframe (Left side of SVG) */}
          <g transform="translate(20, 80)">
            {/* Base Line */}
            <line x1="0" y1="80" x2="110" y2="80" stroke="rgba(197, 168, 128, 0.25)" strokeWidth="0.8" />
            {/* Columns */}
            <rect className="draw-stroke" x="10" y="30" width="12" height="50" rx="1" fill="none" stroke="#c5a880" strokeWidth="1" />
            <rect className="draw-stroke" x="32" y="24" width="12" height="56" rx="1" fill="none" stroke="#c5a880" strokeWidth="1" />
            <rect className="draw-stroke" x="54" y="20" width="12" height="60" rx="1" fill="none" stroke="#c5a880" strokeWidth="1" />
            <rect className="draw-stroke" x="76" y="24" width="12" height="56" rx="1" fill="none" stroke="#c5a880" strokeWidth="1" />
            <rect className="draw-stroke" x="98" y="30" width="12" height="50" rx="1" fill="none" stroke="#c5a880" strokeWidth="1" />
            {/* Lintels (top arches) */}
            <rect className="draw-stroke" x="6" y="22" width="42" height="8" rx="0.5" fill="none" stroke="#c5a880" strokeWidth="0.8" />
            <rect className="draw-stroke" x="50" y="12" width="20" height="8" rx="0.5" fill="none" stroke="#c5a880" strokeWidth="0.8" />
            <rect className="draw-stroke" x="72" y="22" width="42" height="8" rx="0.5" fill="none" stroke="#c5a880" strokeWidth="0.8" />
          </g>

          {/* Pyramid Wireframe (Right side of SVG) */}
          <g transform="translate(150, 40)">
            {/* Base line */}
            <line x1="0" y1="120" x2="140" y2="120" stroke="rgba(197, 168, 128, 0.25)" strokeWidth="0.8" />
            {/* Big Pyramid */}
            <polygon className="draw-stroke" points="60,20 10,120 110,120" fill="none" stroke="#c5a880" strokeWidth="1.2" filter="url(#bronzeBloom)" />
            {/* Inner division lines for wireframe look */}
            <line className="draw-stroke" x1="60" y1="20" x2="60" y2="120" stroke="rgba(197, 168, 128, 0.5)" strokeWidth="0.8" />
            <line className="draw-stroke" x1="60" y1="20" x2="35" y2="120" stroke="rgba(197, 168, 128, 0.4)" strokeWidth="0.8" />
            <line className="draw-stroke" x1="60" y1="20" x2="85" y2="120" stroke="rgba(197, 168, 128, 0.4)" strokeWidth="0.8" />

            {/* Small Pyramid Foreground */}
            <polygon className="draw-stroke" points="105,60 75,120 135,120" fill="none" stroke="#c5a880" strokeWidth="1" />
            <line className="draw-stroke" x1="105" y1="60" x2="105" y2="120" stroke="rgba(197, 168, 128, 0.5)" strokeWidth="0.6" />
          </g>

          {/* Curved Knowledge Wave Path connecting the elements */}
          <path
            className="civ-knowledge-path"
            d="M 30,120 Q 120,40 180,140 T 280,70"
            fill="none"
            stroke="url(#bronzeGlow)"
            strokeWidth="2"
            filter="url(#bronzeBloom)"
            style={{ strokeDasharray: '400', strokeDashoffset: '400' }}
          />
        </svg>
      </div>

      {/* Right side: Narrative Card */}
      <div 
        className="civ-card-wrapper"
        style={{
          maxWidth: '440px',
          pointerEvents: 'auto'
        }}
      >
        <GlassCard className="civ-card">
          <span 
            style={{
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--accent-bronze)',
              fontWeight: 600,
              display: 'block',
              marginBottom: '12px'
            }}
          >
            Epoch 03 // Human Civilisation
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
            className="gradient-text-bronze"
          >
            Dawn of Order
          </h2>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: 'var(--text-muted)',
              marginBottom: '20px'
            }}
          >
            Clustering around water and seasons, humans learn to cooperate. Symbols turn to alphabets. Stone aligns with stars. Civilization takes hold as ancient monoliths rise to map the sky and structure society.
          </p>
        </GlassCard>
      </div>
    </section>
  );
};
export default Scene2_Civilization;
