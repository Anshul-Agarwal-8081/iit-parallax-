import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useExperience } from '../context/ExperienceContext';
import Scene0_Spark from './Scene0_Spark';
import Scene1_Cosmos from './Scene1_Cosmos';
import Scene2_Civilization from './Scene2_Civilization';
import Scene3_Industrial from './Scene3_Industrial';
import Scene4_Digital from './Scene4_Digital';
import Scene5_Future from './Scene5_Future';
import Scene6_Outro from './Scene6_Outro';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export const SceneManager = () => {
  const containerRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  
  const { 
    setActiveSceneIndex, 
    setScrollPercentage, 
    setScrollVelocity 
  } = useExperience();

  useEffect(() => {
    const container = containerRef.current;
    const scrollWrapper = scrollWrapperRef.current;
    if (!container || !scrollWrapper) return;

    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // cinematic custom easing
      smoothWheel: true,
      wheelMultiplier: 1.15,
      infinite: false
    });

    // Hook Lenis to ScrollTrigger update loops
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      setScrollVelocity(e.velocity);
    });

    // Synchronize GSAP ticker with Lenis frame loop
    const updateRaf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    // 2. Setup Central GSAP Timeline
    const mainTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        pin: scrollWrapper,
        pinSpacing: false, // Stack container
        scrub: 1, // 1-second drag smoothing
        onUpdate: (self) => {
          setScrollPercentage(self.progress * 100);
          
          // Quantize scroll progress into discrete Scenes
          const progress = self.progress;
          let idx = 0;
          if (progress < 0.12) idx = 0;
          else if (progress < 0.28) idx = 1;
          else if (progress < 0.44) idx = 2;
          else if (progress < 0.60) idx = 3;
          else if (progress < 0.76) idx = 4;
          else if (progress < 0.90) idx = 5;
          else idx = 6;
          
          setActiveSceneIndex(idx);
        }
      }
    });

    // Initial Scene Setup (hide all scenes except Scene 0)
    gsap.set([
      '#scene-section-1', '#scene-section-2', '#scene-section-3',
      '#scene-section-4', '#scene-section-5', '#scene-section-6'
    ], { opacity: 0, visibility: 'hidden' });

    // Build the Storytelling Transitions
    mainTimeline
      // --- SCENE 0: Spark Entrance ---
      .to('.spark-title', { opacity: 1, y: 0, duration: 1 })
      .to('.spark-subtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.8')
      .to('.spark-desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      
      // Spark expansion (implodes/bursts as we slide out)
      .to('.spark-dot', { scale: 35, opacity: 0, filter: 'blur(10px)', duration: 1.5 })
      .to('.spark-content-wrapper', { opacity: 0, y: -50, duration: 1 }, '-=1')
      .to('#scene-section-0', { opacity: 0, visibility: 'hidden', duration: 0.5 }, '-=0.5')

      // --- SCENE 1: Cosmos Transition ---
      .set('#scene-section-1', { visibility: 'visible' })
      .to('#scene-section-1', { opacity: 1, duration: 1 })
      .to('.cosmos-card', { opacity: 1, y: 0, duration: 1 }, '-=0.5')
      .to('.cosmos-orbit-svg', { opacity: 1, scale: 1, duration: 1.2 }, '-=1')
      
      // Orbit zoom out/fade
      .to('.cosmos-card', { opacity: 0, y: -40, duration: 1 })
      .to('.cosmos-orbit-svg', { opacity: 0, scale: 1.3, duration: 1.2 }, '-=1')
      .to('#scene-section-1', { opacity: 0, visibility: 'hidden', duration: 0.5 }, '-=0.5')

      // --- SCENE 2: Civilization Transition ---
      .set('#scene-section-2', { visibility: 'visible' })
      .to('#scene-section-2', { opacity: 1, duration: 1 })
      .to('.civ-card', { opacity: 1, y: 0, duration: 1 }, '-=0.5')
      .to('.civ-svg-path', { opacity: 1, scale: 1, duration: 1 }, '-=1')
      // Draw knowledge curve path
      .to('.civ-knowledge-path', { strokeDashoffset: 0, duration: 1.8 }, '-=0.8')
      
      // Dissolve civilization
      .to('.civ-card', { opacity: 0, y: -40, duration: 1 })
      .to('.civ-svg-path', { opacity: 0, y: -50, duration: 1.2 }, '-=1')
      .to('#scene-section-2', { opacity: 0, visibility: 'hidden', duration: 0.5 }, '-=0.5')

      // --- SCENE 3: Kinetic Age Transition ---
      .set('#scene-section-3', { visibility: 'visible' })
      .to('#scene-section-3', { opacity: 1, duration: 1 })
      .to('.ind-card', { opacity: 1, y: 0, duration: 1 }, '-=0.5')
      .to('.ind-gears-svg', { opacity: 1, scale: 1, rotate: '0deg', duration: 1.2 }, '-=1')
      // Spin the gear meshes synchronously
      .to('.gear-large', { rotate: 220, duration: 2 }, '-=0.8')
      .to('.gear-medium', { rotate: -343.75, duration: 2 }, '-=2') // Ratio match: 50r / 32r = 1.5625 ratio (220 * 1.5625 = 343.75)
      .to('.gear-small', { rotate: 500, duration: 2 }, '-=2')    // Ratio match: 50r / 22r = 2.2727 ratio (220 * 2.2727 = 500)
      
      // Dissolve steam/gears
      .to('.ind-card', { opacity: 0, y: -40, duration: 1 })
      .to('.ind-gears-svg', { opacity: 0, scale: 0.7, duration: 1 }, '-=1')
      .to('#scene-section-3', { opacity: 0, visibility: 'hidden', duration: 0.5 }, '-=0.5')

      // --- SCENE 4: Digital Web & AI Transition ---
      .set('#scene-section-4', { visibility: 'visible' })
      .to('#scene-section-4', { opacity: 1, duration: 1 })
      .to('.dig-card', { opacity: 1, y: 0, duration: 1 }, '-=0.5')
      .to('.dig-nodes-svg', { opacity: 1, scale: 1, duration: 1.2 }, '-=1')
      
      // Dissolve networks
      .to('.dig-card', { opacity: 0, y: -40, duration: 1 })
      .to('.dig-nodes-svg', { opacity: 0, scale: 1.2, duration: 1 }, '-=1')
      .to('#scene-section-4', { opacity: 0, visibility: 'hidden', duration: 0.5 }, '-=0.5')

      // --- SCENE 5: Reaching Upward Transition ---
      .set('#scene-section-5', { visibility: 'visible' })
      .to('#scene-section-5', { opacity: 1, duration: 1 })
      .to('.fut-card', { opacity: 1, y: 0, duration: 1 }, '-=0.5')
      .to('.fut-city-svg', { opacity: 0.6, y: 0, duration: 1.2 }, '-=1')
      .to('.fut-rocket-group', { opacity: 1, y: 0, duration: 1.2 }, '-=1')
      // Rocket thrust ascent launch
      .to('.fut-rocket-group', { y: -240, scale: 0.75, duration: 2 }, '-=0.2')
      .to('.fut-city-svg', { y: 60, opacity: 0.1, duration: 2 }, '-=2')
      
      // Dissolve launch scene
      .to('.fut-card', { opacity: 0, y: -40, duration: 1 })
      .to('.fut-rocket-group', { opacity: 0, y: -420, duration: 1 }, '-=1')
      .to('#scene-section-5', { opacity: 0, visibility: 'hidden', duration: 0.5 }, '-=0.5')

      // --- SCENE 6: Outro Final Revelation ---
      .set('#scene-section-6', { visibility: 'visible' })
      .to('#scene-section-6', { opacity: 1, duration: 1 })
      .to('.outro-tagline', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .to('.outro-title', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      .to('.outro-desc', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .to('.outro-btn-group', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4');

    // 3. Navigation jump click listener
    const handleJump = (e) => {
      const sceneIndex = e.detail.sceneIndex;
      
      // Determine target scroll coordinates
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      // Map indices to custom target scroll percentages to center content
      const indexMappings = [0, 0.17, 0.33, 0.49, 0.65, 0.81, 1.0];
      const targetScroll = scrollHeight * indexMappings[sceneIndex];
      
      lenis.scrollTo(targetScroll, {
        duration: 1.8,
        immediate: false
      });
    };

    window.addEventListener('jump-to-scene', handleJump);

    // Cleanups
    return () => {
      gsap.ticker.remove(updateRaf);
      window.removeEventListener('jump-to-scene', handleJump);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      lenis.destroy();
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        width: '100%',
        height: '800vh', // Sets total scroll timeline distance
        position: 'relative'
      }}
    >
      {/* The pinned scene wrapper container */}
      <div 
        ref={scrollWrapperRef}
        style={{
          width: '100%',
          height: '100vh',
          position: 'sticky',
          top: 0,
          left: 0,
          overflow: 'hidden'
        }}
      >
        {/* Render all absolute layered scenes inside the pinned canvas */}
        <Scene0_Spark />
        <Scene1_Cosmos />
        <Scene2_Civilization />
        <Scene3_Industrial />
        <Scene4_Digital />
        <Scene5_Future />
        <Scene6_Outro />
      </div>
    </div>
  );
};
export default SceneManager;
