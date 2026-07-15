import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const Scene4_Digital = () => {
  return (
    <section
      className="scene-container"
      id="scene-section-4"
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
      {/* Left side: Neural Network Data flows (SVG) */}
      <div 
        className="dig-nodes-wrapper"
        style={{
          width: '45vw',
          height: '35vw',
          maxHeight: '380px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative'
        }}
      >
        <svg
          className="dig-nodes-svg"
          viewBox="0 0 240 160"
          style={{
            width: '100%',
            height: '100%',
            overflow: 'visible',
            opacity: 0,
            transform: 'scale(0.85)'
          }}
        >
          <defs>
            <linearGradient id="cyanLineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#9d4edd" stopOpacity="0.2" />
            </linearGradient>
            <filter id="cyanBloom" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Neural connection channels */}
          {/* Input to Hidden */}
          <path className="dig-pulse-path" d="M 30,40 L 110,30" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 30,40 L 110,70" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 30,80 L 110,30" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 30,80 L 110,70" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 30,80 L 110,110" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 30,120 L 110,70" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 30,120 L 110,110" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 30,120 L 110,135" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />

          {/* Hidden to Output */}
          <path className="dig-pulse-path" d="M 110,30 L 190,55" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 110,70 L 190,55" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 110,70 L 190,105" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 110,110 L 190,105" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />
          <path className="dig-pulse-path" d="M 110,135 L 190,105" fill="none" stroke="url(#cyanLineGlow)" strokeWidth="1" />

          {/* Layer Nodes */}
          {/* Input Layer (X: 30) */}
          <circle cx="30" cy="40" r="5" fill="#030303" stroke="#00f0ff" strokeWidth="1.5" filter="url(#cyanBloom)" />
          <circle cx="30" cy="80" r="5" fill="#030303" stroke="#00f0ff" strokeWidth="1.5" filter="url(#cyanBloom)" />
          <circle cx="30" cy="120" r="5" fill="#030303" stroke="#00f0ff" strokeWidth="1.5" filter="url(#cyanBloom)" />

          {/* Hidden Layer (X: 110) */}
          <circle cx="110" cy="30" r="5.5" fill="#030303" stroke="#00f0ff" strokeWidth="1.5" />
          <circle cx="110" cy="70" r="5.5" fill="#030303" stroke="#00f0ff" strokeWidth="1.5" />
          <circle cx="110" cy="110" r="5.5" fill="#030303" stroke="#00f0ff" strokeWidth="1.5" />
          <circle cx="110" cy="135" r="5.5" fill="#030303" stroke="#00f0ff" strokeWidth="1.5" />

          {/* Output Layer (X: 190) */}
          <circle cx="190" cy="55" r="7" fill="#030303" stroke="#9d4edd" strokeWidth="2" filter="url(#cyanBloom)" />
          <circle cx="190" cy="105" r="7" fill="#030303" stroke="#9d4edd" strokeWidth="2" filter="url(#cyanBloom)" />

          {/* Flow sparks traversing paths (svg circles animated by stroke-dash) */}
          <path
            className="pulse-spark"
            d="M 30,80 L 110,70 L 190,105"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            filter="url(#cyanBloom)"
            style={{
              strokeDasharray: '30 180',
              strokeDashoffset: '0',
              animation: 'dataPulse 2.8s linear infinite'
            }}
          />
          
          <path
            className="pulse-spark-2"
            d="M 30,120 L 110,110 L 190,55"
            fill="none"
            stroke="#00f0ff"
            strokeWidth="1.5"
            filter="url(#cyanBloom)"
            style={{
              strokeDasharray: '20 120',
              strokeDashoffset: '0',
              animation: 'dataPulse 2s linear infinite 0.8s'
            }}
          />
        </svg>
      </div>

      {/* Right side: Narrative Card */}
      <div 
        className="dig-card-wrapper"
        style={{
          maxWidth: '440px',
          pointerEvents: 'auto'
        }}
      >
        <GlassCard className="dig-card">
          <span 
            style={{
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--accent-purple)',
              fontWeight: 600,
              display: 'block',
              marginBottom: '12px'
            }}
          >
            Epoch 05 // Silicon Dawn & AI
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
            className="gradient-text-purple"
          >
            Algorithmic Minds
          </h2>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: 'var(--text-muted)',
              marginBottom: '20px'
            }}
          >
            Vacuum tubes shrink into silicon microchips. Information is quantized into bits. A global web weaves humanity into a single network, giving rise to systems that learn, create, and perceive—extending the reach of human thought.
          </p>
        </GlassCard>
      </div>

      <style>{`
        @keyframes dataPulse {
          0% { stroke-dashoffset: 240; }
          100% { stroke-dashoffset: -240; }
        }
      `}</style>
    </section>
  );
};
export default Scene4_Digital;
