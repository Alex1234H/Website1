import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Menu, 
  X, 
  FileText, 
  Compass, 
  Calculator, 
  CheckCircle, 
  Layers, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { SectionId } from '../types';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onOpenAssessment }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: SectionId; label: string; icon: any }[] = [
    { id: 'comparison', label: 'The Shift', icon: Compass },
    { id: 'stakeholders', label: 'Stakeholders', icon: Layers },
    { id: 'pillars', label: '4 Pillars', icon: CheckCircle },
    { id: 'roadmap', label: 'Roadmap', icon: FileText },
    { id: 'roi', label: 'ROI Calculator', icon: Calculator },
    { id: 'myths', label: 'Regulatory Proof', icon: BookOpen },
  ];

  const handleNavClick = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-slate-800 py-3' 
        : 'bg-slate-950/80 backdrop-blur-sm py-4 border-b border-slate-800/60'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-500 p-0.5 shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-emerald-400 group-hover:text-brand-300 transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-white font-extrabold tracking-tight text-lg">VALI<span className="text-emerald-400">:</span>DATA</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-brand-900/80 text-brand-300 border border-brand-700/50">
                  GAMP® 5 2nd Ed
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Continuous Data-Driven Validation</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                    isActive 
                      ? 'text-white bg-slate-800/80 text-brand-300' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={onOpenAssessment}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-sm shadow-md shadow-emerald-500/20 transition-all flex items-center space-x-1.5 hover:shadow-emerald-500/30"
            >
              <span>Maturity Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="border border-slate-700 hover:border-brand-400 text-slate-200 hover:text-white text-sm font-medium px-3.5 py-2 rounded-lg transition-colors bg-slate-900/50"
            >
              Consulting
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={onOpenAssessment}
              className="bg-emerald-500 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs"
            >
              Quiz
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800 flex items-center space-x-2.5"
              >
                <Icon className="w-4 h-4 text-emerald-400" />
                <span>{link.label}</span>
              </button>
            );
          })}
          <div className="pt-3 border-t border-slate-800 flex flex-col space-y-2">
            <button
              onClick={() => {
                onOpenAssessment();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-lg text-sm flex items-center justify-center space-x-2"
            >
              <span>Take Maturity Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full text-center border border-slate-700 text-slate-300 py-2 rounded-lg text-sm"
            >
              Book Change Advisory
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
