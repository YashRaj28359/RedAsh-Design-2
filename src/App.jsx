import React from 'react';
import { useLenis } from './hooks/useLenis';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';

function App() {
  useLenis();

  return (
    <div className="relative bg-[#F9F9F9]">
      <Navbar />
      <Hero />
    </div>
  );
}

export default App;
