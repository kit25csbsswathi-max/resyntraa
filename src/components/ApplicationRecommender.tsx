import React from 'react';
import { MaterialRecord } from '../types';
import { ArrowRight, CheckCircle2, ShieldCheck, Briefcase, Factory, Leaf, ChevronRight } from 'lucide-react';

interface ApplicationRecommenderProps {
  material: MaterialRecord;
  onProceed: () => void;
}

export const ApplicationRecommender: React.FC<ApplicationRecommenderProps> = ({
  material,
  onProceed,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 06</span>
            <span aria-hidden="true">·</span>
            <span>Application Taxonomy & Engineering Recommender</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            Recommended Engineering Applications
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            AI-matched high-value industrial and consumer applications optimized for {material.name}’s constitutive properties.
          </p>
        </div>

        <button
          onClick={onProceed}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Open CAD Product Design</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Recommended Applications Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {material.recommendedApplications.map((app, idx) => (
          <div
            key={idx}
            className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-emerald-600 hover:shadow-md transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-mono font-semibold rounded-full border border-emerald-200/80">
                  {app.category}
                </span>
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-800">
                  <span>Suitability:</span>
                  <span className="text-base text-slate-900">{app.suitabilityScore}</span>
                  <span className="text-slate-400 font-normal">/100</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 font-display">
                {app.title}
              </h3>

              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase block">
                  Microstructural Rationale & Advantage:
                </span>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {app.whyItFits}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
              <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Constitutive Property Certified</span>
              </div>
              <span className="text-slate-400">Class {idx === 0 ? 'Primary' : 'Secondary'} Recommendation</span>
            </div>
          </div>
        ))}
      </div>

      {/* Target Engineering Synthesis Focus */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-emerald-800 font-bold block">
            Selected Benchmark Product
          </span>
          <h4 className="text-lg font-bold text-slate-900 font-display">
            {material.productConcept.productName} ({material.productConcept.category})
          </h4>
          <p className="text-xs text-slate-600 max-w-2xl font-sans">
            Ready to proceed to full CAD layer specification, 3D spatial assembly, and finite-element structural stress simulation.
          </p>
        </div>

        <button
          onClick={onProceed}
          className="flex items-center gap-2 px-5 py-3 text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider whitespace-nowrap self-start md:self-auto shadow-sm"
        >
          <span>Synthesize 3D CAD Assembly</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
