import React, { useEffect, useRef } from 'react';
import { useExperience } from '../../context/ExperienceContext';

export const BackgroundCanvas = () => {
  const { activeSceneIndex, scrollPercentage, scrollVelocity } = useExperience();
  const canvasRef = useRef(null);
  
  // Mouse coordinates tracking
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracker
    const handleMouseMove = (e) => {
      mouse.current.targetX = e.clientX;
      mouse.current.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize tracker
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize Particles
    const maxParticles = 250;
    const particles = [];
    
    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.z = Math.random() * 2 + 0.5; // depth
        this.size = Math.random() * 1.5 + 0.5;
        this.color = '#ffffff';
        this.alpha = Math.random() * 0.5 + 0.2;
        this.vx = (Math.random() - 0.5) * 0.2;
        this.vy = (Math.random() - 0.5) * 0.2;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.05 + 0.01;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
        this.pulseDir = Math.random() > 0.5 ? 1 : -1;
      }

      update(sceneIndex, velocity, scrollPct) {
        // Smoothly update mouse coordinates
        mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.05;
        mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.05;

        // SCENE 0: Spark / Cosmic Void
        if (sceneIndex === 0) {
          this.color = '#ffffff';
          // Particles pull toward center, then fly away based on scroll
          const centerX = width / 2;
          const centerY = height / 2;
          
          if (scrollPct < 5) {
            // Compress particles into central spark
            const dx = centerX - this.x;
            const dy = centerY - this.y;
            this.x += dx * 0.05;
            this.y += dy * 0.05;
            this.size = 1.2;
            this.alpha = 0.8;
          } else {
            // Burst expansion
            const angle = Math.atan2(this.y - centerY, this.x - centerX);
            const burstSpeed = (scrollPct * 0.25) / this.z;
            this.x += Math.cos(angle) * burstSpeed;
            this.y += Math.sin(angle) * burstSpeed;
            this.alpha = Math.max(0, 1 - (scrollPct - 5) / 10);
          }
        }
        
        // SCENE 1: Starfield (3D drift)
        else if (sceneIndex === 1) {
          this.color = '#e0f7fc';
          // 3D forward translation
          this.y += this.vy * (1 + Math.abs(velocity) * 0.02);
          this.x += this.vx * (1 + Math.abs(velocity) * 0.02);
          
          // Slight orbital swirl
          const dx = this.x - width / 2;
          const dy = this.y - height / 2;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const swirl = 0.0001 * (1 + Math.abs(velocity) * 0.05);
          this.x += -dy * swirl;
          this.y += dx * swirl;

          // Parallax mouse push
          const mx = (mouse.current.x - width / 2) * 0.02 / this.z;
          const my = (mouse.current.y - height / 2) * 0.02 / this.z;
          this.renderX = this.x + mx;
          this.renderY = this.y + my;
          
          // Re-loop
          if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
            this.reset();
            // Start from center to look like moving forward
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 50;
            this.x = width / 2 + Math.cos(angle) * radius;
            this.y = height / 2 + Math.sin(angle) * radius;
          }
        }

        // SCENE 2: Civilization (Constellations / Bronze Glyphs)
        else if (sceneIndex === 2) {
          this.color = '#c5a880'; // Bronze
          this.x += this.vx * 0.5;
          this.y += this.vy * 0.5;

          // Subtle pulse
          this.alpha += this.pulseSpeed * this.pulseDir;
          if (this.alpha > 0.8 || this.alpha < 0.2) this.pulseDir *= -1;

          // Re-loop bounds
          if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
            this.reset();
          }
        }

        // SCENE 3: Industrial (Gears Spark/Electricity)
        else if (sceneIndex === 3) {
          this.color = '#ff9100'; // Orange sparks
          // Sparks fall down under physical gravity
          this.y += (1.2 / this.z) + Math.random() * 0.5;
          this.x += (Math.sin(this.angle) * 0.4);
          this.angle += 0.02;

          this.alpha -= 0.003;
          if (this.alpha <= 0) {
            this.reset();
            this.y = Math.random() * (height * 0.3); // Spawn in upper area
            this.alpha = Math.random() * 0.8 + 0.2;
          }
        }

        // SCENE 4: Digital / Neural Network (Cyan nodes)
        else if (sceneIndex === 4) {
          this.color = '#00f0ff'; // Cyan
          // Flow in network grids
          this.x += this.vx * 0.8;
          this.y += this.vy * 0.8;

          // Re-loop bounds
          if (this.x < 0 || this.x > width) this.vx *= -1;
          if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        // SCENE 5 & 6: Future Space Grid / City (Upward flows)
        else if (sceneIndex >= 5) {
          this.color = sceneIndex === 5 ? '#9d4edd' : '#00f0ff'; // Purple to Cyan
          // Float vertically upward
          this.y -= (0.8 / this.z) * (1 + Math.abs(velocity) * 0.05);
          this.x += Math.sin(this.y * 0.005 + this.z) * 0.15;
          
          this.alpha = Math.max(0, Math.min(1, this.y / (height * 0.8))); // Fade near top

          if (this.y < 0) {
            this.reset();
            this.y = height;
          }
        }
      }

      draw() {
        const rx = this.renderX || this.x;
        const ry = this.renderY || this.y;

        ctx.beginPath();
        ctx.arc(rx, ry, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.fill();
      }
    }

    // Populate particles array
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Tesla Electric Arc generation for Scene 3
    let lightningTimer = 0;
    const drawElectricArc = () => {
      if (Math.random() > 0.94) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 145, 0, 0.4)';
        ctx.lineWidth = Math.random() * 1.5 + 0.5;
        
        const startX = Math.random() * width;
        const startY = Math.random() * height * 0.4;
        let curX = startX;
        let curY = startY;

        ctx.moveTo(startX, startY);
        for (let j = 0; j < 6; j++) {
          curX += (Math.random() - 0.5) * 80;
          curY += Math.random() * 60 + 20;
          ctx.lineTo(curX, curY);
        }
        ctx.stroke();
      }
    };

    // Render Scene 5/6 Floor Grid
    const drawGrid = (opacity) => {
      ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * 0.15})`;
      ctx.lineWidth = 1;
      
      const horizon = height * 0.65;
      const lines = 16;
      
      // Perspective radial lines
      for (let i = 0; i <= lines; i++) {
        const xVal = (width / lines) * i;
        ctx.beginPath();
        ctx.moveTo(width / 2, horizon);
        ctx.lineTo(xVal, height);
        ctx.stroke();
      }

      // Horizontal depth lines
      const depthLines = 8;
      for (let i = 0; i < depthLines; i++) {
        // Exponential scaling for depth compression
        const yVal = horizon + (height - horizon) * Math.pow(i / depthLines, 2);
        ctx.beginPath();
        ctx.moveTo(0, yVal);
        ctx.lineTo(width, yVal);
        ctx.stroke();
      }
    };

    // Global transitions transparency
    let transitionAlpha = 0;

    // Loop callback
    const tick = () => {
      // Create trailing bloom effect
      if (activeSceneIndex === 0) {
        ctx.fillStyle = 'rgba(3, 3, 3, 0.2)';
      } else {
        ctx.fillStyle = 'rgba(3, 3, 3, 0.45)'; // standard dark refresh
      }
      ctx.fillRect(0, 0, width, height);

      // Render perspective grid in future segments
      if (activeSceneIndex >= 5) {
        drawGrid(0.7);
      }

      // Render standard particle ticks
      particles.forEach((p) => {
        p.update(activeSceneIndex, scrollVelocity, scrollPercentage);
        p.draw();
      });

      // Special Scene effects
      if (activeSceneIndex === 2) {
        // Constellation connection lines (Scene 2)
        ctx.strokeStyle = 'rgba(197, 168, 128, 0.08)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 85) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }
      
      else if (activeSceneIndex === 3) {
        drawElectricArc();
      }
      
      else if (activeSceneIndex === 4) {
        // Neural net connecting lines + Cursor Attraction (Scene 4)
        ctx.lineWidth = 0.6;
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];
          
          // Connect to cursor
          const mDx = mouse.current.x - p1.x;
          const mDy = mouse.current.y - p1.y;
          const mDist = Math.sqrt(mDx * mDx + mDy * mDy);
          if (mDist < 150) {
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.25 * (1 - mDist / 150)})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.current.x, mouse.current.y);
            ctx.stroke();
          }

          // Connect to adjacent nodes
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
              ctx.strokeStyle = `rgba(0, 240, 255, ${0.12 * (1 - dist / 100)})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // Cleanups
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [activeSceneIndex, scrollPercentage, scrollVelocity]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 2,
        pointerEvents: 'none',
        display: 'block'
      }}
    />
  );
};
export default BackgroundCanvas;
