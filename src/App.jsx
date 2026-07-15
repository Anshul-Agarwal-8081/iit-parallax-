import React from 'react';
import { ExperienceProvider } from './context/ExperienceContext';
import RootLayout from './components/layout/RootLayout';
import BackgroundCanvas from './components/effects/BackgroundCanvas';
import SceneManager from './scenes/SceneManager';

export const App = () => {
  return (
    <ExperienceProvider>
      <RootLayout>
        {/* Background GPU Canvas Simulation */}
        <BackgroundCanvas />

        {/* Scroll pin manager and individual epochs */}
        <SceneManager />
      </RootLayout>
    </ExperienceProvider>
  );
};
export default App;
