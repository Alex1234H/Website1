import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  FileX, 
  Database, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Play
} from 'lucide-react';
import { SectionId } from '../types';

interface HeroProps {
  onNavigate: (section: SectionId) => void;
  onOpenAssessment: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenAssessment }) => {
  const [activeTab, setActiveTab] = useState<'paper' | 'data'>('data');

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Decorative background grid and glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-medium text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>GAMP® 5 Second Edition (2022)</span>
          </div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-950/80 border border-brand-700/50 text-xs font-medium text-brand-300">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>FDA CSA (Computer Software Assurance) Framework</span>
          </div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-medium text-slate-300">
            <span>21 CFR Part 11 & EU Annex 11 Compliant</span>
          </div>
        </div>

        {/* Hero Title & Value Proposition */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
            From <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-amber-200">Document Burden</span> to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-brand-400">Data Value</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto mb-10">
            Modernize your computerized systems validation. Break free from manual screenshot binders and defensive compliance. Transition your organization to <strong className="text-white font-semibold">continuous, data-driven validation</strong> built on critical thinking, automated telemetry, and living traceability.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={onOpenAssessment}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-base shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2.5"
            >
              <span>Assess Your Validation Maturity</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('roi')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-white font-semibold text-base transition-all flex items-center justify-center space-x-2"
            >
              <TrendingUp className="w-5 h-5 text-brand-400" />
              <span>Calculate ROI & Cost Savings</span>
            </button>
            <button
              onClick={() => onNavigate('roadmap')}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl text-slate-400 hover:text-white font-medium text-sm transition-colors flex items-center justify-center space-x-1.5"
            >
              <span>Explore 4-Phase Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Paradigm Shift Teaser Card */}
        <div className="max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-brand-400 font-semibold">The Core Transformation</span>
              <h3 className="text-xl font-bold text-white mt-1">What changes when you shift to Data-Driven Validation?</h3>
            </div>
            
            {/* Toggle Buttons */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('paper')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeTab === 'paper' 
                    ? 'bg-rose-950/80 text-rose-300 border border-rose-800/80 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileX className="w-3.5 h-3.5" />
                <span>Paper-Driven CSV</span>
              </button>
              <button
                onClick={() => setActiveTab('data')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeTab === 'data' 
                    ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/80 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>Data-Driven CSA</span>
              </button>
            </div>
          </div>

          {/* Dynamic Comparison Panel */}
          {activeTab === 'paper' ? (
            <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              <div className="bg-slate-950/60 border border-rose-950/40 rounded-xl p-4">
                <div className="flex items-center space-x-2 text-rose-400 mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Effort Distribution</span>
                </div>
                <div className="text-2xl font-black text-rose-300">80% Paperwork</div>
                <p className="text-xs text-slate-400 mt-1">Only 20% of effort tests actual system safety; the rest formats screenshots & Word templates.</p>
              </div>

              <div className="bg-slate-950/60 border border-rose-950/40 rounded-xl p-4">
                <div className="flex items-center space-x-2 text-rose-400 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Release Velocity</span>
                </div>
                <div className="text-2xl font-black text-rose-300">3–6 Months</div>
                <p className="text-xs text-slate-400 mt-1">Waterfall V-Model freezes hold back critical security updates and vendor SaaS patches.</p>
              </div>

              <div className="bg-slate-950/60 border border-rose-950/40 rounded-xl p-4">
                <div className="flex items-center space-x-2 text-rose-400 mb-2">
                  <FileX className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Audit Readiness</span>
                </div>
                <div className="text-2xl font-black text-rose-300">High Fragility</div>
                <p className="text-xs text-slate-400 mt-1">Missing manual signatures, unreadable cropped screenshots, and disconnected Excel spreadsheets.</p>
              </div>
            </div>
          ) : (
            <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              <div className="bg-slate-950/60 border border-emerald-950/40 rounded-xl p-4">
                <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Effort Distribution</span>
                </div>
                <div className="text-2xl font-black text-emerald-300">80% Risk Testing</div>
                <p className="text-xs text-slate-400 mt-1">Engineers focus on high-risk patient safety & unscripted failure modes. Telemetry is captured automatically.</p>
              </div>

              <div className="bg-slate-950/60 border border-emerald-950/40 rounded-xl p-4">
                <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Release Velocity</span>
                </div>
                <div className="text-2xl font-black text-emerald-300">Continuous Sprints</div>
                <p className="text-xs text-slate-400 mt-1">Automated regression suites & living ALM trace matrices enable deployment in days without GxP compromise.</p>
              </div>

              <div className="bg-slate-950/60 border border-emerald-950/40 rounded-xl p-4">
                <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Audit Readiness</span>
                </div>
                <div className="text-2xl font-black text-emerald-300">100% Living Data</div>
                <p className="text-xs text-slate-400 mt-1">Real-time Part 11 electronic audit trails, cryptographic signatures, and 1-click dynamic traceability.</p>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
            <span>Endorsed by ISPE GAMP® 5 2nd Edition & FDA CDRH/CDER CSA Guidelines</span>
            <button 
              onClick={() => onNavigate('comparison')}
              className="text-brand-400 hover:text-brand-300 font-semibold flex items-center space-x-1"
            >
              <span>View full 5-dimension comparison matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Strategic Impact Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto text-center">
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-3xl md:text-4xl font-extrabold text-emerald-400 font-mono">60–75%</div>
            <div className="text-xs md:text-sm text-slate-300 mt-1 font-medium">Reduction in Manual Documentation</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-3xl md:text-4xl font-extrabold text-brand-400 font-mono">4x Faster</div>
            <div className="text-xs md:text-sm text-slate-300 mt-1 font-medium">GxP System Release Velocity</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-3xl md:text-4xl font-extrabold text-teal-400 font-mono">100%</div>
            <div className="text-xs md:text-sm text-slate-300 mt-1 font-medium">Live Digital Traceability (No Excel)</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-3xl md:text-4xl font-extrabold text-amber-400 font-mono">Zero</div>
            <div className="text-xs md:text-sm text-slate-300 mt-1 font-medium">Manual Screenshot Binders</div>
          </div>
        </div>

      </div>
    </section>
  );
};
