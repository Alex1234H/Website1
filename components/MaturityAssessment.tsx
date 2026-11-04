import React, { useState } from 'react';
import { ASSESSMENT_QUESTIONS } from '../data/content';
import { 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw, 
  Award, 
  AlertCircle, 
  TrendingUp, 
  Share2,
  Check
} from 'lucide-react';
import { AssessmentResult } from '../types';

interface MaturityAssessmentProps {
  onContactClick: () => void;
}

export const MaturityAssessment: React.FC<MaturityAssessmentProps> = ({ onContactClick }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const currentQ = ASSESSMENT_QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (points: number) => {
    const updatedAnswers = { ...answers, [currentQ.id]: points };
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsCompleted(false);
  };

  // Calculate score
  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const maxScore = ASSESSMENT_QUESTIONS.length * 3;

  const getResult = (): AssessmentResult => {
    if (totalScore <= 8) {
      return {
        score: totalScore,
        maxScore,
        tier: 'Paper Bound',
        summary: 'Your organization is heavily constrained by traditional paper binders, manual screenshots, and disconnected spreadsheets. Validation is seen as an administrative tax rather than a quality driver.',
        risks: [
          'High risk of missing signatures, orphan documentation, and audit trail gaps during inspections',
          'Severe release bottlenecks: 3–6 months required for standard software updates',
          'Burnout among validation engineers spending 80% of time formatting Word documents'
        ],
        nextSteps: [
          'Conduct a CSV Cost-of-Quality time-motion study to demonstrate waste to leadership',
          'Launch a Phase 1 CSA Awareness briefing for QA leadership with GAMP® 5 2nd Edition citations',
          'Select a low-risk Category 3/4 pilot system to test paperless unscripted testing'
        ]
      };
    } else if (totalScore <= 12) {
      return {
        score: totalScore,
        maxScore,
        tier: 'Hybrid Digital',
        summary: 'You have transitioned files into electronic repositories or PDF tools, but the underlying mindset remains paper-centric. You are generating digital paper rather than leveraging living data.',
        risks: [
          'Teams still mandate screenshot evidence for routine button clicks out of habit',
          'Disconnected ALM and validation tools create redundant duplicate entry for developers and QA',
          'Vendor test artifacts are underutilized, leading to redundant re-testing of commercial software'
        ],
        nextSteps: [
          'Revise corporate Validation SOPs to explicitly permit unscripted testing and automated test logs',
          'Implement dynamic traceability in your ALM (e.g. Jira/Xray or Azure DevOps) to retire Excel matrices',
          'Upskill validation testers in risk-based test design and automated regression pipelines'
        ]
      };
    } else {
      return {
        score: totalScore,
        maxScore,
        tier: 'Data-Driven Leader',
        summary: 'Exemplary execution. You have embraced continuous compliance, living data graphs, and risk-based critical thinking aligned with GAMP® 5 2nd Edition and FDA CSA.',
        risks: [
          'Complacency during cloud vendor updates—ensure continuous vendor audit reviews',
          'Maintaining change discipline as new teams or acquired entities join the organization'
        ],
        nextSteps: [
          'Institutionalize continuous compliance metrics as real-time executive telemetry',
          'Mentor other departments and share validation automation libraries across systems',
          'Benchmark continuous release pipelines against emerging AI/ML GxP validation guidelines'
        ]
      };
    }
  };

  const result = getResult();

  const handleCopySummary = () => {
    const text = `VALI:DATA Maturity Assessment Result:\nTier: ${result.tier} (${totalScore}/${maxScore} pts)\n${result.summary}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="assessment" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-400 mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Interactive Diagnostic</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Where is Your Organization on the Maturity Curve?
          </h2>
          <p className="mt-4 text-slate-300 text-base">
            Take this 2-minute diagnostic to benchmark your validation practices against GAMP® 5 Second Edition and FDA CSA standards.
          </p>
        </div>

        {/* Assessment Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          
          {!isCompleted ? (
            <div>
              {/* Progress Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <span className="text-xs font-mono uppercase tracking-wider text-brand-400 font-bold">
                  Question {currentQuestionIndex + 1} of {ASSESSMENT_QUESTIONS.length}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Category: <strong className="text-slate-200">{currentQ.category}</strong>
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full mb-8 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-500 to-emerald-400 h-full transition-all duration-300 rounded-full"
                  style={{ width: `${((currentQuestionIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }}
                />
              </div>

              {/* Question */}
              <div className="mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                  {currentQ.question}
                </h3>
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <HelpCircle className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  <span>{currentQ.hint}</span>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-4">
                {currentQ.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option.points)}
                    className="w-full p-5 rounded-xl text-left bg-slate-900 border border-slate-800 hover:border-brand-500 hover:bg-slate-850 hover:shadow-lg transition-all group flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="text-base font-bold text-slate-200 group-hover:text-white mb-1">
                        {option.label}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed">
                        {option.explanation}
                      </p>
                    </div>
                    <div className="w-6 h-6 rounded-full border border-slate-700 group-hover:border-brand-400 flex items-center justify-center flex-shrink-0 mt-1">
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-400 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Back / Step navigation */}
              {currentQuestionIndex > 0 && (
                <div className="mt-6 pt-4 border-t border-slate-800 flex justify-start">
                  <button
                    onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
                    className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                  >
                    ← Previous Question
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Results View */
            <div className="animate-fadeIn">
              
              {/* Score Header */}
              <div className="text-center pb-8 border-b border-slate-800">
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                  Diagnostic Complete
                </span>
                <h3 className="text-3xl font-extrabold text-white mt-2 mb-3">
                  Maturity Level: <span className={
                    result.tier === 'Paper Bound' ? 'text-rose-400' :
                    result.tier === 'Hybrid Digital' ? 'text-amber-400' : 'text-emerald-400'
                  }>{result.tier}</span>
                </h3>
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 font-mono text-sm">
                  <span>Score: <strong className="text-white">{result.score}</strong> of {result.maxScore} points</span>
                </div>
              </div>

              {/* Summary Description */}
              <div className="py-6">
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                  {result.summary}
                </p>
              </div>

              {/* Risks & Next Steps Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                
                {/* Vulnerabilities */}
                <div className="p-5 rounded-xl bg-rose-950/20 border border-rose-900/30">
                  <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm mb-3">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>Identified Inefficiencies & Risks</span>
                  </div>
                  <ul className="space-y-2.5">
                    {result.risks.map((risk, i) => (
                      <li key={i} className="text-xs sm:text-sm text-slate-300 flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Next Actions */}
                <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-900/30">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-3">
                    <TrendingUp className="w-4 h-4 flex-shrink-0" />
                    <span>Priority 30-Day Change Actions</span>
                  </div>
                  <ul className="space-y-2.5">
                    {result.nextSteps.map((step, i) => (
                      <li key={i} className="text-xs sm:text-sm text-slate-300 flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Actions Footer */}
              <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake Quiz</span>
                  </button>
                  <button
                    onClick={handleCopySummary}
                    className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied to Clipboard!' : 'Share Result'}</span>
                  </button>
                </div>

                <button
                  onClick={onContactClick}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  <span>Request Full Transformation Review</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
