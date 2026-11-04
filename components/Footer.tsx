import React from 'react';
import { ShieldCheck, Heart, ExternalLink } from 'lucide-react';
import { SectionId } from '../types';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-white font-extrabold text-base tracking-tight">
                VALI<span className="text-emerald-400">:</span>DATA
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Empowering Life Sciences organizations to transition from traditional paper-driven CSV to continuous, data-driven Computer Software Assurance (CSA) aligned with GAMP® 5 Second Edition.
            </p>
            <div className="text-xs text-slate-500 font-mono">
              Aligned with: ISPE GAMP® 5 2nd Ed • FDA CSA • 21 CFR Part 11 • EU Annex 11
            </div>
          </div>

          {/* Core Framework Links */}
          <div>
            <h4 className="text-xs uppercase font-bold text-white tracking-wider mb-3">
              Framework & Tools
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('comparison')} className="hover:text-emerald-400 transition-colors">
                  Paper CSV vs Data CSA
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('stakeholders')} className="hover:text-emerald-400 transition-colors">
                  Stakeholder Alignment
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pillars')} className="hover:text-emerald-400 transition-colors">
                  The 4 Transformation Pillars
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('roadmap')} className="hover:text-emerald-400 transition-colors">
                  ADKAR Change Roadmap
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('assessment')} className="hover:text-emerald-400 transition-colors">
                  Validation Maturity Diagnostic
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('roi')} className="hover:text-emerald-400 transition-colors">
                  ROI & Hours Saved Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Advisory & Standards */}
          <div>
            <h4 className="text-xs uppercase font-bold text-white tracking-wider mb-3">
              Change Advisory
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition-colors">
                  Executive Briefing (2 Hours)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition-colors">
                  CSV-to-CSA Transformation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition-colors">
                  SOP & Policy Modernization
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('myths')} className="hover:text-emerald-400 transition-colors">
                  Regulatory Evidence & Myths
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal Disclaimer */}
        <div className="pt-8 border-t border-slate-900 text-[11px] text-slate-500 space-y-2 leading-relaxed">
          <p>
            <strong>Disclaimer:</strong> GAMP® is a registered trademark of ISPE (International Society for Pharmaceutical Engineering). This portal is an educational and change management advisory resource dedicated to modernizing software quality practices in regulated Life Sciences. Reference to regulatory guidance documents (FDA, EMA, PIC/S) does not constitute direct endorsement by those agencies.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 text-slate-500">
            <span>© {new Date().getFullYear()} VALI:DATA Change Management Hub. All rights reserved.</span>
            <span className="mt-2 sm:mt-0">Continuous Quality & Patient Safety First</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
