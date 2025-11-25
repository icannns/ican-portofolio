import React from 'react';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import BackgroundAurora from './components/BackgroundAurora';

function App() {
  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-white selection:bg-cyan-500 selection:text-white transition-colors duration-300 relative overflow-x-hidden">
      <div className="hidden dark:block">
        <BackgroundAurora />
      </div>
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
