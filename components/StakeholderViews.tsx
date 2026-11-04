import React, { useState } from 'react';
import { STAKEHOLDERS } from '../data/content';
import { 
  ShieldAlert, 
  Cpu, 
  Briefcase, 
  CheckCircle2, 
  AlertOctagon, 
  Frown, 
  Sparkles, 
  Target,
  Quote
} from 'lucide-react';
import { StakeholderPersona } from '../types';

export const StakeholderViews: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('qa');

  const activeStakeholder = STAKEHOLDERS.find(s => s.id === activeId) || STAKEHOLDERS[0];

  const getIcon = (id: string) => {
    switch(id) {
      case 'qa': return ShieldAlert;
      case 'it': return Cpu;
      case 'owner': return Briefcase;
      default: return CheckCircle2;
    }
  };

  return (
    <section id="stakeholders" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-emerald-400 mb-3">
            <Target className="w-3.5 h-3.5" />
            <span>People & Change Dynamics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Winning Over the 4 Key Stakeholders
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Validation transformations rarely fail on technology—they fail on fear and inertia. An experienced change manager addresses each role's distinct perspective and fears.
          </p>
        </div>

        {/* Stakeholder Switcher Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {STAKEHOLDERS.map((s) => {
            const Icon = getIcon(s.id);
            const isSelected = activeId === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 border-brand-500 shadow-lg shadow-brand-500/10 ring-1 ring-brand-500'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-brand-500/20 text-brand-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                    isSelected ? 'bg-brand-950 text-brand-300 border border-brand-800/60' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {s.badge}
                  </span>
                </div>
                <div>
                  <h4 className={`text-sm font-bold leading-snug ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {s.role}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stakeholder Deep Dive Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          
          {/* Stakeholder Quote */}
          <div className="mb-8 p-6 rounded-xl bg-slate-950/70 border-l-4 border-brand-400 flex items-start space-x-4">
            <Quote className="w-8 h-8 text-brand-400 flex-shrink-0 mt-1 opacity-70" />
            <div>
              <p className="text-base sm:text-lg italic text-slate-200 font-medium">
                {activeStakeholder.quote}
              </p>
              <span className="block mt-2 text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                — {activeStakeholder.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left: The Roadblocks (Fears & Frustrations) */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-rose-950/20 border border-rose-900/30">
                <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm mb-2">
                  <AlertOctagon className="w-4 h-4" />
                  <span>The Root Fear (Why they resist)</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeStakeholder.coreFear}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-amber-950/20 border border-amber-900/30">
                <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm mb-2">
                  <Frown className="w-4 h-4" />
                  <span>Current Frustration with Paper CSV</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeStakeholder.keyFrustration}
                </p>
              </div>
            </div>

            {/* Right: The Solutions (Strategy & Value) */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-brand-950/30 border border-brand-800/40">
                <div className="flex items-center space-x-2 text-brand-400 font-bold text-sm mb-2">
                  <Target className="w-4 h-4" />
                  <span>Change Manager Breakthrough Strategy</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeStakeholder.breakthroughStrategy}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-emerald-950/25 border border-emerald-900/40">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>The Win-Win (What Data-Driven CSA Delivers)</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeStakeholder.changeBenefit}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
