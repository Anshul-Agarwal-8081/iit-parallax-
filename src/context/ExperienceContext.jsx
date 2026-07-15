import React, { createContext, useContext, useState, useEffect } from 'react';

const ExperienceContext = createContext();

export const ExperienceProvider = ({ children }) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Era Metadata for display on the HUD
  const eraMetadata = [
    { index: 0, title: "Cosmic Origin", year: "-13.8B Yrs", accent: "var(--accent-cyan)" },
    { index: 1, title: "Solar Systems", year: "-4.5B Yrs", accent: "var(--accent-blue)" },
    { index: 2, title: "Rise of Civilization", year: "3000 BC", accent: "var(--accent-bronze)" },
    { index: 3, title: "Industrial Age", year: "1850 AD", accent: "var(--accent-orange)" },
    { index: 4, title: "Silicon Dawn", year: "2000 AD", accent: "var(--accent-purple)" },
    { index: 5, title: "To The Stars", year: "2050 AD", accent: "var(--accent-cyan)" },
    { index: 6, title: "Chronos", year: "∞", accent: "#ffffff" }
  ];

  return (
    <ExperienceContext.Provider value={{
      activeSceneIndex,
      setActiveSceneIndex,
      scrollPercentage,
      setScrollPercentage,
      scrollVelocity,
      setScrollVelocity,
      isMuted,
      setIsMuted,
      isLoading,
      setIsLoading,
      eraMetadata
    }}>
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = () => {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error('useExperience must be used within an ExperienceProvider');
  }
  return context;
};
