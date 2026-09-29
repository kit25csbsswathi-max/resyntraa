import React, { useState } from 'react';
import { MaterialRecord, ExtractedImageFeatures } from '../types';
import { Layers, Eye, Sliders, ArrowRight, Info, CheckCircle2, Microscope, Compass } from 'lucide-react';

interface MicrostructureAnalysisProps {
  material: MaterialRecord;
  features?: ExtractedImageFeatures | null;
  onProceed: () => void;
}

export const MicrostructureAnalysis: React.FC<MicrostructureAnalysisProps> = ({
  material,
  features,
  onProceed,
}) => {
  const [viewMode, setViewMode] = useState<'raw' | 'annotated' | 'segmented'>('annotated');
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(
    material.microstructureFeatures.keyRegions[0]?.id || null
  );

  const activeRegion = material.microstructureFeatures.keyRegions.find(
    (r) => r.id === selectedHotspot
  ) || material.microstructureFeatures.keyRegions[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 02</span>
            <span aria-hidden="true">·</span>
            <span>Microstructural Scanning & Morphological Extraction</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            {material.name} Microstructure
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            Scanning Electron Microscopy (SEM) morphological analysis at {material.magnification} magnification.
          </p>
        </div>

        <button
          onClick={onProceed}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Examine Digital Fingerprint</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Split-Screen Scientific Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Micrograph Viewer with Hotspot Pins & SEM Telemetry */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            {/* View Mode Switcher */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
                Detector Mode:
              </span>
              <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-mono">
                <button
                  onClick={() => setViewMode('raw')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    viewMode === 'raw'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Raw SEM
                </button>
                <button
                  onClick={() => setViewMode('annotated')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    viewMode === 'annotated'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Feature Hotspots
                </button>
                <button
                  onClick={() => setViewMode('segmented')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    viewMode === 'segmented'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Cellular Mesh
                </button>
              </div>
            </div>

            {/* Micrograph Canvas with Interactive Hotspot Pins */}
            <div className="relative rounded-xl overflow-hidden aspect-square bg-slate-950 border border-slate-800">
              <img
                src={material.microscopyImage}
                alt={material.name}
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  viewMode === 'segmented' ? 'opacity-70 contrast-125' : 'opacity-100'
                }`}
              />

              {/* Segmented Filter Overlay */}
              {viewMode === 'segmented' && (
                <div className="absolute inset-0 bg-emerald-950/20 mix-blend-color-dodge pointer-events-none" />
              )}

              {/* Hotspot Pins */}
              {viewMode === 'annotated' &&
                material.microstructureFeatures.keyRegions.map((region) => {
                  const isSelected = region.id === selectedHotspot;
                  return (
                    <button
                      key={region.id}
                      onClick={() => setSelectedHotspot(region.id)}
                      style={{ top: `${region.y}%`, left: `${region.x}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all group z-10`}
                    >
                      <span className="relative flex h-7 w-7 items-center justify-center">
                        <span
                          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${
                            isSelected ? 'bg-emerald-400' : 'bg-white'
                          }`}
                        />
                        <span
                          className={`relative inline-flex rounded-full h-5 w-5 items-center justify-center text-[10px] font-bold font-mono shadow-md border ${
                            isSelected
                              ? 'bg-emerald-600 text-white border-white'
                              : 'bg-white text-slate-900 border-slate-300'
                          }`}
                        >
                          {region.label.charAt(0)}
                        </span>
                      </span>

                      {/* Tooltip on hover */}
                      <span className="absolute bottom-full mb-1 hidden group-hover:block px-2 py-0.5 bg-slate-900 text-white text-[10px] font-mono rounded whitespace-nowrap shadow">
                        {region.label}
                      </span>
                    </button>
                  );
                })}

              {/* Scale Bar Graphic */}
              <div className="absolute bottom-10 left-3 px-2 py-1 bg-black/80 text-white text-[10px] font-mono rounded border border-white/20 flex items-center gap-2">
                <div className="w-12 h-1 bg-white" />
                <span>{material.scaleBarUm} µm</span>
              </div>

              {/* SEM Live Detector Telemetry */}
              <div className="absolute bottom-0 inset-x-0 bg-slate-950 text-slate-300 font-mono text-[10px] px-3 py-1.5 flex items-center justify-between border-t border-slate-800">
                <span>MAG: {material.magnification}</span>
                <span>{material.detectorInfo}</span>
                <span className="text-emerald-400">CALIBRATED</span>
              </div>
            </div>

            {/* Active Hotspot Inspector Card */}
            {activeRegion && (
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-950 font-display">
                    {activeRegion.label}
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                    Category: {activeRegion.category}
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  {activeRegion.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Morphological Descriptors & Chemical Composition */}
        <div className="lg:col-span-5 space-y-6">
          {/* Key Cellular Metrics */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
              Extracted Morphological Metrics
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <div className="text-[11px] font-mono text-slate-500 uppercase">Fibre Length</div>
                <div className="text-2xl font-bold font-mono text-slate-900">
                  {material.microstructureFeatures.fibreLengthUm} <span className="text-xs font-normal text-slate-500">µm</span>
                </div>
                <div className="text-[10px] text-slate-400">Mean vascular strand length</div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <div className="text-[11px] font-mono text-slate-500 uppercase">Fibre Width</div>
                <div className="text-2xl font-bold font-mono text-slate-900">
                  {material.microstructureFeatures.fibreWidthUm} <span className="text-xs font-normal text-slate-500">µm</span>
                </div>
                <div className="text-[10px] text-slate-400">Mean lumen outer diameter</div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <div className="text-[11px] font-mono text-slate-500 uppercase">Pore Void Ratio</div>
                <div className="text-2xl font-bold font-mono text-emerald-800">
                  {material.microstructureFeatures.poreRatioPct}%
                </div>
                <div className="text-[10px] text-slate-400">Intercellular volume fraction</div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <div className="text-[11px] font-mono text-slate-500 uppercase">Aspect Ratio</div>
                <div className="text-2xl font-bold font-mono text-slate-900">
                  {(material.microstructureFeatures.fibreLengthUm / material.microstructureFeatures.fibreWidthUm).toFixed(1)}:1
                </div>
                <div className="text-[10px] text-slate-400">Length-to-diameter ratio</div>
              </div>
            </div>

            {/* Orientation & Texture Descriptors */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
                  Fibre Orientation & Alignment:
                </span>
                <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100 font-sans">
                  {material.microstructureFeatures.orientation}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
                  Surface Texture & Morphology:
                </span>
                <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100 font-sans">
                  {material.microstructureFeatures.texture}
                </p>
              </div>
            </div>
          </div>

          {/* Chemical Fraction Bar Breakdown */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
              Lignocellulosic Chemical Fraction
            </h3>

            <div className="space-y-3">
              {/* Cellulose */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-600 font-medium">Cellulose (Structural Reinforcement)</span>
                  <span className="font-bold text-slate-900">{material.microstructureFeatures.cellulosePct}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full"
                    style={{ width: `${material.microstructureFeatures.cellulosePct}%` }}
                  />
                </div>
              </div>

              {/* Lignin */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-600 font-medium">Lignin (Natural Hydrophobic Binder)</span>
                  <span className="font-bold text-slate-900">{material.microstructureFeatures.ligninPct}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-600 h-full rounded-full"
                    style={{ width: `${material.microstructureFeatures.ligninPct}%` }}
                  />
                </div>
              </div>

              {/* Silica / Ash */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-600 font-medium">Biogenic Silica & Mineral Ash</span>
                  <span className="font-bold text-slate-900">{material.microstructureFeatures.silicaAshPct}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-slate-500 h-full rounded-full"
                    style={{ width: `${material.microstructureFeatures.silicaAshPct * 2}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
