import React, { useState } from 'react';
import { COMPARISON_DIMENSIONS } from '../data/content';
import { Check, X } from 'lucide-react';

export const ComparisonMatrix: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const activeDim = COMPARISON_DIMENSIONS[selectedIdx];

  return (
    <section id="comparison" className="py-16 md:py-20 bg-[#f8f9fa] border-t border-b border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full inline-block mb-3">
            The Operational Shift
          </span>
          <h2 className="text-3xl font-bold text-[#202124] tracking-tight">
            Paper CSV vs. Data-Driven CSA
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            Traditional CSV documents compliance after the fact. Modern CSA verifies software quality and patient safety continuously.
          </p>
        </div>

        {/* Clean Google Tab Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {COMPARISON_DIMENSIONS.map((dim, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIdx(idx)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedIdx === idx
                  ? 'bg-[#1a73e8] text-white shadow-sm'
                  : 'bg-white text-[#5f6368] hover:text-[#202124] border border-[#dadce0]'
              }`}
            >
              {dim.category}
            </button>
          ))}
        </div>

        {/* Comparison Card (Side by Side Clean) */}
        <div className="bg-white rounded-2xl border border-[#dadce0] shadow-google overflow-hidden">
          
          <div className="px-6 py-4 bg-[#f8f9fa] border-b border-[#e8eaed] flex items-center justify-between">
            <span className="text-sm font-bold text-[#202124]">
              {activeDim.category}
            </span>
            <span className="text-xs text-[#5f6368] font-mono">
              Dimension 0{selectedIdx + 1} of 0{COMPARISON_DIMENSIONS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e8eaed]">
            
            {/* Traditional Paper-Driven */}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center space-x-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-[#fce8e6] text-[#c5221f]">
                  <X className="w-3.5 h-3.5" />
                  <span>Paper-Driven CSV</span>
                </span>
                <span className="text-xs font-medium text-[#c5221f]">
                  {activeDim.paperDriven.risk} Regulatory Drag
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#202124]">
                {activeDim.paperDriven.title}
              </h3>
              
              <p className="text-sm text-[#5f6368] leading-relaxed">
                {activeDim.paperDriven.description}
              </p>

              <div className="pt-4 border-t border-[#f1f3f4] text-xs flex justify-between text-[#5f6368]">
                <span>Typical Allocation:</span>
                <span className="font-semibold text-[#c5221f]">{activeDim.paperDriven.effort}</span>
              </div>
            </div>

            {/* Modern Data-Driven */}
            <div className="p-6 sm:p-8 space-y-4 bg-[#fafdfa]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center space-x-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-[#e6f4ea] text-[#137333]">
                  <Check className="w-3.5 h-3.5" />
                  <span>Data-Driven CSA</span>
                </span>
                <span className="text-xs font-medium text-[#137333]">
                  GAMP® 5 2nd Ed Aligned
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#202124]">
                {activeDim.dataDriven.title}
              </h3>
              
              <p className="text-sm text-[#5f6368] leading-relaxed">
                {activeDim.dataDriven.description}
              </p>

              <div className="pt-4 border-t border-[#f1f3f4] text-xs flex justify-between text-[#5f6368]">
                <span>Demonstrated Outcome:</span>
                <span className="font-semibold text-[#137333]">{activeDim.dataDriven.benefit}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
