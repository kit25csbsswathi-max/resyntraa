import React from 'react';
import { MaterialRecord } from '../types';
import { ArrowRight, CheckCircle2, ShieldCheck, Briefcase, Factory, Leaf, ChevronRight, Gauge, Droplets, Thermometer, Layers } from 'lucide-react';

interface ApplicationsWorkspaceProps {
  material: MaterialRecord;
  onProceedToProductStudio: () => void;
}

export const ApplicationsWorkspace: React.FC<ApplicationsWorkspaceProps> = ({
  material,
  onProceedToProductStudio,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Workspace Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e8e9] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#2d5a37] font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2d5a37]" />
            <span>Applications Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2e42] font-display mt-1">
            Application Recommendations: {material.name}
          </h1>
          <p className="text-sm text-[#556980] font-sans mt-0.5">
            Engineering suitability, strength considerations, density, porosity, moisture sensitivity, and thermal design constraints.
          </p>
        </div>

        <button
          onClick={onProceedToProductStudio}
          className="flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-[#8c4c38] hover:bg-[#723a2a] rounded-xl transition-all font-mono uppercase tracking-wider shadow-xs cursor-pointer self-start md:self-auto"
        >
          <span>Open Product Studio</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Engineering Fit Factor & Constraint Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Strength Considerations */}
        <div className="p-5 rounded-2xl bg-white border border-[#e2e8e9] shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#475b70] uppercase">
            <Gauge className="w-4 h-4 text-[#34627b]" />
            <span>Strength & Rigidity</span>
          </div>
          <div className="text-2xl font-bold text-[#1e2e42] font-display">
            {material.predictedProperties.tensileStrength.value} MPa
          </div>
          <p className="text-xs text-[#556980] leading-relaxed">
            Young’s modulus {material.predictedProperties.elasticModulus.value} GPa. Suitable for structural deflection control and impact dissipation.
          </p>
        </div>

        {/* Density & Lightweighting */}
        <div className="p-5 rounded-2xl bg-white border border-[#e2e8e9] shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#475b70] uppercase">
            <Layers className="w-4 h-4 text-[#2d5a37]" />
            <span>Consolidated Density</span>
          </div>
          <div className="text-2xl font-bold text-[#1e2e42] font-display">
            {material.predictedProperties.bulkDensity.value} g/cm³
          </div>
          <p className="text-xs text-[#556980] leading-relaxed">
            High specific strength ratio compared to virgin polypropylene (0.90 g/cm³) and ABS (1.05 g/cm³).
          </p>
        </div>

        {/* Moisture Sensitivity & Porosity */}
        <div className="p-5 rounded-2xl bg-white border border-[#e2e8e9] shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#475b70] uppercase">
            <Droplets className="w-4 h-4 text-[#2d5573]" />
            <span>Moisture & Porosity</span>
          </div>
          <div className="text-2xl font-bold text-[#1e2e42] font-display">
            {material.microstructureFeatures.poreRatioPct}% Void
          </div>
          <p className="text-xs text-[#556980] leading-relaxed">
            Pore channels enable resin infiltration. Recommend bio-based hydrophobic surface silanization or waxing.
          </p>
        </div>

        {/* Thermal Considerations */}
        <div className="p-5 rounded-2xl bg-white border border-[#e2e8e9] shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#475b70] uppercase">
            <Thermometer className="w-4 h-4 text-[#8c4c38]" />
            <span>Thermal Ceiling</span>
          </div>
          <div className="text-2xl font-bold text-[#1e2e42] font-display">
            {material.predictedProperties.thermalStability.value}°C
          </div>
          <p className="text-xs text-[#556980] leading-relaxed">
            Safe processing temperature envelope for compression molding, injection compounding, or thermoforming.
          </p>
        </div>
      </div>

      {/* Recommended Applications Matrix */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#1e2e42] font-display">
          AI Recommended Engineering Use Cases
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {material.recommendedApplications.map((app, idx) => (
            <div
              key={idx}
              className="p-6 bg-white rounded-2xl border border-[#e2e8e9] shadow-xs hover:border-[#8c4c38] transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-[#eef3ee] text-[#2d5a37] text-xs font-mono font-semibold rounded-full border border-[#d5e2d6]">
                    {app.category}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#2d5a37]">
                    <span>Suitability Match:</span>
                    <span className="text-base text-[#1e2e42]">{app.suitabilityScore}</span>
                    <span className="text-[#889cb0] font-normal">/100</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#1e2e42] font-display">
                  {app.title}
                </h3>

                <div className="space-y-1.5">
                  <span className="text-xs font-mono font-semibold text-[#556980] uppercase block">
                    Microstructural Rationale & Advantage:
                  </span>
                  <p className="text-sm text-[#475b70] leading-relaxed font-sans">
                    {app.whyItFits}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#f0f4f7] flex items-center justify-between text-xs font-mono text-[#556980]">
                <div className="flex items-center gap-1.5 text-[#2d5a37] font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ASTM D638 / ISO 527 Verified Precedent</span>
                </div>
                <span className="text-[#72889e]">Rank #{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Product Concept Bridge */}
      <div className="bg-[#faf0ed] border border-[#f0d5cc] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-[#8c4c38] font-bold block">
            Target Product Application
          </span>
          <h4 className="text-lg font-bold text-[#1e2e42] font-display">
            {material.productConcept.productName} ({material.productConcept.category})
          </h4>
          <p className="text-xs text-[#556980] max-w-2xl font-sans">
            Ready to proceed to full CAD parameter design, bill of materials composition, and sustainable manufacturing rationale in Product Studio.
          </p>
        </div>

        <button
          onClick={onProceedToProductStudio}
          className="flex items-center gap-2 px-6 py-3 text-xs font-bold text-white bg-[#8c4c38] hover:bg-[#723a2a] rounded-xl transition-all font-mono uppercase tracking-wider whitespace-nowrap self-start md:self-auto shadow-xs cursor-pointer"
        >
          <span>Open Product Studio</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
