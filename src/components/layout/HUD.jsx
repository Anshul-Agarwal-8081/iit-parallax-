import React, { useEffect, useRef } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { Volume2, VolumeX, Terminal, Cpu } from 'lucide-react';

export const HUD = () => {
  const { 
    activeSceneIndex, 
    scrollPercentage, 
    scrollVelocity, 
    isMuted, 
    setIsMuted, 
    eraMetadata 
  } = useExperience();

  // Audio nodes refs for procedural Web Audio Synth
  const audioCtxRef = useRef(null);
  const osc1Ref = useRef(null);
  const osc2Ref = useRef(null);
  const filterRef = useRef(null);
  const gainNodeRef = useRef(null);

  const currentEra = eraMetadata[activeSceneIndex] || eraMetadata[0];

  // Synthesizer frequency control based on active scene index
  const notes = [
    { o1: 55.00, o2: 110.00 }, // Scene 0: A1 & A2 (Mysterious Low chord)
    { o1: 65.41, o2: 130.81 }, // Scene 1: C2 & C3 (Cosmic Expansion)
    { o1: 73.42, o2: 146.83 }, // Scene 2: D2 & D3 (Rise of Man)
    { o1: 61.74, o2: 123.47 }, // Scene 3: B1 & B2 (Industrial Iron Clang pitch)
    { o1: 82.41, o2: 164.81 }, // Scene 4: E2 & E3 (Digital Silicon High harmonic)
    { o1: 87.31, o2: 174.61 }, // Scene 5: F2 & F3 (Space Climb Peak)
    { o1: 110.00, o2: 220.00 } // Scene 6: A2 & A3 (Resolution Pitch)
  ];

  const initAudio = () => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Oscillators (warm, spacey pads)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc2.type = 'sine';

      // Set frequencies
      osc1.frequency.setValueAtTime(notes[activeSceneIndex].o1, ctx.currentTime);
      osc2.frequency.setValueAtTime(notes[activeSceneIndex].o2, ctx.currentTime);

      // Lowpass Filter
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, ctx.currentTime);
      filter.Q.setValueAtTime(1.5, ctx.currentTime);

      // Volume Gain
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);

      // LFO for atmospheric pulse
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.15; // 0.15Hz drift
      lfoGain.gain.value = 25; // filter sweep width

      // Wire together
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start oscillators
      osc1.start();
      osc2.start();
      lfo.start();

      osc1Ref.current = osc1;
      osc2Ref.current = osc2;
      filterRef.current = filter;
      gainNodeRef.current = gainNode;
    } catch (e) {
      console.warn("Web Audio API not supported or blocked: ", e);
    }
  };

  const handleMuteToggle = () => {
    if (!audioCtxRef.current) {
      initAudio();
    }

    const nextMute = !isMuted;
    setIsMuted(nextMute);

    const ctx = audioCtxRef.current;
    const gainNode = gainNodeRef.current;

    if (ctx && gainNode) {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      
      const targetGain = nextMute ? 0 : 0.08;
      gainNode.gain.linearRampToValueAtTime(targetGain, ctx.currentTime + 1.2);
    }
  };

  // Modulate synth parameters dynamically when scene or scroll velocity changes
  useEffect(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || isMuted || !osc1Ref.current || !osc2Ref.current || !filterRef.current) return;

    const currentNote = notes[activeSceneIndex] || notes[0];
    
    // Smooth transition pitch changes
    osc1Ref.current.frequency.exponentialRampToValueAtTime(currentNote.o1, ctx.currentTime + 1.8);
    osc2Ref.current.frequency.exponentialRampToValueAtTime(currentNote.o2, ctx.currentTime + 1.8);

    // Speed up filter cutoff on high velocity scrolls
    const velocityFactor = Math.min(Math.abs(scrollVelocity) * 1.5, 300);
    const filterCutoff = 130 + velocityFactor;
    filterRef.current.frequency.cancelScheduledValues(ctx.currentTime);
    filterRef.current.frequency.setValueAtTime(filterRef.current.frequency.value, ctx.currentTime);
    filterRef.current.frequency.exponentialRampToValueAtTime(filterCutoff, ctx.currentTime + 0.4);

  }, [activeSceneIndex, scrollVelocity, isMuted]);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '2px',
          width: `${scrollPercentage}%`,
          backgroundColor: currentEra.accent,
          zIndex: 999,
          transition: 'width 0.1s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease',
          boxShadow: `0 0 10px ${currentEra.accent}`
        }}
      />

      {/* Top Banner (Header HUD) */}
      <div 
        style={{
          position: 'fixed',
          top: '24px',
          left: '24px',
          right: '24px',
          height: '56px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 998,
          pointerEvents: 'none'
        }}
      >
        {/* Logo */}
        <div 
          className="glass-hud"
          style={{
            pointerEvents: 'auto',
            padding: '8px 16px',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '11px',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontWeight: 600,
            border: '1px solid rgba(255, 255, 255, 0.05)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)'
          }}
        >
          <Cpu size={12} style={{ color: currentEra.accent, transition: 'color 0.4s' }} />
          <span>Chronos <span style={{ opacity: 0.5 }}>// System</span></span>
        </div>

        {/* Audio controls */}
        <button
          onClick={handleMuteToggle}
          className="glass-hud"
          aria-label={isMuted ? "Unmute sound" : "Mute sound"}
          data-cursor-text={isMuted ? "sound on" : "mute"}
          style={{
            pointerEvents: 'auto',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            color: '#ffffff',
            background: 'rgba(3, 3, 3, 0.35)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
            transition: 'border-color 0.3s ease, color 0.3s ease'
          }}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} style={{ color: currentEra.accent }} />}
        </button>
      </div>

      {/* Left Bottom Telemetry Module */}
      <div 
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 998,
          pointerEvents: 'none'
        }}
      >
        <div 
          className="glass-hud"
          style={{
            padding: '16px 20px',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            width: '240px',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <span style={{ fontSize: '8px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            CHRONOLOGICAL DEPTH
          </span>
          <span 
            style={{ 
              fontSize: '18px', 
              fontFamily: 'var(--font-title)', 
              fontWeight: 500, 
              color: currentEra.accent,
              transition: 'color 0.4s ease',
              marginTop: '2px'
            }}
          >
            {currentEra.title}
          </span>
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'baseline', 
              justifyContent: 'space-between',
              marginTop: '4px',
              fontSize: '10px'
            }}
          >
            <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>EPOCH YEAR</span>
            <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>{currentEra.year}</span>
          </div>
        </div>
      </div>

      {/* Right Bottom Metrics Overlay */}
      <div 
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 998,
          pointerEvents: 'none',
          display: 'none' // Hidden on narrow screens, shown via media query in CSS (we keep inline styles clean)
        }}
        className="hud-metrics"
      >
        <div 
          className="glass-hud"
          style={{
            padding: '16px 20px',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            fontSize: '9px',
            fontFamily: 'monospace',
            color: 'rgba(255, 255, 255, 0.6)',
            width: '200px',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Terminal size={10} style={{ color: currentEra.accent }} />
              <span>SYS_VELOCITY</span>
            </div>
            <span style={{ color: '#ffffff' }}>{Math.abs(scrollVelocity).toFixed(0)} px/s</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>RENDER_ENGINE</span>
            <span style={{ color: currentEra.accent }}>CANVAS_2D_GPU</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>SCRUB_RATIO</span>
            <span style={{ color: '#ffffff' }}>{(scrollPercentage / 100).toFixed(4)}</span>
          </div>
        </div>
      </div>
    </>
  );
};
