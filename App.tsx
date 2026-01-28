import React from 'react';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Services from './components/Sections/Services';
import Works from './components/Sections/Works';
import Contact from './components/Sections/Contact';
import Footer from './components/Layout/Footer';
import NoiseOverlay from './components/UI/NoiseOverlay';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-offWhite text-ink font-sans selection:bg-accent selection:text-white">
      <NoiseOverlay />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Works />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;