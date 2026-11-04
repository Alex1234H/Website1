import React from 'react';
import { TRANSFORMATION_PILLARS } from '../data/content';
import { 
  Brain, 
  FileCheck, 
  Zap, 
  Server, 
  ArrowRight, 
  Check, 
  BookMarked,
  ShieldCheck
} from 'lucide-react';

export const TransformationPillars: React.FC = () => {
  const getIcon = (name: string) => {
    switch(name) {
      case 'Brain': return Brain;
      case 'FileCheck': return FileCheck;
      case 'Zap': return Zap;
      default: return Server;
    }
  };

  return (
    <section id="pillars" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-teal-400 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The Transformation Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The 4 Pillars of Data-Driven Validation
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            A software validation modernizer must balance regulatory compliance, technical automation, agile delivery, and organizational culture.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRANSFORMATION_PILLARS.map((pillar) => {
            const Icon = getIcon(pillar.iconName);
            return (
              <div 
                key={pillar.id}
                className="bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all group shadow-xl"
              >
                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-400 group-hover:scale-110 group-hover:bg-brand-500/10 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-extrabold font-mono text-slate-800 group-hover:text-slate-700 transition-colors">
                      {pillar.number}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-brand-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 font-medium mb-6">
                    {pillar.subtitle}
                  </p>

                  {/* Shift Box */}
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 mb-6 space-y-3">
                    <div className="text-xs text-rose-300/90 flex items-start space-x-2">
                      <span className="font-bold uppercase tracking-wider text-rose-400 flex-shrink-0">Shift From:</span>
                      <span>{pillar.shiftFrom}</span>
                    </div>
                    <div className="text-xs text-emerald-300/90 flex items-start space-x-2 pt-2 border-t border-slate-800">
                      <span className="font-bold uppercase tracking-wider text-emerald-400 flex-shrink-0">Shift To:</span>
                      <span>{pillar.shiftTo}</span>
                    </div>
                  </div>

                  {/* Key Practices */}
                  <div className="mb-6">
                    <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold mb-3">
                      High-Impact Practices:
                    </h4>
                    <ul className="space-y-2">
                      {pillar.keyPractices.map((practice, idx) => (
                        <li key={idx} className="text-sm text-slate-300 flex items-start space-x-2.5">
                          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* GAMP Reference Footer */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center space-x-2 text-xs text-slate-400 font-mono">
                  <BookMarked className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                  <span className="truncate">{pillar.gampReference}</span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
