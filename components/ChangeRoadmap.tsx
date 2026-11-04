import React, { useState } from 'react';
import { ROADMAP_PHASES } from '../data/content';
import { 
  Calendar, 
  Flag, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  ChevronRight,
  GitBranch,
  ShieldAlert
} from 'lucide-react';

export const ChangeRoadmap: React.FC = () => {
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);

  const currentPhase = ROADMAP_PHASES[activePhaseIndex];

  return (
    <section id="roadmap" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-brand-400 mb-3">
            <GitBranch className="w-3.5 h-3.5" />
            <span>ADKAR-Aligned Execution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The 4-Phase Validation Change Roadmap
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Transitioning an established GxP enterprise requires disciplined sequencing. Follow this proven roadmap to ensure audit defense, QA buy-in, and rapid ROI.
          </p>
        </div>

        {/* Phase Stepper Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {ROADMAP_PHASES.map((p, idx) => {
            const isSelected = activePhaseIndex === idx;
            return (
              <button
                key={p.phase}
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 border-emerald-500 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-bold uppercase tracking-wider ${
                    isSelected ? 'text-emerald-400' : 'text-slate-500'
                  }`}>
                    Phase 0{p.phase}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {p.duration}
                  </span>
                </div>
                <h4 className={`text-sm font-bold line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {p.title}
                </h4>
                <div className="mt-2 text-[11px] font-medium text-slate-400">
                  Stage: <span className={isSelected ? 'text-brand-300' : 'text-slate-500'}>{p.adkarStage}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Details Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          
          {/* Phase Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4 mb-8">
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono text-brand-400 font-semibold uppercase tracking-wider mb-1">
                <span>Phase 0{currentPhase.phase}</span>
                <span>•</span>
                <span>ADKAR: {currentPhase.adkarStage}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {currentPhase.title}
              </h3>
            </div>
            <div className="flex items-center space-x-2 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 text-sm font-mono text-slate-300 flex-shrink-0">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Target Duration: <strong>{currentPhase.duration}</strong></span>
            </div>
          </div>

          {/* Phase Objective */}
          <div className="mb-8 p-5 rounded-xl bg-slate-950/80 border border-slate-800">
            <h4 className="text-xs uppercase font-mono font-bold text-slate-400 mb-2">Core Objective</h4>
            <p className="text-base text-slate-200 leading-relaxed font-medium">
              {currentPhase.objective}
            </p>
          </div>

          {/* Deliverables vs Pitfalls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            
            {/* Deliverables */}
            <div className="p-6 rounded-xl bg-emerald-950/20 border border-emerald-900/30">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-4">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span>Mandatory Deliverables</span>
              </div>
              <ul className="space-y-3">
                {currentPhase.keyDeliverables.map((item, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start space-x-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pitfalls to Avoid */}
            <div className="p-6 rounded-xl bg-rose-950/20 border border-rose-900/30">
              <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm mb-4">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>Critical Change Pitfalls</span>
              </div>
              <ul className="space-y-3">
                {currentPhase.pitfallsToAvoid.map((item, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start space-x-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Milestone Target */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-emerald-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <Flag className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-xs uppercase font-mono text-emerald-400 font-bold">Phase Exit Milestone</span>
                <p className="text-sm font-bold text-white mt-0.5">{currentPhase.milestone}</p>
              </div>
            </div>
            
            {activePhaseIndex < ROADMAP_PHASES.length - 1 ? (
              <button
                onClick={() => setActivePhaseIndex(activePhaseIndex + 1)}
                className="text-xs font-bold text-brand-300 hover:text-white flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-lg transition-colors"
              >
                <span>Next: Phase 0{activePhaseIndex + 2}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-800">
                Continuous GxP Excellence
              </span>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
