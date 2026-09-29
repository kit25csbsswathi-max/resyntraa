import React from 'react';
import { MaterialRecord } from '../types';
import {
  ArrowRight,
  Cpu,
  Factory,
  Ruler,
  Weight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface ProductStudioWorkspaceProps {
  material: MaterialRecord;
  onProceedTo3DLab: () => void;
}

export const ProductStudioWorkspace: React.FC<
  ProductStudioWorkspaceProps
> = ({ material, onProceedTo3DLab }) => {
  const prod = material.productConcept;

  if (!prod) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white p-6 rounded-2xl border border-[#e2e8e9]">
          <p className="text-sm text-[#556980]">
            Product concept data is not available for this material.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Workspace Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e8e9] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8c4c38] font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8c4c38]" />
            <span>Product Studio Workspace</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2e42] font-display mt-1">
            Sustainable Product Engineering: {prod.productName}
          </h1>

          <p className="text-sm text-[#556980] font-sans mt-0.5">
            Component architecture, dimensional constraints, bio-composite
            layer stack, and closed-loop manufacturing rationale.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onProceedTo3DLab}
            className="flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-[#8c4c38] hover:bg-[#723a2a] rounded-xl transition-all font-mono uppercase tracking-wider shadow-xs cursor-pointer self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Product Concept</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>

      {/* Main CAD Specification Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side */}
        <div className="lg:col-span-7 space-y-6">
          {/* Product Specification */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8e9] shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-[#8c4c38] uppercase">
                Product Specification & Overview
              </span>

              <span className="px-2.5 py-1 text-xs font-mono bg-[#f0f4f7] text-[#475b70] rounded-lg border border-[#d2dce2]">
                CAD Geometry: {prod.geometryType.toUpperCase()}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-[#1e2e42] font-display">
              {prod.productName}
            </h2>

            <p className="text-sm text-[#475b70] leading-relaxed font-sans">
              {prod.description}
            </p>

            {/* Dimensional Specifications */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-[#faf9f5] rounded-xl border border-[#e2e8e9]">
                <div className="flex items-center gap-1.5 text-xs text-[#72889e]">
                  <Ruler className="w-3.5 h-3.5 text-[#34627b]" />
                  <span>Envelope</span>
                </div>

                <div className="text-sm font-bold text-[#1e2e42] font-mono mt-1">
                  {prod.dimensions.length} × {prod.dimensions.width} ×{' '}
                  {prod.dimensions.thickness} mm
                </div>
              </div>

              <div className="p-3 bg-[#faf9f5] rounded-xl border border-[#e2e8e9]">
                <div className="flex items-center gap-1.5 text-xs text-[#72889e]">
                  <Weight className="w-3.5 h-3.5 text-[#2d5a37]" />
                  <span>Est. Part Mass</span>
                </div>

                <div className="text-sm font-bold text-[#1e2e42] font-mono mt-1">
                  {prod.dimensions.estimatedWeightG} grams
                </div>
              </div>

              <div className="p-3 bg-[#faf9f5] rounded-xl border border-[#e2e8e9]">
                <div className="flex items-center gap-1.5 text-xs text-[#72889e]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2d5573]" />
                  <span>Target Lifetime</span>
                </div>

                <div className="text-sm font-bold text-[#1e2e42] font-mono mt-1">
                  {prod.dimensions.targetLifespanYears} Years
                </div>
              </div>
            </div>

            {/* Material Context */}
            <div className="p-4 bg-[#f0f4f7] rounded-xl border border-[#d2dce2] space-y-2">
              <div className="text-xs font-mono uppercase text-[#556980] font-semibold">
                Contextual Material & Application Link
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#344658] gap-1">
                <span>
                  Selected Residue:{' '}
                  <strong>{material.name}</strong>{' '}
                  ({material.scientificName})
                </span>

                <span>
                  Category: <strong>{prod.category}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Manufacturing & Circularity */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8e9] shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#2d5a37] uppercase">
              <Factory className="w-4 h-4 text-[#2d5a37]" />
              <span>Manufacturing & Circularity Rationale</span>
            </div>

            <div className="space-y-3 text-sm text-[#475b70] leading-relaxed font-sans">
              <p>
                <strong>Forming Process:</strong> Precision heated
                thermo-compression cycle at{' '}
                {material.predictedProperties.thermalStability.value - 40}
                °C with low-shear vacuum consolidation to maintain cellulose
                fibril length.
              </p>

              <p>
                <strong>Embodied Carbon Reduction:</strong> Displaces virgin
                fossil petroleum polymers, yielding an estimated 68% net
                lifecycle CO₂e avoidance per unit manufactured.
              </p>

              <p>
                <strong>End-of-Life:</strong> 100% commercially compostable
                under ISO 14855 standards within 180 days, leaving zero
                persistent microplastic residue.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8e9] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-[#8c4c38] uppercase">
                Composite Layer Stack Architecture
              </span>

              <span className="text-[11px] font-mono text-[#72889e]">
                {prod.layerBreakdown.length} Laminae
              </span>
            </div>

            <div className="space-y-3">
              {prod.layerBreakdown.map((layer, idx) => (
                <div
                  key={`${layer.layerName}-${idx}`}
                  className="p-4 rounded-xl border border-[#e2e8e9] bg-[#faf9f5] space-y-2 hover:border-[#8c4c38] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1e2e42] font-display">
                      Layer {String(idx + 1).padStart(2, '0')}:{' '}
                      {layer.layerName}
                    </span>

                    <span className="text-xs font-mono text-[#8c4c38] font-bold">
                      {layer.thicknessMm} mm
                    </span>
                  </div>

                  <div className="text-xs text-[#556980]">
                    <strong>Material:</strong> {layer.material}
                  </div>

                  <p className="text-xs text-[#72889e] leading-relaxed font-sans">
                    {layer.function}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onProceedTo3DLab}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-[#1e2e42] hover:bg-[#121c29] transition-all font-mono uppercase tracking-wider shadow-xs cursor-pointer"
              >
                <Cpu className="w-4 h-4 text-[#a3c9ae]" />
                <span>Launch Interactive 3D Lab</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};