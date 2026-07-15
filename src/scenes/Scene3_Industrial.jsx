import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const Scene3_Industrial = () => {
  return (
    <section
      className="scene-container"
      id="scene-section-3"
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
        className="ind-card-wrapper"
        style={{
          maxWidth: '440px',
          pointerEvents: 'auto'
        }}
      >
        <GlassCard className="ind-card">
          <span 
            style={{
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--accent-orange)',
              fontWeight: 600,
              display: 'block',
              marginBottom: '12px'
            }}
          >
            Epoch 04 // The Age of Kinetic Force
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
            className="gradient-text-orange"
          >
            kinetic & current
          </h2>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: 'var(--text-muted)',
              marginBottom: '20px'
            }}
          >
            Human muscles are replaced by steam, combustion, and coal. Iron interlocking teeth translate thermal force into motion. Soon, lightning is tamed into electrical grids, lighting cities and turning gears at the click of a switch.
          </p>
        </GlassCard>
      </div>

      {/* Right side: Blueprint Mechanical Gears (SVG) */}
      <div
        className="ind-gears-wrapper"
        style={{
          width: '42vw',
          height: '42vw',
          maxHeight: '420px',
          maxWidth: '420px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative'
        }}
      >
        <svg
          className="ind-gears-svg"
          viewBox="0 0 200 200"
          style={{
            width: '100%',
            height: '100%',
            overflow: 'visible',
            opacity: 0,
            transform: 'scale(0.8) rotate(-15deg)'
          }}
        >
          <defs>
            <radialGradient id="orangeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="40%" stopColor="#ff9100" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ff5500" stopOpacity="0" />
            </radialGradient>
            <filter id="gearBloom" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Electric Spark Grid lines in blueprint background */}
          <line x1="-30" y1="100" x2="230" y2="100" stroke="rgba(255, 145, 0, 0.04)" strokeWidth="0.8" />
          <line x1="100" y1="-30" x2="100" y2="230" stroke="rgba(255, 145, 0, 0.04)" strokeWidth="0.8" />

          {/* Primary Large Gear (Center-Left) */}
          <g className="gear-node gear-large" style={{ transformOrigin: '80px 110px' }}>
            <circle cx="80" cy="110" r="50" fill="url(#orangeGlow)" />
            {/* Outer Teeth */}
            <circle cx="80" cy="110" r="48" fill="none" stroke="#ff9100" strokeWidth="8" strokeDasharray="16 12" filter="url(#gearBloom)" />
            {/* Inner Rims */}
            <circle cx="80" cy="110" r="44" fill="none" stroke="#ff9100" strokeWidth="1" />
            <circle cx="80" cy="110" r="28" fill="none" stroke="rgba(255, 145, 0, 0.3)" strokeWidth="0.8" />
            {/* Spokes */}
            <line x1="80" y1="66" x2="80" y2="154" stroke="#ff9100" strokeWidth="1.2" />
            <line x1="36" y1="110" x2="124" y2="110" stroke="#ff9100" strokeWidth="1.2" />
            {/* Axle Core */}
            <circle cx="80" cy="110" r="8" fill="#030303" stroke="#ff9100" strokeWidth="1.5" />
          </g>

          {/* Secondary Medium Gear (Top-Right) */}
          <g className="gear-node gear-medium" style={{ transformOrigin: '148px 65px' }}>
            {/* Outer Teeth */}
            <circle cx="148" cy="65" r="32" fill="none" stroke="#ff9100" strokeWidth="6" strokeDasharray="10 8" />
            {/* Inner Rim */}
            <circle cx="148" cy="65" r="29" fill="none" stroke="#ff9100" strokeWidth="0.8" />
            <circle cx="148" cy="65" r="18" fill="none" stroke="rgba(255, 145, 0, 0.3)" strokeWidth="0.6" />
            {/* Spokes */}
            <line x1="148" y1="36" x2="148" y2="94" stroke="#ff9100" strokeWidth="0.8" />
            <line x1="119" y1="65" x2="177" y2="65" stroke="#ff9100" strokeWidth="0.8" />
            {/* Axle Core */}
            <circle cx="148" cy="65" r="6" fill="#030303" stroke="#ff9100" strokeWidth="1.2" />
          </g>

          {/* Tertiary Small Gear (Bottom-Right) */}
          <g className="gear-node gear-small" style={{ transformOrigin: '142px 148px' }}>
            {/* Outer Teeth */}
            <circle cx="142" cy="148" r="22" fill="none" stroke="#ff9100" strokeWidth="4" strokeDasharray="6 6" />
            {/* Spokes */}
            <circle cx="142" cy="148" r="20" fill="none" stroke="#ff9100" strokeWidth="0.8" />
            <line x1="142" y1="128" x2="142" y2="168" stroke="#ff9100" strokeWidth="0.8" />
            <line x1="122" y1="148" x2="162" y2="148" stroke="#ff9100" strokeWidth="0.8" />
            {/* Axle Core */}
            <circle cx="142" cy="148" r="4" fill="#030303" stroke="#ff9100" strokeWidth="1" />
          </g>
        </svg>
      </div>
    </section>
  );
};
export default Scene3_Industrial;
