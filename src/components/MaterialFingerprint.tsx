import React, { useState } from 'react';
import { MaterialRecord, MaterialFingerprintData } from '../types';
import { ArrowRight, Fingerprint, Info, CheckCircle2, Shield, Compass } from 'lucide-react';

interface MaterialFingerprintProps {
  material: MaterialRecord;
  onProceed: () => void;
}

interface DimensionConfig {
  key: keyof MaterialFingerprintData;
  label: string;
  category: 'Structural' | 'Morphological' | 'Environmental';
  desc: string;
  engineeringImpact: string;
}

const DIMENSIONS: DimensionConfig[] = [
  {
    key: 'morphology',
    label: 'Cellular Morphology',
    category: 'Morphological',
    desc: 'Ratio of solid cellular parenchyma to vascular bundles and fiber lumens.',
    engineeringImpact: 'Dictates baseline isotropic compaction and impact energy absorption.',
  },
  {
    key: 'texture',
    label: 'Surface Micro-Texture',
    category: 'Morphological',
    desc: 'Sub-micron surface roughness and fibrillar striation density.',
    engineeringImpact: 'Governs mechanical shear interlocking with polymer and bio-resin matrices.',
  },
  {
    key: 'porosity',
    label: 'Lumen Void Ratio',
    category: 'Structural',
    desc: 'Volumetric proportion of open intercellular lumens and micro-cavities.',
    engineeringImpact: 'Directly influences acoustic dissipation, thermal insulation, and lightweighting.',
  },
  {
    key: 'orientation',
    label: 'Fiber Anisotropy',
    category: 'Structural',
    desc: 'Statistical coherence of longitudinal microfibril orientation vectors.',
    engineeringImpact: 'Controls directional tensile stiffness along primary load axes.',
  },
  {
    key: 'density',
    label: 'Consolidated Density',
    category: 'Structural',
    desc: 'Consolidation index under standard thermo-compression pressing.',
    engineeringImpact: 'Predicts screw-holding strength, flexural rigidity, and bulk mass.',
  },
  {
    key: 'structuralComplexity',
    label: 'Micro-Topological Complexity',
    category: 'Morphological',
    desc: 'Multi-scale tortuosity and fractal dimension of the cellular boundary.',
    engineeringImpact: 'Suppresses crack propagation across transverse composite planes.',
  },
  {
    key: 'thermalStability',
    label: 'Thermal Degradation Limit',
    category: 'Environmental',
    desc: 'Pyrolytic degradation threshold governed by crystalline cellulose and lignin.',
    engineeringImpact: 'Establishes safe thermoplastic compounding and hot-press mold limits.',
  },
  {
    key: 'moistureResistance',
    label: 'Hydrophobic Barrier Index',
    category: 'Environmental',
    desc: 'Resistance against moisture uptake from cuticular waxes and polyphenols.',
    engineeringImpact: 'Determines whether secondary hydrophobic wax sizing is mandatory.',
  },
];

export const MaterialFingerprint: React.FC<MaterialFingerprintProps> = ({
  material,
  onProceed,
}) => {
  const [hoveredDimension, setHoveredDimension] = useState<DimensionConfig | null>(null);

  // SVG Radar Chart Coordinates (8 axes, center at 160, 160, radius 120)
  const cx = 160;
  const cy = 160;
  const maxR = 120;
  const totalAxes = DIMENSIONS.length;

  const points = DIMENSIONS.map((dim, i) => {
    const val = material.fingerprint[dim.key];
    const angle = (Math.PI * 2 * i) / totalAxes - Math.PI / 2;
    const r = (val / 100) * maxR;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return { x, y, val, label: dim.label, angle, dim };
  });

  const polygonPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ') + ' Z';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 03</span>
            <span aria-hidden="true">·</span>
            <span>Digital Material Fingerprinting</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            {material.name} Fingerprint
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            Normalized 8-axis structural descriptor vector synthesizing morphology, porosity, density, and environmental resilience.
          </p>
        </div>

        <button
          onClick={onProceed}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Calculate Constitutive Properties</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Fingerprint Workstation: Circular Visual Structure + Dimension Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Circular Radar Fingerprint */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-semibold text-slate-500 uppercase">
              Multidimensional Vector Radar
            </span>
            <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-medium">
              Normalized Vector: 8D
            </span>
          </div>

          {/* SVG Circular Radar View */}
          <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
            <svg viewBox="0 0 320 320" className="w-full h-full overflow-visible">
              {/* Concentric Guide Circles */}
              {[0.25, 0.5, 0.75, 1.0].map((frac, idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={maxR * frac}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray={frac < 1.0 ? '3 3' : 'none'}
                />
              ))}

              {/* Radial Axis Lines */}
              {DIMENSIONS.map((_, i) => {
                const angle = (Math.PI * 2 * i) / totalAxes - Math.PI / 2;
                const ax = cx + maxR * Math.cos(angle);
                const ay = cy + maxR * Math.sin(angle);
                return (
                  <line
                    key={i}
                    x1={cx}
                    y1={cy}
                    x2={ax}
                    y2={ay}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Filled Botanical Polygon */}
              <path
                d={polygonPath}
                fill="rgba(21, 128, 61, 0.22)"
                stroke="#15803d"
                strokeWidth="2.5"
                className="transition-all duration-500"
              />

              {/* Data Nodes */}
              {points.map((p, i) => {
                const isHovered = hoveredDimension?.key === p.dim.key;
                return (
                  <g
                    key={i}
                    onMouseEnter={() => setHoveredDimension(p.dim)}
                    onMouseLeave={() => setHoveredDimension(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isHovered ? 6 : 4}
                      fill="#15803d"
                      stroke="#ffffff"
                      strokeWidth="2"
                      className="transition-all"
                    />
                    {/* Axis Labels outside circles */}
                    {(() => {
                      const lx = cx + (maxR + 18) * Math.cos(p.angle);
                      const ly = cy + (maxR + 18) * Math.sin(p.angle);
                      return (
                        <text
                          x={lx}
                          y={ly}
                          fontSize="9"
                          fontFamily="monospace"
                          fill={isHovered ? '#14532d' : '#64748b'}
                          fontWeight={isHovered ? 'bold' : 'normal'}
                          textAnchor={Math.abs(p.angle) < 0.2 || Math.abs(p.angle - Math.PI) < 0.2 ? 'middle' : p.x > cx ? 'start' : 'end'}
                          alignmentBaseline="middle"
                        >
                          {p.val}
                        </text>
                      );
                    })()}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Inspection Tooltip Banner */}
          <div className="w-full mt-4 p-3 bg-slate-50 border border-slate-200 rounded-xl min-h-[72px] flex items-center">
            {hoveredDimension ? (
              <div className="space-y-0.5 w-full">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-emerald-950 font-display">
                    {hoveredDimension.label}
                  </span>
                  <span className="font-bold text-emerald-700 font-mono">
                    Score: {material.fingerprint[hoveredDimension.key]} / 100
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 font-sans leading-tight">
                  {hoveredDimension.desc} {hoveredDimension.engineeringImpact}
                </p>
              </div>
            ) : (
              <div className="text-center w-full text-xs text-slate-400 font-sans flex items-center justify-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                <span>Hover over any radar axis point to inspect physical significance</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Dimension Parameter Matrix */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
              Fingerprint Dimensional Breakdown
            </h3>

            <div className="space-y-3">
              {DIMENSIONS.map((dim) => {
                const val = material.fingerprint[dim.key];
                const isHovered = hoveredDimension?.key === dim.key;
                return (
                  <div
                    key={dim.key}
                    onMouseEnter={() => setHoveredDimension(dim)}
                    onMouseLeave={() => setHoveredDimension(null)}
                    className={`p-3 rounded-xl border transition-all ${
                      isHovered
                        ? 'bg-emerald-50/80 border-emerald-600 shadow-xs'
                        : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 font-display">{dim.label}</span>
                        <span className="text-[10px] font-mono text-slate-400">({dim.category})</span>
                      </div>
                      <span className="font-mono font-bold text-emerald-800 text-sm">
                        {val} <span className="text-[10px] text-slate-400 font-normal">/100</span>
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-1.5">
                      <div
                        className="bg-emerald-700 h-full rounded-full transition-all duration-300"
                        style={{ width: `${val}%` }}
                      />
                    </div>

                    <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                      {dim.engineeringImpact}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
