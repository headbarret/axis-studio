import React, { useEffect } from 'react';
import Hero from './components/Hero';
import CompareSlider from './components/CompareSlider';
import MaterialMatrix from './components/MaterialMatrix';
import Timeline from './components/Timeline';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  // Fade-in on scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const els = document.querySelectorAll('.fade-in');
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ background: '#121213', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <CompareSlider />
      <MaterialMatrix />
      <Timeline />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
