import React, { useState } from 'react';
import { ROADMAP_PHASES } from '../data/content';
import { Check, AlertTriangle, ArrowRight, Calendar } from 'lucide-react';

export const ChangeRoadmap: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const phase = ROADMAP_PHASES[activeStep];

  return (
    <section id="roadmap" className="py-16 md:py-20 bg-[#f8f9fa] border-t border-b border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full inline-block mb-3">
            Change Execution
          </span>
          <h2 className="text-3xl font-bold text-[#202124] tracking-tight">
            The 4-Phase ADKAR Roadmap
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            A phased transition model designed to minimize regulatory risk and build cross-functional QA buy-in.
          </p>
        </div>

        {/* Stepper Tabs (Google Stepper) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-8">
          {ROADMAP_PHASES.map((p, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={p.phase}
                onClick={() => setActiveStep(idx)}
                className={`p-3.5 rounded-xl text-left border transition-all ${
                  isSelected 
                    ? 'bg-white border-[#1a73e8] shadow-google' 
                    : 'bg-[#f1f3f4] border-transparent hover:bg-white text-[#5f6368]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className={`font-mono font-bold ${isSelected ? 'text-[#1a73e8]' : 'text-[#80868b]'}`}>
                    Step 0{p.phase}
                  </span>
                  <span className="text-[#80868b]">{p.duration}</span>
                </div>
                <div className={`text-xs font-bold truncate ${isSelected ? 'text-[#202124]' : 'text-[#5f6368]'}`}>
                  {p.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Card */}
        <div className="bg-white rounded-2xl border border-[#dadce0] shadow-google p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#f1f3f4] gap-2 mb-6">
            <div>
              <div className="text-xs text-[#1a73e8] font-mono font-medium">
                Phase 0{phase.phase} • ADKAR Stage: {phase.adkarStage}
              </div>
              <h3 className="text-xl font-bold text-[#202124] mt-0.5">
                {phase.title}
              </h3>
            </div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#f1f3f4] text-xs font-medium text-[#5f6368]">
              <Calendar className="w-3.5 h-3.5" />
              <span>Target: {phase.duration}</span>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase text-[#80868b] mb-1">Objective</h4>
            <p className="text-sm text-[#3c4043] leading-relaxed">
              {phase.objective}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Key Deliverables */}
            <div className="p-4 rounded-xl bg-[#e6f4ea]/40 border border-[#e6f4ea]">
              <div className="text-xs font-bold text-[#137333] uppercase mb-2">Key Deliverables</div>
              <ul className="space-y-1.5">
                {phase.keyDeliverables.map((item, i) => (
                  <li key={i} className="text-xs text-[#3c4043] flex items-start space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#1e8e3e] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pitfalls to Avoid */}
            <div className="p-4 rounded-xl bg-[#fce8e6]/40 border border-[#fce8e6]">
              <div className="text-xs font-bold text-[#c5221f] uppercase mb-2">Pitfalls to Avoid</div>
              <ul className="space-y-1.5">
                {phase.pitfallsToAvoid.map((item, i) => (
                  <li key={i} className="text-xs text-[#3c4043] flex items-start space-x-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#d93025] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Phase Exit Milestone */}
          <div className="pt-4 border-t border-[#f1f3f4] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs gap-3">
            <div>
              <span className="font-semibold text-[#202124]">Exit Milestone: </span>
              <span className="text-[#5f6368]">{phase.milestone}</span>
            </div>
            {activeStep < ROADMAP_PHASES.length - 1 && (
              <button
                onClick={() => setActiveStep(activeStep + 1)}
                className="text-[#1a73e8] hover:underline font-medium inline-flex items-center space-x-1"
              >
                <span>Next Phase</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
