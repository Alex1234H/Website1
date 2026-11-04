import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { SectionId } from '../types';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'lab', label: 'Interactive Lab' },
    { id: 'comparison', label: 'Paper vs Data' },
    { id: 'pillars', label: '4 Pillars' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'myths', label: 'Regulatory Proof' },
  ];

  const handleNavClick = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 bg-white ${
      isScrolled ? 'shadow-google-card border-b border-[#dadce0]' : 'border-b border-[#e8eaed]'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo - Clean Google Style */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            {/* 4-Color Google-Style Geometric Dot Logo */}
            <div className="flex items-center space-x-1">
              <span className="w-3 h-3 rounded-full bg-[#4285F4]"></span>
              <span className="w-3 h-3 rounded-full bg-[#EA4335]"></span>
              <span className="w-3 h-3 rounded-full bg-[#FBBC05]"></span>
              <span className="w-3 h-3 rounded-full bg-[#34A853]"></span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-[#202124] tracking-tight">
                VALI<span className="text-[#1a73e8]">:</span>DATA
              </span>
              <span className="text-[11px] font-medium text-[#5f6368] px-2 py-0.5 rounded-full bg-[#f1f3f4] hidden sm:inline-block">
                GAMP® 5 2nd Ed
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive 
                      ? 'text-[#1a73e8] bg-[#e8f0fe] font-semibold' 
                      : 'text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden sm:flex items-center">
            <button
              onClick={() => handleNavClick('roadmap')}
              className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-sm font-medium px-5 py-2 rounded-full transition-all shadow-sm hover:shadow"
            >
              Explore Blueprint
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => handleNavClick('roadmap')}
              className="bg-[#1a73e8] text-white text-xs font-medium px-3.5 py-1.5 rounded-full"
            >
              Blueprint
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#5f6368] hover:bg-[#f1f3f4]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#dadce0] px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#3c4043] hover:bg-[#f8f9fa]"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-[#f1f3f4]">
            <button
              onClick={() => handleNavClick('roadmap')}
              className="w-full bg-[#1a73e8] text-white font-medium py-2.5 rounded-full text-sm"
            >
              Explore 4-Phase Roadmap
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
