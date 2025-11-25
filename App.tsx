import React from 'react';
import Hero from './components/Hero';
import StrategySection from './components/StrategySection';
import ConfigSection from './components/ConfigSection';
import SimulatorSection from './components/SimulatorSection';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <main className="flex-grow">
        <Hero />
        <div id="strategy">
          <StrategySection />
        </div>
        <div id="config">
          <ConfigSection />
        </div>
        <SimulatorSection />
      </main>
    </div>
  );
}

export default App;