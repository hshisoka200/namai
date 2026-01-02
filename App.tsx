
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AdventureCards from './components/AdventureCards';
import Comparison from './components/Comparison';
import Hospitality from './components/Hospitality';
import Footer from './components/Footer';
import BookingFloatingButton from './components/BookingFloatingButton';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-charcoal overflow-x-hidden">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <Hero />
        <AdventureCards />
        <Comparison />
        <Hospitality />
      </main>

      <Footer />
      
      <BookingFloatingButton />
      <AIAssistant />
    </div>
  );
};

export default App;
