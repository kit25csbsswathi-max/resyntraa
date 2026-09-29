import React, { useState } from 'react';
import { MaterialRecord } from '../types';
import { MATERIAL_DATASETS } from '../data/materialDataset';
import { ArrowRight, Compass, CheckCircle2, ChevronRight, Layers, Sparkles } from 'lucide-react';

interface SimilaritySearchProps {
  material: MaterialRecord;
  onSelectSimilar: (m: MaterialRecord) => void;
  onProceed: () => void;
}

export const SimilaritySearch: React.FC<SimilaritySearchProps> = ({
  material,
  onSelectSimilar,
  onProceed,
}) => {
  const [selectedAnalogueId, setSelectedAnalogueId] = useState<string | null>(
    material.similarMaterials[0]?.materialId || null
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 05</span>
            <span aria-hidden="true">·</span>
            <span>Multidimensional Material Similarity & Discovery</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            Structural Analogues for {material.name}
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            Cosine vector similarity search across agricultural residue microstructures to identify functional analogues and processing precedents.
          </p>
        </div>

        <button
          onClick={onProceed}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Review Application Matches</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Discovery Workstation: 2D Spatial Map + Analogue Dossiers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 2D Material Space Vector Map */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
              2D Microstructure Space Map (t-SNE / PCA Projection)
            </span>
            <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-medium">
              Metric: Cosine Distance
            </span>
          </div>

          {/* Interactive Coordinate Canvas */}
          <div className="relative w-full aspect-square bg-slate-50 rounded-xl border border-slate-200 p-6 flex items-center justify-center overflow-hidden">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border-r border-b border-slate-200/60" />
              ))}
            </div>

            {/* Coordinate Axes */}
            <div className="absolute inset-x-0 top-1/2 border-t border-slate-300" />
            <div className="absolute inset-y-0 left-1/2 border-l border-slate-300" />
            <span className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-400">
              Axis 1: Fibre Alignment & Tensile Capacity →
            </span>
            <span className="absolute top-2 left-3 text-[10px] font-mono text-slate-400">
              ↑ Axis 2: Density & Sclereid Hardness
            </span>

            {/* Active Material Anchor Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 items-center justify-center bg-emerald-700 text-white shadow-md border-2 border-white font-mono text-[10px] font-bold">
                  ★
                </span>
              </span>
              <span className="mt-1 px-2 py-0.5 bg-emerald-950 text-white font-mono text-[10px] rounded shadow font-bold whitespace-nowrap">
                {material.name} (Active)
              </span>
            </div>

            {/* Similar Analogue Nodes */}
            {material.similarMaterials.map((sim) => {
              const matched = MATERIAL_DATASETS.find((m) => m.id === sim.materialId);
              const isSelected = selectedAnalogueId === sim.materialId;
              const xPos = sim.vectorCoord[0];
              const yPos = sim.vectorCoord[1];

              return (
                <div
                  key={sim.materialId}
                  onClick={() => {
                    setSelectedAnalogueId(sim.materialId);
                    if (matched) onSelectSimilar(matched);
                  }}
                  style={{ top: `${yPos}%`, left: `${xPos}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer group flex flex-col items-center"
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-mono transition-transform duration-200 border-2 shadow-sm ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-white scale-125'
                        : 'bg-white text-slate-800 border-emerald-600 group-hover:scale-110'
                    }`}
                  >
                    {sim.similarityPct}%
                  </div>
                  <span className="mt-1 px-1.5 py-0.5 bg-white/90 text-slate-800 font-mono text-[9px] rounded border border-slate-300 shadow whitespace-nowrap">
                    {sim.name}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 font-sans text-center">
            Proximity corresponds to high microstructural congruence in cellulose aspect ratio, void density, and surface roughness.
          </p>
        </div>

        {/* Right: Structural Analogue Cards with Technical Rationale */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
            Closest Characterized Congruences
          </h3>

          <div className="space-y-4">
            {material.similarMaterials.map((sim) => {
              const matched = MATERIAL_DATASETS.find((m) => m.id === sim.materialId);
              const isSelected = selectedAnalogueId === sim.materialId;

              return (
                <div
                  key={sim.materialId}
                  onClick={() => {
                    setSelectedAnalogueId(sim.materialId);
                    if (matched) onSelectSimilar(matched);
                  }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50/80 border-emerald-700 shadow-md ring-1 ring-emerald-600/30'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 font-display text-base">
                          {sim.name}
                        </h4>
                        {matched && (
                          <span className="text-[10px] font-mono text-slate-400 italic">
                            ({matched.scientificName})
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono text-emerald-800 font-semibold block mt-0.5">
                        Similarity Score: {sim.similarityPct}% (Euclidean Δ: {sim.distance})
                      </span>
                    </div>

                    <span className="px-2.5 py-1 text-xs font-mono bg-emerald-100 text-emerald-900 rounded font-bold">
                      {sim.similarityPct}% Match
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans mt-3">
                    <span className="font-semibold text-slate-800">Structural Rationale:</span> {sim.rationale}
                  </p>

                  {matched && (
                    <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500 font-mono">
                      <span>Primary Application: <span className="font-semibold text-slate-800">{matched.productConcept.productName}</span></span>
                      <span className="text-emerald-700 font-bold group-hover:underline flex items-center gap-0.5">
                        Load Specimen <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
