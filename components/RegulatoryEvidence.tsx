import React, { useState } from 'react';
import { REGULATORY_MYTHS } from '../data/content';
import { 
  ShieldCheck, 
  HelpCircle, 
  CheckCircle, 
  Quote, 
  BookOpen, 
  ExternalLink,
  Scale
} from 'lucide-react';

export const RegulatoryEvidence: React.FC = () => {
  const [activeMythIndex, setActiveMythIndex] = useState<number>(0);

  const activeMyth = REGULATORY_MYTHS[activeMythIndex];

  return (
    <section id="myths" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-400 mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>Regulatory Truth & Evidence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Debunking the Top 4 Validation Myths
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            90% of paperwork waste stems from corporate folklore and defense mechanisms, not real regulatory mandates. Here is what the FDA and ISPE GAMP® 5 2nd Edition actually say.
          </p>
        </div>

        {/* Regulatory Standards Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <span className="text-xs font-mono font-bold text-brand-400 block">ISPE GAMP® 5</span>
            <span className="text-xs text-slate-300">Second Edition (2022)</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <span className="text-xs font-mono font-bold text-emerald-400 block">FDA CDRH / CDER</span>
            <span className="text-xs text-slate-300">CSA Draft Guidance</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <span className="text-xs font-mono font-bold text-teal-400 block">PIC/S PI 011-3</span>
            <span className="text-xs text-slate-300">Computerised Systems</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
            <span className="text-xs font-mono font-bold text-amber-400 block">21 CFR Part 11</span>
            <span className="text-xs text-slate-300">Electronic Records & Signatures</span>
          </div>
        </div>

        {/* Myth Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {REGULATORY_MYTHS.map((m, idx) => {
            const isSelected = activeMythIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveMythIndex(idx)}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-950 border-emerald-500 shadow-lg ring-1 ring-emerald-500'
                    : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                    isSelected ? 'text-emerald-400' : 'text-slate-500'
                  }`}>
                    Myth 0{idx + 1}
                  </span>
                  <HelpCircle className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-slate-600'}`} />
                </div>
                <p className={`text-xs font-semibold line-clamp-2 ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                  {m.myth}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Myth Deep-Dive Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          
          {/* Top: The Myth */}
          <div className="mb-6 p-4 rounded-xl bg-rose-950/20 border border-rose-900/30">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400 block mb-1">
              The Pervasive Myth:
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-rose-200">
              {activeMyth.myth}
            </h3>
          </div>

          {/* Middle: The Regulatory Reality */}
          <div className="mb-8 p-6 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-2">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span>The Regulatory Reality</span>
            </div>
            <p className="text-base text-slate-200 leading-relaxed">
              {activeMyth.reality}
            </p>
          </div>

          {/* Bottom: Official Citation & Quote */}
          <div className="p-6 rounded-xl bg-brand-950/30 border border-brand-800/40 relative">
            <div className="flex items-start space-x-4">
              <Quote className="w-8 h-8 text-brand-400 flex-shrink-0 mt-1 opacity-80" />
              <div>
                <p className="text-base italic text-slate-200 font-medium leading-relaxed">
                  {activeMyth.quotation}
                </p>
                <div className="mt-4 flex items-center space-x-2 text-xs font-mono text-brand-300 font-bold">
                  <BookOpen className="w-4 h-4" />
                  <span>Authority Source: {activeMyth.authoritySource}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
