import React from 'react';
import { TRANSFORMATION_PILLARS } from '../data/content';
import { Check, Brain, FileText, Zap, Server } from 'lucide-react';

export const TransformationPillars: React.FC = () => {
  const getIcon = (name: string) => {
    switch(name) {
      case 'Brain': return Brain;
      case 'FileCheck': return FileText;
      case 'Zap': return Zap;
      default: return Server;
    }
  };

  const getPillarColor = (idx: number) => {
    switch(idx) {
      case 0: return { bg: 'bg-[#e8f0fe]', text: 'text-[#1a73e8]', border: 'border-[#1a73e8]' };
      case 1: return { bg: 'bg-[#e6f4ea]', text: 'text-[#1e8e3e]', border: 'border-[#1e8e3e]' };
      case 2: return { bg: 'bg-[#fef7e0]', text: 'text-[#b06000]', border: 'border-[#f9ab00]' };
      default: return { bg: 'bg-[#fce8e6]', text: 'text-[#d93025]', border: 'border-[#d93025]' };
    }
  };

  return (
    <section id="pillars" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full inline-block mb-3">
            Core Framework
          </span>
          <h2 className="text-3xl font-bold text-[#202124] tracking-tight">
            The 4 Pillars of Data-Driven Validation
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            A balanced transformation framework addressing culture, regulatory policies, agile delivery, and digital toolchains.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRANSFORMATION_PILLARS.map((p, idx) => {
            const Icon = getIcon(p.iconName);
            const color = getPillarColor(idx);

            return (
              <div 
                key={p.id}
                className="bg-white rounded-2xl border border-[#dadce0] p-6 hover:shadow-google-hover transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl ${color.bg} ${color.text} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#9aa0a6]">
                      Pillar 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#202124] mb-1">
                    {p.title}
                  </h3>
                  <p className="text-xs text-[#5f6368] font-medium mb-4">
                    {p.subtitle}
                  </p>

                  <div className="p-3.5 rounded-xl bg-[#f8f9fa] border border-[#f1f3f4] text-xs text-[#3c4043] mb-4 space-y-1.5">
                    <div><strong className="text-[#c5221f]">From:</strong> {p.shiftFrom}</div>
                    <div><strong className="text-[#137333]">To:</strong> {p.shiftTo}</div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {p.keyPractices.map((practice, i) => (
                      <li key={i} className="text-xs text-[#3c4043] flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#1e8e3e] flex-shrink-0 mt-0.5" />
                        <span>{practice}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#f1f3f4] text-[11px] text-[#5f6368] font-mono">
                  {p.gampReference}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
