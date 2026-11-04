import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle2, 
  Calendar, 
  FileText, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Building2,
  Mail,
  UserCheck
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    interest: 'Executive Alignment Briefing (2 Hours)',
    systemsCount: '5-10 systems',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate short network delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const offerings = [
    {
      title: 'Executive Alignment Briefing',
      duration: '2-Hour Session',
      description: 'Align QA, IT, and Business leadership on GAMP® 5 2nd Edition & FDA CSA, dismantling regulatory myths.',
      icon: Users
    },
    {
      title: 'CSV-to-CSA Diagnostic & Business Case',
      duration: '3-Week Engagement',
      description: 'Quantify your validation Cost-of-Quality (CoQ), identify low-risk leverage targets, and establish the ROI charter.',
      icon: FileText
    },
    {
      title: 'Lighthouse Pilot & SOP Modernization',
      duration: '8–12 Weeks',
      description: 'Rewrite corporate validation SOPs and execute an end-to-end digital pilot on a selected GxP system.',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-brand-400 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Advisory & Transformation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Transition to Data-Driven Validation?
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Let's discuss how to de-risk your CSV-to-CSA transformation. Book an introductory briefing or request a customized transformation blueprint.
          </p>
        </div>

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {offerings.map((offering, idx) => {
            const Icon = offering.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-brand-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400 px-2.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-900/50">
                      {offering.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {offering.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {offering.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="border-b border-slate-800 pb-4 mb-4">
                <h3 className="text-xl font-bold text-white">Schedule an Advisory Consultation</h3>
                <p className="text-xs text-slate-400 mt-1">Directly speak with an experienced GAMP® 5 change management practitioner.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@pharma-corp.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                    Organization / Company *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. BioTherapeutics AG"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                    GxP Systems in Scope
                  </label>
                  <select
                    value={formData.systemsCount}
                    onChange={(e) => setFormData({ ...formData, systemsCount: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500 transition-colors"
                  >
                    <option value="1-4 systems">1–4 GxP systems</option>
                    <option value="5-10 systems">5–10 GxP systems</option>
                    <option value="11-25 systems">11–25 GxP systems</option>
                    <option value="25+ systems">25+ Enterprise systems</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                  Primary Area of Interest
                </label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500 transition-colors"
                >
                  <option value="Executive Alignment Briefing (2 Hours)">Executive Alignment Briefing (2 Hours)</option>
                  <option value="CSV-to-CSA Transformation Assessment">CSV-to-CSA Transformation Assessment</option>
                  <option value="Lighthouse Pilot & SOP Modernization">Lighthouse Pilot & SOP Modernization</option>
                  <option value="ALM & Paperless Validation Tool Selection">ALM & Paperless Validation Tool Selection</option>
                  <option value="General Change Management Inquiries">General Change Management Inquiries</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1.5">
                  Current Validation Challenge / Objectives
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your biggest bottlenecks: e.g. QA resistance to unscripted testing, slow release cycles, or paper binder backlogs..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <span>Sending Request...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Request Executive Consultation</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-slate-500 text-center">
                Strict GxP confidentiality guaranteed. We will respond within 24 business hours.
              </p>

            </form>
          ) : (
            /* Submission Success Card */
            <div className="text-center py-8 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4 text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Thank You, {formData.name}
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto mb-6">
                Your consultation request has been received. Our senior GAMP® 5 change management advisor will review your profile for <strong>{formData.company}</strong> and reach out to schedule your session.
              </p>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 max-w-md mx-auto mb-6 font-mono text-left">
                <div>• Topic: {formData.interest}</div>
                <div>• Scope: {formData.systemsCount}</div>
                <div>• Contact: {formData.email}</div>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-brand-400 hover:text-brand-300 transition-colors"
              >
                ← Submit another inquiry
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
