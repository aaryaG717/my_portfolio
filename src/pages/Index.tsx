
import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certificates from '@/components/Certificates';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-white text-black">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <hr className="section-rule" />
        <About />
        <hr className="section-rule" />
        <Skills />
        <hr className="section-rule" />
        <Projects />
        <hr className="section-rule" />
        <Certificates />
        <hr className="section-rule" />
        <Resume />
        <hr className="section-rule" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
