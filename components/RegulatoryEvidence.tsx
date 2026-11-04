import React, { useState } from 'react';
import { REGULATORY_MYTHS } from '../data/content';
import { Check, X, BookOpen } from 'lucide-react';

export const RegulatoryEvidence: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const active = REGULATORY_MYTHS[selectedIdx];

  return (
    <section id="myths" className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full inline-block mb-3">
            Inspector Insights
          </span>
          <h2 className="text-3xl font-bold text-[#202124] tracking-tight">
            Debunking Validation Myths
          </h2>
          <p className="mt-2 text-sm text-[#5f6368]">
            What do FDA and ISPE regulations actually mandate? Distinguishing regulatory requirements from internal folklore.
          </p>
        </div>

        {/* 4 Myth Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
          {REGULATORY_MYTHS.map((m, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                className={`p-3.5 rounded-xl text-left border transition-all ${
                  isSelected 
                    ? 'bg-[#e8f0fe] border-[#1a73e8] text-[#1a73e8]' 
                    : 'bg-white border-[#dadce0] hover:bg-[#f8f9fa] text-[#5f6368]'
                }`}
              >
                <div className="text-[11px] font-mono font-bold mb-1">
                  Myth 0{idx + 1}
                </div>
                <div className="text-xs font-semibold line-clamp-2">
                  {m.myth}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Myth Box (Google Card) */}
        <div className="bg-white rounded-2xl border border-[#dadce0] shadow-google p-6 sm:p-8 space-y-5">
          
          <div className="p-4 rounded-xl bg-[#fce8e6]/40 border border-[#fce8e6] flex items-start space-x-3">
            <X className="w-4 h-4 text-[#d93025] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-[#c5221f] uppercase tracking-wide">The Pervasive Myth</div>
              <div className="text-sm font-semibold text-[#202124] mt-0.5">{active.myth}</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#e6f4ea]/40 border border-[#e6f4ea] flex items-start space-x-3">
            <Check className="w-4 h-4 text-[#1e8e3e] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-[#137333] uppercase tracking-wide">The Regulatory Reality</div>
              <div className="text-sm text-[#3c4043] mt-0.5 leading-relaxed">{active.reality}</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4]">
            <div className="flex items-start space-x-3">
              <BookOpen className="w-4 h-4 text-[#1a73e8] flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs sm:text-sm italic text-[#3c4043] leading-relaxed">
                  {active.quotation}
                </p>
                <div className="mt-2 text-xs font-medium text-[#1a73e8]">
                  Source: {active.authoritySource}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
