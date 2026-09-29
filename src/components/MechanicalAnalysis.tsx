import React, { useState } from 'react';
import { MaterialRecord } from '../types';
import { ArrowRight, Activity, ShieldCheck, AlertTriangle, Sliders, CheckCircle2, ChevronRight, Gauge } from 'lucide-react';

interface MechanicalAnalysisProps {
  material: MaterialRecord;
  onProceedToReport: () => void;
}

export const MechanicalAnalysis: React.FC<MechanicalAnalysisProps> = ({
  material,
  onProceedToReport,
}) => {
  const [loadCase, setLoadCase] = useState<'bending' | 'compression' | 'tensile' | 'distributed'>('bending');
  const [appliedLoad, setAppliedLoad] = useState<number>(material.engineeringMetrics.loadCapacityN);

  const baselineLoad = material.engineeringMetrics.loadCapacityN;
  const loadRatio = appliedLoad / baselineLoad;

  // Real-time constitutive scaling based on applied load and material properties
  const peakVonMises = Math.round(material.engineeringMetrics.peakVonMisesMpa * loadRatio * 10) / 10;
  const maxDeformation = Math.round(material.engineeringMetrics.maxDeformationMm * loadRatio * 100) / 100;
  const factorOfSafety = Math.round((material.engineeringMetrics.factorOfSafety / loadRatio) * 100) / 100;

  const isSafe = factorOfSafety >= 1.5;
  const isMarginal = factorOfSafety >= 1.0 && factorOfSafety < 1.5;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 09</span>
            <span aria-hidden="true">·</span>
            <span>Finite-Element Structural Stress Simulation</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            Mechanical Load Analysis: {material.productConcept.productName}
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            Linear-elastic stress distribution, peak von Mises stress, elastic deflection, and structural safety margin under operating loads.
          </p>
        </div>

        <button
          onClick={onProceedToReport}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Generate Full Engineering Report</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Simulation Workstation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: FEA Stress Contour Visualization */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
                von Mises Stress Contour Distribution
              </span>
              <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-medium">
                Load: {appliedLoad} N ({loadCase.toUpperCase()})
              </span>
            </div>

            {/* FEA Stress Profile Visualization Graphic */}
            <div className="relative rounded-xl bg-slate-900 p-6 overflow-hidden aspect-[16/9] flex flex-col justify-between border border-slate-800">
              {/* Boundary / Load Vector Indicator */}
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
                <span>FIXED SUPPORT: [X=0, Y=0, Z=0]</span>
                <span className="text-emerald-400 font-bold">ACTUATOR LOAD: ↓ {appliedLoad} N</span>
                <span>ROLLER SUPPORT: [Y=0]</span>
              </div>

              {/* Graphical Mesh with Stress Contour Coloring */}
              <div className="relative h-28 w-full flex items-center justify-center">
                {/* Structural Geometry Mesh Wire */}
                <div className="w-full h-20 rounded-lg border-2 border-dashed border-slate-600 relative overflow-hidden flex items-stretch">
                  {material.engineeringMetrics.stressDistributionGradient.map((factor, idx) => {
                    const localStress = peakVonMises * factor;
                    // Color calculation: Blue (low) -> Green (mid) -> Red (high)
                    const hue = Math.max(0, Math.min(220, 220 - (localStress / 40) * 220));
                    return (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col justify-end transition-all duration-300"
                        style={{
                          backgroundColor: `hsla(${hue}, 85%, 45%, 0.65)`,
                          borderRight: '1px solid rgba(255,255,255,0.1)',
                        }}
                      >
                        <div className="text-[9px] font-mono text-white text-center pb-1 font-bold">
                          {Math.round(localStress)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stress Color Spectrum Legend */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>0.0 MPa (Minimal Stress)</span>
                  <span>15.0 MPa</span>
                  <span>30.0 MPa</span>
                  <span>45.0+ MPa (Critical Yield)</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-blue-600 via-emerald-500 via-amber-400 to-red-600" />
              </div>
            </div>

            {/* Critical Stress Concentration Callout */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-xs font-mono font-bold text-slate-700 uppercase">
                Critical Stress Concentration Zone:
              </span>
              <p className="text-xs text-slate-600 font-sans leading-relaxed">
                {material.engineeringMetrics.criticalRegion}
              </p>
              <div className="text-[11px] font-mono text-slate-500 pt-1">
                Boundary Tested: <span className="text-slate-800">{material.engineeringMetrics.testedBoundary}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Load Controller & Structural Safety Gauges */}
        <div className="lg:col-span-5 space-y-6">
          {/* Applied Load Case Controller */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
              Load Case & Boundary Setup
            </h3>

            {/* Load Case Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'bending', label: '3-Point Bending' },
                { id: 'compression', label: 'Axial Compression' },
                { id: 'tensile', label: 'Uniaxial Tension' },
                { id: 'distributed', label: 'Uniform Pressure' },
              ].map((lc) => (
                <button
                  key={lc.id}
                  onClick={() => setLoadCase(lc.id as any)}
                  className={`p-2.5 rounded-lg border text-xs font-mono transition-all text-center ${
                    loadCase === lc.id
                      ? 'bg-emerald-800 text-white font-bold border-emerald-800 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {lc.label}
                </button>
              ))}
            </div>

            {/* Applied Force Slider */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-600 font-medium">Applied Load:</span>
                <span className="text-base font-extrabold text-slate-900 font-display">
                  {appliedLoad} N <span className="text-xs font-normal text-slate-400">({(appliedLoad * 0.10197).toFixed(1)} kgf)</span>
                </span>
              </div>
              <input
                type="range"
                min={Math.round(baselineLoad * 0.2)}
                max={Math.round(baselineLoad * 2.5)}
                step="25"
                value={appliedLoad}
                onChange={(e) => setAppliedLoad(Number(e.target.value))}
                className="w-full accent-emerald-800 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>{Math.round(baselineLoad * 0.2)} N</span>
                <span>Baseline: {baselineLoad} N</span>
                <span>{Math.round(baselineLoad * 2.5)} N</span>
              </div>
            </div>
          </div>

          {/* Key Simulation Output Gauges */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
              Structural Performance Gauges
            </h3>

            {/* Factor of Safety Hero Gauge */}
            <div
              className={`p-4 rounded-xl border flex items-center justify-between ${
                isSafe
                  ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                  : isMarginal
                  ? 'bg-amber-50/80 border-amber-300 text-amber-950'
                  : 'bg-red-50/80 border-red-300 text-red-950'
              }`}
            >
              <div>
                <span className="text-[11px] font-mono uppercase font-semibold block">
                  Factor of Safety (FoS)
                </span>
                <span className="text-3xl font-extrabold font-display">
                  {factorOfSafety}×
                </span>
                <div className="text-[10px] font-mono mt-0.5">
                  {isSafe ? 'Complies with Structural Design Code (FoS ≥ 1.5)' : isMarginal ? 'Marginal Safety Margin' : 'Critical Yield Threshold Exceeded'}
                </div>
              </div>

              {isSafe ? (
                <ShieldCheck className="w-10 h-10 text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle className="w-10 h-10 text-amber-600 shrink-0" />
              )}
            </div>

            {/* Numerical Output Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Peak von Mises Stress</div>
                <div className="text-xl font-bold font-mono text-slate-900 mt-1">
                  {peakVonMises} <span className="text-xs font-normal text-slate-500">MPa</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Max Elastic Deflection</div>
                <div className="text-xl font-bold font-mono text-slate-900 mt-1">
                  {maxDeformation} <span className="text-xs font-normal text-slate-500">mm</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onProceedToReport}
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs transition-colors font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Compile Certified Engineering Report</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
