import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface RoiCalculatorProps {
  onContactClick: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onContactClick }) => {
  // State for sliders
  const [systemsCount, setSystemsCount] = useState<number>(8);
  const [releasesPerYear, setReleasesPerYear] = useState<number>(4);
  const [teamSize, setTeamSize] = useState<number>(6);
  const [hourlyRate, setHourlyRate] = useState<number>(125);

  // Calculations
  // Traditional paper CSV assumes ~180 hours per release cycle per system on doc generation & execution
  const traditionalHoursPerCycle = 180;
  const totalCyclesPerYear = systemsCount * releasesPerYear;
  const annualTraditionalHours = totalCyclesPerYear * traditionalHoursPerCycle;
  
  // Data-driven CSA achieves ~65% reduction in administrative & screenshot hours
  const hoursReductionRate = 0.65;
  const annualHoursSaved = Math.round(annualTraditionalHours * hoursReductionRate);
  const annualCostSaved = Math.round(annualHoursSaved * hourlyRate);

  // Cycle duration acceleration (from ~10 weeks to ~3 weeks)
  const traditionalWeeks = 10;
  const modernWeeks = 3;

  return (
    <section id="roi" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-brand-400 mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>The Business Case</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Calculate Your Organization's Validation ROI
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Quantify the cost of paper-driven compliance waste. Adjust the parameters below to project hours saved, release acceleration, and financial ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4 pb-3 border-b border-slate-800 flex items-center justify-between">
              <span>Your Organization Profile</span>
              <span className="text-xs text-slate-400 font-mono">Live Simulation</span>
            </h3>

            {/* Slider 1: Number of GxP Systems */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-200">
                  Number of Qualified GxP Systems
                </label>
                <span className="text-base font-extrabold font-mono text-brand-400 bg-slate-950 px-3 py-0.5 rounded border border-slate-800">
                  {systemsCount} systems
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={systemsCount}
                onChange={(e) => setSystemsCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>1 system</span>
                <span>15 systems</span>
                <span>30+ systems</span>
              </div>
            </div>

            {/* Slider 2: Releases / Validation Cycles per Year */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-200">
                  Average Releases / Changes per System per Year
                </label>
                <span className="text-base font-extrabold font-mono text-emerald-400 bg-slate-950 px-3 py-0.5 rounded border border-slate-800">
                  {releasesPerYear} cycles/yr
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                step="1"
                value={releasesPerYear}
                onChange={(e) => setReleasesPerYear(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>1 (Annual waterfall)</span>
                <span>6 (Bi-monthly)</span>
                <span>12 (Monthly agile)</span>
              </div>
            </div>

            {/* Slider 3: Validation & Testing Team Size */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-200">
                  Validation, QA & Testing Team Members
                </label>
                <span className="text-base font-extrabold font-mono text-teal-400 bg-slate-950 px-3 py-0.5 rounded border border-slate-800">
                  {teamSize} specialists
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                step="1"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>2 persons</span>
                <span>12 persons</span>
                <span>25+ persons</span>
              </div>
            </div>

            {/* Slider 4: Hourly Rate */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-200">
                  Average Blended Hourly Cost (Internal + External)
                </label>
                <span className="text-base font-extrabold font-mono text-amber-400 bg-slate-950 px-3 py-0.5 rounded border border-slate-800">
                  ${hourlyRate}/hr
                </span>
              </div>
              <input
                type="range"
                min="75"
                max="250"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>$75/hr</span>
                <span>$150/hr</span>
                <span>$250/hr</span>
              </div>
            </div>

            {/* Explanatory Note */}
            <div className="pt-4 border-t border-slate-800 flex items-start space-x-2 text-xs text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>
                Based on empirical industry benchmarks: eliminates redundant screenshots, automates traceability reconciliation, and leverages vendor test artifacts under GAMP® 5 2nd Edition.
              </span>
            </div>

          </div>

          {/* Results Summary Column (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                Projected Annual Impact
              </span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Annual Cost Savings */}
            <div>
              <span className="text-xs uppercase font-mono text-slate-400 font-medium">Estimated Annual Cost Savings</span>
              <div className="text-4xl sm:text-5xl font-black text-emerald-400 font-mono tracking-tight mt-1">
                ${annualCostSaved.toLocaleString()}
              </div>
              <p className="text-xs text-slate-400 mt-1">Direct reduction in administrative documentation & contractor hours.</p>
            </div>

            {/* Hours Saved Card */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-slate-400">Annual Hours Reclaimed</span>
                  <div className="text-2xl font-bold font-mono text-white mt-0.5">
                    {annualHoursSaved.toLocaleString()} hrs / yr
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center text-brand-400">
                  <Clock className="w-5 h-5" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Reallocated to exploratory testing, patient safety analysis, and critical risk coverage.
              </p>
            </div>

            {/* Velocity Acceleration */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-slate-400">Release Cycle Compression</span>
                  <div className="text-2xl font-bold font-mono text-teal-300 mt-0.5">
                    {traditionalWeeks} wks → {modernWeeks} wks
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                70% faster time-to-production for critical software enhancements and security patches.
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <button
                onClick={onContactClick}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-sm shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Build Formal Executive Business Case</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
