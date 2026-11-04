import React, { useState } from 'react';
import { COMPARISON_DIMENSIONS } from '../data/content';
import { 
  FileX, 
  Database, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  TrendingUp,
  Shield,
  Layers
} from 'lucide-react';

export const ComparisonMatrix: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...COMPARISON_DIMENSIONS.map(d => d.category)];

  const displayedDimensions = selectedCategory === 'All'
    ? COMPARISON_DIMENSIONS
    : COMPARISON_DIMENSIONS.filter(d => d.category === selectedCategory);

  return (
    <section id="comparison" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-brand-400 mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>The Great Validation Divide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Paper-Driven CSV vs. Data-Driven CSA
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Traditional Computerized Systems Validation (CSV) focuses on producing paper binders to appease auditors. Modern Computer Software Assurance (CSA) leverages critical thinking, automated data telemetry, and live ALM graphs.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-500 text-slate-950 font-bold shadow-md shadow-brand-500/20'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Comparison Cards Grid */}
        <div className="space-y-6">
          {displayedDimensions.map((item, index) => (
            <div 
              key={index}
              className="bg-slate-950/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-slate-700 transition-all"
            >
              {/* Category Title Bar */}
              <div className="px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-semibold">
                  Dimension 0{index + 1}
                </span>
                <span className="text-sm font-bold text-brand-300">
                  {item.category}
                </span>
              </div>

              {/* Two Column Layout: Paper vs Data */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
                
                {/* Paper-Driven Column */}
                <div className="p-6 bg-rose-950/10 hover:bg-rose-950/20 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2 text-rose-400">
                      <FileX className="w-5 h-5 flex-shrink-0" />
                      <span className="text-xs font-bold uppercase tracking-wider">Traditional Paper-Driven CSV</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-950 text-rose-300 border border-rose-800/60">
                      {item.paperDriven.risk} Regulatory Drag
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.paperDriven.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {item.paperDriven.description}
                  </p>

                  <div className="pt-3 border-t border-rose-900/30 flex items-center justify-between text-xs text-rose-300/80">
                    <span className="font-medium">Observed Effort:</span>
                    <span className="font-mono bg-rose-950/80 px-2 py-1 rounded border border-rose-900/50">
                      {item.paperDriven.effort}
                    </span>
                  </div>
                </div>

                {/* Data-Driven Column */}
                <div className="p-6 bg-emerald-950/15 hover:bg-emerald-950/25 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2 text-emerald-400">
                      <Database className="w-5 h-5 flex-shrink-0" />
                      <span className="text-xs font-bold uppercase tracking-wider">Modern Data-Driven CSA</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800/60 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>GxP Optimized</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.dataDriven.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {item.dataDriven.description}
                  </p>

                  <div className="pt-3 border-t border-emerald-900/30 flex items-center justify-between text-xs text-emerald-300/90">
                    <span className="font-medium">Measured Value:</span>
                    <span className="font-mono bg-emerald-950/80 px-2 py-1 rounded border border-emerald-900/50 font-bold text-emerald-300">
                      {item.dataDriven.benefit}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-brand-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-brand-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">The Change Manager's Verdict</h4>
              <p className="text-sm text-slate-400">Auditors do not cite companies for lack of screenshots; they cite companies for lack of data integrity and unmanaged risk.</p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <a 
              href="#pillars" 
              className="inline-flex items-center space-x-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>See the 4-Pillar Transformation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
