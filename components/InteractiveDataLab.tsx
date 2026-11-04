import React, { useState } from 'react';
import { 
  FileText, 
  Database, 
  ArrowRight, 
  Sparkles, 
  Search, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Play, 
  Layers, 
  ShieldCheck, 
  Zap,
  GitCommit,
  Clock
} from 'lucide-react';

export const InteractiveDataLab: React.FC = () => {
  // Mode: 'paper' (frozen document) vs 'data' (living graph)
  const [isDataMode, setIsDataMode] = useState<boolean>(false);
  // Simulation states in data mode
  const [activeSimulation, setActiveSimulation] = useState<'idle' | 'change' | 'audit' | 'pipeline'>('idle');
  const [auditTraced, setAuditTraced] = useState<boolean>(false);
  const [changeApplied, setChangeApplied] = useState<boolean>(false);
  const [testRunCompleted, setTestRunCompleted] = useState<boolean>(false);

  const handleTransform = () => {
    setIsDataMode(!isDataMode);
    setActiveSimulation('idle');
    setAuditTraced(false);
    setChangeApplied(false);
    setTestRunCompleted(false);
  };

  const handleTriggerChange = () => {
    setActiveSimulation('change');
    setChangeApplied(true);
    setTimeout(() => {
      setTestRunCompleted(true);
    }, 800);
  };

  const handleTriggerAudit = () => {
    setActiveSimulation('audit');
    setAuditTraced(true);
  };

  const handleTriggerPipeline = () => {
    setActiveSimulation('pipeline');
    setTestRunCompleted(true);
  };

  const handleReset = () => {
    setActiveSimulation('idle');
    setAuditTraced(false);
    setChangeApplied(false);
    setTestRunCompleted(false);
  };

  return (
    <section id="interactive-lab" className="py-16 md:py-20 bg-white border-b border-[#e8eaed]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-medium uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-3 py-1 rounded-full inline-block mb-3">
            Interactive Experience
          </span>
          <h2 className="text-3xl font-bold text-[#202124] tracking-tight">
            The Paper-to-Data Lab
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5f6368]">
            Experience how a static, 400-page GxP paper binder dissolves into living, connected data entities in modern ALM.
          </p>
        </div>

        {/* Master Control Bar (Google Pill Bar) */}
        <div className="max-w-md mx-auto mb-10 bg-[#f1f3f4] p-1.5 rounded-full flex items-center justify-between shadow-inner">
          <button
            onClick={() => { setIsDataMode(false); handleReset(); }}
            className={`flex-1 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
              !isDataMode 
                ? 'bg-white text-[#d93025] shadow-sm font-bold' 
                : 'text-[#5f6368] hover:text-[#202124]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>1. Static Paper Binder</span>
          </button>
          
          <button
            onClick={() => { setIsDataMode(true); handleReset(); }}
            className={`flex-1 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
              isDataMode 
                ? 'bg-[#1a73e8] text-white shadow-sm font-bold' 
                : 'text-[#5f6368] hover:text-[#202124]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>2. Living Data Entities</span>
          </button>
        </div>

        {/* The Interactive Stage */}
        <div className="bg-[#f8f9fa] rounded-3xl border border-[#dadce0] p-6 sm:p-10 shadow-google relative overflow-hidden transition-all">
          
          {!isDataMode ? (
            /* ================= STATE A: THE PAPER BINDER ================= */
            <div className="animate-fadeIn">
              <div className="max-w-xl mx-auto bg-white rounded-2xl border-2 border-dashed border-[#dadce0] p-6 sm:p-8 relative shadow-sm">
                
                {/* Traditional Paper Stamp */}
                <div className="absolute top-4 right-4 rotate-12 bg-[#fce8e6] border-2 border-[#d93025] text-[#d93025] font-mono text-[10px] font-bold px-3 py-1 rounded tracking-widest uppercase">
                  Locked in Binder • Page 1 of 412
                </div>

                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#fce8e6] text-[#d93025] flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#202124]">
                      DOC-VAL-2024-901.pdf
                    </h3>
                    <p className="text-xs text-[#5f6368]">
                      Monolithic Validation Protocol (Contains URS, Risk & Test Steps)
                    </p>
                  </div>
                </div>

                {/* Trapped Paper Sections */}
                <div className="space-y-3 mb-6">
                  <div className="p-3 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] text-xs">
                    <div className="font-bold text-[#3c4043]">Chapter 4.1: Requirement URS-101</div>
                    <div className="text-[#5f6368] mt-0.5">"System must enforce dual e-signatures for GxP batch release."</div>
                    <span className="text-[10px] text-[#d93025] font-mono mt-1 block">Status: Trapped in static text table</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] text-xs">
                    <div className="font-bold text-[#3c4043]">Chapter 5.3: Qualitative Risk FMEA</div>
                    <div className="text-[#5f6368] mt-0.5">Severity: Critical (Direct Patient Impact). Risk Score: 24.</div>
                    <span className="text-[10px] text-[#d93025] font-mono mt-1 block">Status: Disconnected manual Excel formula</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#f8f9fa] border border-[#e8eaed] text-xs">
                    <div className="font-bold text-[#3c4043]">Chapter 8.4: Manual Screenshot Test Protocol</div>
                    <div className="text-[#5f6368] mt-0.5">38 manual clicks documented with printed screenshots attached.</div>
                    <span className="text-[10px] text-[#d93025] font-mono mt-1 block">Status: Awaiting physical signature from 6 department heads</span>
                  </div>
                </div>

                {/* Pain Points Bar */}
                <div className="p-3.5 rounded-xl bg-[#fce8e6]/60 border border-[#fce8e6] text-xs text-[#c5221f] flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>Cost to update 1 requirement: <strong>6 weeks & 14 approvals</strong></span>
                  </div>
                  <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-[#fce8e6]">Slow Velocity</span>
                </div>

                {/* Transform CTA Button */}
                <div className="mt-6 text-center">
                  <button
                    onClick={handleTransform}
                    className="bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full shadow-md transition-all flex items-center justify-center space-x-2 mx-auto group"
                  >
                    <Sparkles className="w-4 h-4 text-[#fbbc05] group-hover:rotate-12 transition-transform" />
                    <span>Dissolve Binder into Live Data Graph</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          ) : (
            /* ================= STATE B: THE LIVING DATA GRAPH ================= */
            <div className="animate-fadeIn">
              
              {/* Gamification Interactive Controls Toolbar */}
              <div className="flex flex-wrap items-center justify-between pb-6 border-b border-[#dadce0] gap-4 mb-8">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1e8e3e] animate-pulse" />
                    <h3 className="text-base font-bold text-[#202124]">
                      Living ALM Data Graph (Connected Entities)
                    </h3>
                  </div>
                  <p className="text-xs text-[#5f6368]">
                    Click one of the interactive simulation triggers below to play with real-time data propagation:
                  </p>
                </div>

                {/* Simulation Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleTriggerChange}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center space-x-1.5 border ${
                      activeSimulation === 'change' 
                        ? 'bg-[#e8f0fe] text-[#1a73e8] border-[#1a73e8] shadow-sm font-bold' 
                        : 'bg-white text-[#5f6368] border-[#dadce0] hover:bg-[#f8f9fa]'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 text-[#1a73e8]" />
                    <span>1. Push Requirement Change</span>
                  </button>

                  <button
                    onClick={handleTriggerAudit}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center space-x-1.5 border ${
                      activeSimulation === 'audit' 
                        ? 'bg-[#e6f4ea] text-[#1e8e3e] border-[#1e8e3e] shadow-sm font-bold' 
                        : 'bg-white text-[#5f6368] border-[#dadce0] hover:bg-[#f8f9fa]'
                    }`}
                  >
                    <Search className="w-3.5 h-3.5 text-[#1e8e3e]" />
                    <span>2. Simulate FDA Audit Query</span>
                  </button>

                  <button
                    onClick={handleTriggerPipeline}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center space-x-1.5 border ${
                      activeSimulation === 'pipeline' 
                        ? 'bg-[#fef7e0] text-[#b06000] border-[#f9ab00] shadow-sm font-bold' 
                        : 'bg-white text-[#5f6368] border-[#dadce0] hover:bg-[#f8f9fa]'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 text-[#f9ab00]" />
                    <span>3. Trigger CI/CD Test Run</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="p-1.5 rounded-full text-[#80868b] hover:text-[#202124] hover:bg-[#f1f3f4]"
                    title="Reset Simulation"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* The 4 Connected Live Data Nodes */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                
                {/* Node 1: Requirement Entity */}
                <div className={`p-4 rounded-2xl bg-white border-2 transition-all duration-300 relative ${
                  changeApplied 
                    ? 'border-[#1a73e8] shadow-google-hover ring-2 ring-[#e8f0fe]' 
                    : 'border-[#dadce0] shadow-google'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-2 py-0.5 rounded-full">
                      Entity: URS
                    </span>
                    <GitCommit className="w-4 h-4 text-[#1a73e8]" />
                  </div>
                  <h4 className="text-xs font-bold text-[#202124]">
                    {changeApplied ? 'REQ-101 (v2.1 Updated)' : 'REQ-101 (Electronic Signatures)'}
                  </h4>
                  <p className="text-[11px] text-[#5f6368] mt-1">
                    {changeApplied 
                      ? 'Biometric MFA added to dual approval rule.' 
                      : 'Dual approval required for batch releases.'}
                  </p>
                  
                  <div className="mt-3 pt-2 border-t border-[#f1f3f4] text-[10px] text-[#1a73e8] font-mono flex items-center justify-between">
                    <span>Link: &rarr; Risk Node</span>
                    <span className="w-2 h-2 rounded-full bg-[#1a73e8]" />
                  </div>
                </div>

                {/* Node 2: Dynamic Risk Evaluation */}
                <div className={`p-4 rounded-2xl bg-white border-2 transition-all duration-300 ${
                  changeApplied || auditTraced 
                    ? 'border-[#f9ab00] shadow-google-hover ring-2 ring-[#fef7e0]' 
                    : 'border-[#dadce0] shadow-google'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#b06000] bg-[#fef7e0] px-2 py-0.5 rounded-full">
                      Entity: Risk
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#f9ab00]" />
                  </div>
                  <h4 className="text-xs font-bold text-[#202124]">
                    Criticality: High (Patient Impact)
                  </h4>
                  <p className="text-[11px] text-[#5f6368] mt-1">
                    Impact assessment auto-recalculated in ALM.
                  </p>
                  
                  <div className="mt-3 pt-2 border-t border-[#f1f3f4] text-[10px] text-[#b06000] font-mono flex items-center justify-between">
                    <span>Link: &rarr; Automated Suite</span>
                    <span className="w-2 h-2 rounded-full bg-[#f9ab00]" />
                  </div>
                </div>

                {/* Node 3: Automated Test Execution */}
                <div className={`p-4 rounded-2xl bg-white border-2 transition-all duration-300 ${
                  testRunCompleted 
                    ? 'border-[#1e8e3e] shadow-google-hover ring-2 ring-[#e6f4ea]' 
                    : 'border-[#dadce0] shadow-google'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#137333] bg-[#e6f4ea] px-2 py-0.5 rounded-full">
                      Entity: Test Run
                    </span>
                    <Zap className="w-4 h-4 text-[#1e8e3e]" />
                  </div>
                  <h4 className="text-xs font-bold text-[#202124]">
                    {testRunCompleted ? 'SUITE-302: Passed (14ms)' : 'SUITE-302: Continuous Gate'}
                  </h4>
                  <p className="text-[11px] text-[#5f6368] mt-1">
                    Automated API & crypto hash regression check.
                  </p>
                  
                  <div className="mt-3 pt-2 border-t border-[#f1f3f4] text-[10px] text-[#137333] font-mono flex items-center justify-between">
                    <span>Link: &rarr; Audit Record</span>
                    <span className="w-2 h-2 rounded-full bg-[#1e8e3e]" />
                  </div>
                </div>

                {/* Node 4: Part 11 Electronic Audit Trail */}
                <div className={`p-4 rounded-2xl bg-white border-2 transition-all duration-300 ${
                  auditTraced 
                    ? 'border-[#1a73e8] shadow-google-hover ring-2 ring-[#e8f0fe]' 
                    : 'border-[#dadce0] shadow-google'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1a73e8] bg-[#e8f0fe] px-2 py-0.5 rounded-full">
                      Entity: Audit Log
                    </span>
                    <Clock className="w-4 h-4 text-[#1a73e8]" />
                  </div>
                  <h4 className="text-xs font-bold text-[#202124]">
                    Part 11 Compliant Telemetry
                  </h4>
                  <p className="text-[11px] text-[#5f6368] mt-1">
                    SHA-256 hash stamp & electronic sign-off logged.
                  </p>
                  
                  <div className="mt-3 pt-2 border-t border-[#f1f3f4] text-[10px] text-[#1a73e8] font-mono flex items-center justify-between">
                    <span>Audit Ready: 1-Click</span>
                    <span className="w-2 h-2 rounded-full bg-[#1a73e8]" />
                  </div>
                </div>

              </div>

              {/* Dynamic Simulation Result Card */}
              <div className="mt-6 p-4 rounded-2xl bg-white border border-[#dadce0] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#e6f4ea] text-[#1e8e3e] flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-[#202124]">
                      {activeSimulation === 'change' && 'Change Propagated in 1.4 seconds (Zero Paper Recirculation)'}
                      {activeSimulation === 'audit' && 'Inspector Evidence Graph Verified (Complete Part 11 Audit Trail Generated)'}
                      {activeSimulation === 'pipeline' && 'Continuous Regression Passed (Zero Manual Screenshots Taken)'}
                      {activeSimulation === 'idle' && 'Living Data Ecosystem Active: All nodes synchronized in real time'}
                    </h5>
                    <p className="text-[11px] text-[#5f6368]">
                      {activeSimulation === 'change' && 'Requirement, risk rating, automated test script, and approval logs updated synchronously.'}
                      {activeSimulation === 'audit' && 'One-click trace from user requirement to code commit to test log ready for inspection.'}
                      {activeSimulation === 'pipeline' && 'Automated verification ran in CI/CD pipeline. No human screenshot typing required.'}
                      {activeSimulation === 'idle' && 'Click any simulation button above to observe live GxP data governance in action.'}
                    </p>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <span className="text-[11px] font-mono font-bold text-[#137333] bg-[#e6f4ea] px-3 py-1 rounded-full border border-[#e6f4ea]">
                    100% GxP Compliant
                  </span>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
