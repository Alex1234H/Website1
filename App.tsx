import React, { useState, useEffect } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveDataLab } from './components/InteractiveDataLab';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { TransformationPillars } from './components/TransformationPillars';
import { ChangeRoadmap } from './components/ChangeRoadmap';
import { RegulatoryEvidence } from './components/RegulatoryEvidence';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  // Handle smooth scroll navigation
  const handleNavigate = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Scroll spy to update active nav state
  useEffect(() => {
    const sections: SectionId[] = [
      'hero',
      'lab',
      'comparison',
      'pillars',
      'roadmap',
      'myths'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        if (section === 'hero' && window.scrollY < 200) {
          setActiveSection('hero');
          break;
        }
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#202124] flex flex-col font-sans selection:bg-[#e8f0fe] selection:text-[#1a73e8]">
      
      {/* Google-Style Clean Navbar */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={handleNavigate}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <div id="hero">
          <Hero 
            onNavigate={handleNavigate} 
          />
        </div>

        {/* Gamified Paper-to-Data Transformation Lab */}
        <div id="lab">
          <InteractiveDataLab />
        </div>

        {/* 1. Paper vs Data Comparison */}
        <ComparisonMatrix />

        {/* 2. The 4 Transformation Pillars */}
        <TransformationPillars />

        {/* 3. Phased Change Roadmap */}
        <ChangeRoadmap />

        {/* 4. Regulatory Evidence & Mythbusters */}
        <RegulatoryEvidence />
      </main>

      {/* Google-Style Clean Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
};

export default App;
