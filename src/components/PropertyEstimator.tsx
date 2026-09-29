import React from 'react';
import { MaterialRecord, PropertyMetric } from '../types';
import { ArrowRight, Gauge, ShieldCheck, HelpCircle, CheckCircle2, FileText, ChevronRight } from 'lucide-react';

interface PropertyEstimatorProps {
  material: MaterialRecord;
  onProceed: () => void;
}

export const PropertyEstimator: React.FC<PropertyEstimatorProps> = ({
  material,
  onProceed,
}) => {
  const props = material.predictedProperties;

  const propertyCards: {
    title: string;
    metric: PropertyMetric;
    astmStandard: string;
    significance: string;
  }[] = [
    {
      title: 'Ultimate Tensile Strength',
      metric: props.tensileStrength,
      astmStandard: 'ASTM D638 / ISO 527',
      significance: 'Critical resistance to tensile elongation and axial fracture.',
    },
    {
      title: 'Tensile Elastic Modulus (Young’s)',
      metric: props.elasticModulus,
      astmStandard: 'ASTM D638',
      significance: 'Elastic rigidity and resistance against flexural bending deflection.',
    },
    {
      title: 'Consolidated Bulk Density',
      metric: props.bulkDensity,
      astmStandard: 'ASTM D792',
      significance: 'Lightweighting index versus petrochemical thermoplastics (ABS: 1.05 g/cm³).',
    },
    {
      title: 'Thermal Degradation Onset (TGA)',
      metric: props.thermalStability,
      astmStandard: 'ASTM E1131',
      significance: 'Maximum allowable thermo-compression or compounding melt temperature.',
    },
    {
      title: 'Hydrophobic Moisture Index',
      metric: props.moistureResistance,
      astmStandard: 'ASTM D570 (24h Water Soak)',
      significance: 'Dimension stability and resistance to hygroscopic thickness swelling.',
    },
    {
      title: 'Flexural Strength (Modulus of Rupture)',
      metric: props.flexuralStrength,
      astmStandard: 'ASTM D790 (Three-Point Bending)',
      significance: 'Load-carrying capacity across unsupported spans in panels and boards.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 04</span>
            <span aria-hidden="true">·</span>
            <span>Model-Based Constitutive Property Estimation</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            {material.name} Engineering Properties
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            Constitutive biomechanical property estimates computed from microstructural descriptors and calibrated composite rules of mixtures.
          </p>
        </div>

        <button
          onClick={onProceed}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Explore Structural Analogues</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Large Numerical Typography Property Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {propertyCards.map((item, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-600 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400 uppercase">{item.astmStandard}</span>
                <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200/80">
                  {item.metric.status}
                </span>
              </div>

              <h3 className="font-bold text-slate-900 text-base font-display">
                {item.title}
              </h3>

              {/* Large Numerical Display */}
              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-4xl font-extrabold text-slate-900 font-display tracking-tight">
                  {item.metric.value}
                </span>
                <span className="text-sm font-semibold text-emerald-800 font-mono">
                  {item.metric.unit}
                </span>
              </div>

              <div className="text-xs text-slate-500 font-mono">
                Predicted Range: <span className="font-semibold text-slate-800">{item.metric.predictedRange} {item.metric.unit}</span>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                {item.metric.interpretation}
              </p>

              {/* Confidence Meter */}
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Model Confidence:</span>
                <span className="font-bold text-emerald-700">{item.metric.confidence}%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full rounded-full"
                  style={{ width: `${item.metric.confidence}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Structural Suitability Summary Editorial Panel */}
      <div className="p-6 rounded-2xl bg-emerald-950 text-white space-y-2 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Synthesis & Engineering Feasibility Verdict</span>
        </div>
        <h4 className="text-lg font-bold font-display text-white">
          Structural Suitability Analysis
        </h4>
        <p className="text-sm text-slate-200 leading-relaxed font-sans">
          {props.structuralSuitability}
        </p>
      </div>
    </div>
  );
};
