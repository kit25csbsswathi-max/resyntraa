import React from 'react';
import { MaterialRecord } from '../types';
import { ArrowRight, Box, Cpu, Factory, Leaf, Ruler, Weight, Layers, ShieldCheck } from 'lucide-react';

interface ProductDesignerProps {
  material: MaterialRecord;
  onProceed: () => void;
}

export const ProductDesigner: React.FC<ProductDesignerProps> = ({
  material,
  onProceed,
}) => {
  const prod = material.productConcept;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 07</span>
            <span aria-hidden="true">·</span>
            <span>AI Product Design & Composite Synthesis</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            {prod.productName}
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            Engineering specification and layered composite architecture utilizing {material.name} fibers.
          </p>
        </div>

        <button
          onClick={onProceed}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Open Interactive 3D Lab</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main CAD Specification Workstation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: General Product Dossier & Specifications */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-emerald-800 uppercase">
                Engineering Specification
              </span>
              <span className="px-2.5 py-1 text-xs font-mono bg-slate-100 text-slate-700 rounded border border-slate-200">
                Geometry: {prod.geometryType.toUpperCase()}
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-sans">
              {prod.description}
            </p>

            {/* Quick Spec Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                <Ruler className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Dimensions</div>
                  <div className="text-xs font-bold text-slate-900 font-mono mt-0.5">{prod.dimensions}</div>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                <Weight className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Estimated Mass</div>
                  <div className="text-xs font-bold text-slate-900 font-mono mt-0.5">{prod.estimatedMass}</div>
                </div>
              </div>
            </div>

            {/* Materials & Manufacturing */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <div className="space-y-1">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
                  Material Formulation & Binder System:
                </span>
                <p className="text-xs text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-100 font-mono">
                  {prod.materialComposition}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
                  Industrial Manufacturing Process:
                </span>
                <p className="text-xs text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-100 font-mono">
                  {prod.manufacturingProcess}
                </p>
              </div>
            </div>
          </div>

          {/* Sustainability Gain Panel */}
          <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-start gap-4">
            <Leaf className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-emerald-950 uppercase font-mono tracking-wider">
                Circular Bio-Economy Impact
              </h4>
              <p className="text-xs text-emerald-900 leading-relaxed font-sans">
                {prod.sustainabilityGain}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Multi-Layer Composite Architecture */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
                Layered Laminate Cross-Section
              </h3>
              <span className="text-[11px] font-mono text-slate-400">
                {prod.layers.length} Functional Strata
              </span>
            </div>

            <div className="space-y-3">
              {prod.layers.map((layer, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/80 space-y-2 relative overflow-hidden"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-2"
                    style={{ backgroundColor: layer.colorHex }}
                  />

                  <div className="pl-2 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase">
                        Layer 0{idx + 1} · {layer.role}
                      </span>
                      <h4 className="font-bold text-slate-900 font-display text-sm">
                        {layer.name}
                      </h4>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                      t = {layer.thickness}
                    </span>
                  </div>

                  <p className="pl-2 text-xs text-slate-600 font-sans">
                    {layer.material}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={onProceed}
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs transition-colors font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Launch Interactive 3D Spatial Viewer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
