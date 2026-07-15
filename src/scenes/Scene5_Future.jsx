import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const Scene5_Future = () => {
  return (
    <section
      className="scene-container"
      id="scene-section-5"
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
        zIndex: 2,
        pointerEvents: 'none'
      }}
    >
      {/* Left side: Narrative Card */}
      <div 
        className="fut-card-wrapper"
        style={{
          maxWidth: '440px',
          pointerEvents: 'auto'
        }}
      >
        <GlassCard className="fut-card">
          <span 
            style={{
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--accent-cyan)',
              fontWeight: 600,
              display: 'block',
              marginBottom: '12px'
            }}
          >
            Epoch 06 // The Next Frontier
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
            stellar reach
          </h2>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: 'var(--text-muted)',
              marginBottom: '20px'
            }}
          >
            Smart cities pulse with clean energy, integrated as living ecosystems. Meanwhile, rockets push past atmosphere, carrying our dreams to the red sands of Mars and the deep, silent systems of outer stars.
          </p>
        </GlassCard>
      </div>

      {/* Right side: Spacecraft and Smart City wireframes (SVG) */}
      <div 
        className="fut-visual-wrapper"
        style={{
          width: '45vw',
          height: '40vw',
          maxHeight: '440px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative'
        }}
      >
        {/* City SVG background */}
        <svg
          className="fut-city-svg"
          viewBox="0 0 200 160"
          style={{
            position: 'absolute',
            width: '80%',
            height: '80%',
            bottom: '20px',
            left: '0',
            opacity: 0,
            transform: 'translateY(50px)'
          }}
        >
          {/* Neofuturistic Skyscrapers */}
          <rect x="10" y="70" width="20" height="90" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="0.8" />
          <rect x="35" y="40" width="30" height="120" fill="none" stroke="rgba(0, 240, 255, 0.25)" strokeWidth="0.8" />
          <line x1="50" y1="40" x2="50" y2="160" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="0.5" />
          
          <rect x="70" y="90" width="25" height="70" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="0.8" />
          
          {/* Diagonal architectural arches */}
          <path d="M 35,40 L 70,90" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="0.8" />
          <path d="M 65,40 L 100,10" stroke="rgba(0, 240, 255, 0.1)" strokeWidth="0.8" strokeDasharray="3 3" />
          
          {/* Hyperloop Tube Curve */}
          <path d="M 0,130 C 50,110 120,110 200,140" fill="none" stroke="rgba(157, 78, 221, 0.3)" strokeWidth="2.5" />
        </svg>

        {/* Rocket spacecraft container - animated separately via GSAP */}
        <div 
          className="fut-rocket-group"
          style={{
            position: 'absolute',
            right: '10%',
            bottom: '10%',
            width: '120px',
            height: '240px',
            opacity: 0,
            transform: 'translate3d(0, 100px, 0)'
          }}
        >
          <svg
            viewBox="0 0 80 180"
            style={{
              width: '100%',
              height: '100%',
              overflow: 'visible'
            }}
          >
            <defs>
              <linearGradient id="rocketThrust" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#9d4edd" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#030303" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Launch pad tower wireframe */}
            <line x1="20" y1="180" x2="20" y2="40" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
            <line x1="20" y1="60" x2="40" y2="70" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
            <line x1="20" y1="100" x2="40" y2="110" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />
            <line x1="20" y1="140" x2="40" y2="150" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.8" />

            {/* Rocket Body */}
            <path d="M 40,20 Q 32,50 32,120 L 48,120 Q 48,50 40,20" fill="none" stroke="#ffffff" strokeWidth="1.2" />
            
            {/* Fins */}
            <path d="M 32,100 L 22,130 L 32,120 Z" fill="none" stroke="#ffffff" strokeWidth="1" />
            <path d="M 48,100 L 58,130 L 48,120 Z" fill="none" stroke="#ffffff" strokeWidth="1" />
            
            {/* Window */}
            <circle cx="40" cy="55" r="3.5" fill="none" stroke="#00f0ff" strokeWidth="1" />

            {/* Engine nozzles */}
            <rect x="36" y="120" width="8" height="4" fill="none" stroke="#ffffff" strokeWidth="1" />
            
            {/* Engine Thrust Flame Plume */}
            <polygon points="34,124 46,124 40,165" fill="url(#rocketThrust)" opacity="0.8" />
          </svg>
        </div>
      </div>
    </section>
  );
};
export default Scene5_Future;
