import React from 'react';
import { CustomCursor } from '../ui/CustomCursor';
import { HUD } from './HUD';
import { Navigation } from './Navigation';
import { NoiseOverlay } from '../effects/NoiseOverlay';

export const RootLayout = ({ children }) => {
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Noise Grain Film effect */}
      <NoiseOverlay />

      {/* Volumetric Spotlight follow */}
      <div className="spotlight-overlay" />

      {/* Global Interactive Overlays */}
      <HUD />
      <Navigation />

      {/* Main Storytelling Content */}
      <main id="main-content" style={{ position: 'relative', zIndex: 10, width: '100%' }}>
        {children}
      </main>
    </div>
  );
};
export default RootLayout;
