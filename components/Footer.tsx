import React from 'react';
import { SectionId } from '../types';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-[#e8eaed] py-10 text-xs text-[#5f6368]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-[#f1f3f4]">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]"></span>
            </div>
            <span className="text-sm font-bold text-[#202124]">
              VALI<span className="text-[#1a73e8]">:</span>DATA
            </span>
            <span className="text-[11px] text-[#80868b]">| Continuous GAMP® 5 Validation</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#5f6368]">
            <button onClick={() => onNavigate('lab')} className="hover:text-[#1a73e8] transition-colors">
              Interactive Lab
            </button>
            <button onClick={() => onNavigate('comparison')} className="hover:text-[#1a73e8] transition-colors">
              Paper vs Data
            </button>
            <button onClick={() => onNavigate('pillars')} className="hover:text-[#1a73e8] transition-colors">
              4 Pillars
            </button>
            <button onClick={() => onNavigate('roadmap')} className="hover:text-[#1a73e8] transition-colors">
              4-Phase Roadmap
            </button>
            <button onClick={() => onNavigate('myths')} className="hover:text-[#1a73e8] transition-colors">
              Regulatory Proof
            </button>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="pt-6 text-[11px] text-[#80868b] leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p>
            GAMP® is a registered trademark of ISPE. VALI:DATA is an educational and change management blueprint for regulated Life Sciences.
          </p>
          <span>© {new Date().getFullYear()} VALI:DATA. All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
};
