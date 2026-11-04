import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SectionId } from '../types';

interface HeroProps {
  onNavigate: (section: SectionId) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [activeMode, setActiveMode] = useState<'paper' | 'data'>('data');

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-white relative overflow-hidden">
      
      {/* Subtle Google-style background radial gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#e8f0fe]/60 via-[#f8f9fa]/30 to-transparent blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#e8f0fe] text-[#1a73e8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a73e8]" />
            <span>GAMP® 5 Second Edition (2022)</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#e6f4ea] text-[#137333]">
            <Sparkles className="w-3 h-3 text-[#1e8e3e]" />
            <span>FDA CSA Framework</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#f1f3f4] text-[#5f6368]">
            <span>21 CFR Part 11 & EU Annex 11</span>
          </span>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#202124] tracking-tight leading-tight mb-6">
            Validate software with <span className="text-[#1a73e8]">data</span>, not paper.
          </h1>
          <p className="text-lg sm:text-xl text-[#5f6368] font-normal leading-relaxed max-w-2xl mx-auto mb-8">
            Transition your Life Sciences organization from manual screenshot binders to continuous, data-driven validation powered by critical thinking and live telemetry.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('roadmap')}
              className="w-full sm:w-auto bg-[#1a73e8] hover:bg-[#1557b0] text-white font-medium px-7 py-3 rounded-full shadow-sm hover:shadow transition-all flex items-center justify-center space-x-2 text-sm"
            >
              <span>Explore 4-Phase Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('comparison')}
              className="w-full sm:w-auto bg-white hover:bg-[#f8f9fa] text-[#1a73e8] border border-[#dadce0] hover:border-[#bdc1c6] font-medium px-6 py-3 rounded-full transition-all text-sm"
            >
              Compare Paper vs Data
            </button>
          </div>
        </div>

        {/* Clean Interactive Showcase Card (Google Card Style) */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#dadce0] shadow-google p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-5 border-b border-[#f1f3f4] gap-3">
            <div>
              <h3 className="text-base font-bold text-[#202124]">Comparison at a Glance</h3>
              <p className="text-xs text-[#5f6368]">Toggle below to see the operational difference</p>
            </div>

            {/* Google Pill Switcher */}
            <div className="inline-flex p-1 bg-[#f1f3f4] rounded-full">
              <button
                onClick={() => setActiveMode('paper')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeMode === 'paper' 
                    ? 'bg-white text-[#d93025] shadow-sm font-semibold' 
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                Paper-Driven CSV
              </button>
              <button
                onClick={() => setActiveMode('data')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeMode === 'data' 
                    ? 'bg-white text-[#1e8e3e] shadow-sm font-semibold' 
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                Data-Driven CSA
              </button>
            </div>
          </div>

          {/* Interactive Metrics Preview */}
          {activeMode === 'paper' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl bg-[#fce8e6]/40 border border-[#fce8e6]">
                <div className="text-xs font-semibold text-[#c5221f] uppercase tracking-wide">Effort Focus</div>
                <div className="text-2xl font-bold text-[#c5221f] mt-1">80% Paperwork</div>
                <div className="text-xs text-[#5f6368] mt-1">Screenshot cropping & Word table formatting.</div>
              </div>
              <div className="p-4 rounded-xl bg-[#fce8e6]/40 border border-[#fce8e6]">
                <div className="text-xs font-semibold text-[#c5221f] uppercase tracking-wide">Cycle Time</div>
                <div className="text-2xl font-bold text-[#c5221f] mt-1">3–6 Months</div>
                <div className="text-xs text-[#5f6368] mt-1">Frozen releases awaiting manual signature routing.</div>
              </div>
              <div className="p-4 rounded-xl bg-[#fce8e6]/40 border border-[#fce8e6]">
                <div className="text-xs font-semibold text-[#c5221f] uppercase tracking-wide">Traceability</div>
                <div className="text-2xl font-bold text-[#c5221f] mt-1">Static Excel</div>
                <div className="text-xs text-[#5f6368] mt-1">Manual spreadsheets outdated within weeks.</div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl bg-[#e6f4ea]/40 border border-[#e6f4ea]">
                <div className="text-xs font-semibold text-[#137333] uppercase tracking-wide">Effort Focus</div>
                <div className="text-2xl font-bold text-[#137333] mt-1">80% Risk Testing</div>
                <div className="text-xs text-[#5f6368] mt-1">Engineers test real patient & software risks.</div>
              </div>
              <div className="p-4 rounded-xl bg-[#e6f4ea]/40 border border-[#e6f4ea]">
                <div className="text-xs font-semibold text-[#137333] uppercase tracking-wide">Cycle Time</div>
                <div className="text-2xl font-bold text-[#137333] mt-1">Continuous</div>
                <div className="text-xs text-[#5f6368] mt-1">Automated regression & CI/CD deployment gates.</div>
              </div>
              <div className="p-4 rounded-xl bg-[#e6f4ea]/40 border border-[#e6f4ea]">
                <div className="text-xs font-semibold text-[#137333] uppercase tracking-wide">Traceability</div>
                <div className="text-2xl font-bold text-[#137333] mt-1">Live ALM Graph</div>
                <div className="text-xs text-[#5f6368] mt-1">Always-on 1-click audit-ready digital trace.</div>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#f1f3f4] flex items-center justify-between text-xs text-[#5f6368]">
            <span>Endorsed by ISPE & FDA CSA Guidelines</span>
            <button 
              onClick={() => onNavigate('comparison')}
              className="text-[#1a73e8] hover:underline font-medium inline-flex items-center space-x-1"
            >
              <span>See full comparison</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* 4 Google-Style Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto text-center">
          <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
            <div className="text-2xl md:text-3xl font-bold text-[#1a73e8]">65%</div>
            <div className="text-xs text-[#5f6368] mt-0.5">Less paperwork effort</div>
          </div>
          <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
            <div className="text-2xl md:text-3xl font-bold text-[#1e8e3e]">4x Faster</div>
            <div className="text-xs text-[#5f6368] mt-0.5">GxP release cycle</div>
          </div>
          <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
            <div className="text-2xl md:text-3xl font-bold text-[#f9ab00]">100%</div>
            <div className="text-xs text-[#5f6368] mt-0.5">Digital traceability</div>
          </div>
          <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
            <div className="text-2xl md:text-3xl font-bold text-[#d93025]">Zero</div>
            <div className="text-xs text-[#5f6368] mt-0.5">Screenshot binders</div>
          </div>
        </div>

      </div>
    </section>
  );
};
