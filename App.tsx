import React, { useState, useEffect } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { StakeholderViews } from './components/StakeholderViews';
import { TransformationPillars } from './components/TransformationPillars';
import { ChangeRoadmap } from './components/ChangeRoadmap';
import { MaturityAssessment } from './components/MaturityAssessment';
import { RoiCalculator } from './components/RoiCalculator';
import { RegulatoryEvidence } from './components/RegulatoryEvidence';
import { ContactSection } from './components/ContactSection';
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
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleOpenAssessment = () => {
    handleNavigate('assessment');
  };

  // Observe scroll position to highlight active section in navbar
  useEffect(() => {
    const sections: SectionId[] = [
      'hero',
      'comparison',
      'stakeholders',
      'pillars',
      'roadmap',
      'assessment',
      'roi',
      'myths',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const section of sections) {
        if (section === 'hero' && window.scrollY < 300) {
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
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Sticky Navigation */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={handleNavigate}
        onOpenAssessment={handleOpenAssessment}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <div id="hero">
          <Hero 
            onNavigate={handleNavigate} 
            onOpenAssessment={handleOpenAssessment}
          />
        </div>

        {/* 1. Comparison Matrix: Paper CSV vs Data CSA */}
        <ComparisonMatrix />

        {/* 2. Stakeholder Dynamics & Overcoming Resistance */}
        <StakeholderViews />

        {/* 3. The 4 Transformation Pillars */}
        <TransformationPillars />

        {/* 4. The 4-Phase ADKAR Change Roadmap */}
        <ChangeRoadmap />

        {/* 5. Interactive Validation Maturity Diagnostic */}
        <MaturityAssessment 
          onContactClick={() => handleNavigate('contact')}
        />

        {/* 6. Business Case & ROI Simulator */}
        <RoiCalculator 
          onContactClick={() => handleNavigate('contact')}
        />

        {/* 7. Regulatory Evidence & Mythbusters */}
        <RegulatoryEvidence />

        {/* 8. Advisory Services & Contact Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
};

export default App;
