import React from 'react';
import { MaterialRecord, StageType } from '../types';
import { MATERIAL_DATASETS } from '../data/materialDataset';
import { 
  ArrowRight, 
  Sparkles, 
  Microscope,
  Cpu,
  Layers,
  Fingerprint,
  Compass,
  Box
} from 'lucide-react';

interface OverviewProps {
  activeMaterial: MaterialRecord;
  onSelectMaterial: (m: MaterialRecord) => void;
  onSelectStage: (s: StageType) => void;
  onStartAnalysis: () => void;
  onLoadDemoAnalysis?: () => void;
}

export const Overview: React.FC<OverviewProps> = ({
  activeMaterial,
  onSelectMaterial,
  onSelectStage,
  onStartAnalysis,
  onLoadDemoAnalysis,
}) => {
  const handleLoadDemo = () => {
    if (onLoadDemoAnalysis) {
      onLoadDemoAnalysis();
    } else {
      // Pick a featured benchmark material, e.g. Rice Husk or Pomegranate Peel
      const demo = MATERIAL_DATASETS[1] || MATERIAL_DATASETS[0];
      onSelectMaterial(demo);
      onSelectStage('analyze');
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-140px)] flex flex-col justify-center py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Editorial Title & Stance */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eef3ee] border border-[#d5e2d6] text-[#2d5a37] text-xs font-mono font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3d7a4b] animate-pulse" />
          <span>RESEARCH PLATFORM</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-[#1e2e42] font-display">
          RESYNTRA
        </h1>

        <p className="text-2xl sm:text-3xl font-light text-[#2b3a4a] font-display tracking-tight leading-snug">
          From Agricultural Residues to Discoverable Materials.
        </p>

        <p className="text-base sm:text-lg text-[#556980] max-w-2xl mx-auto font-sans leading-relaxed">
          An AI-assisted workflow connecting microstructure, material properties, applications and sustainable product engineering.
        </p>

        {/* Clear Primary & Secondary Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <button
            onClick={onStartAnalysis}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-white bg-[#2c4c38] hover:bg-[#223b2c] transition-all shadow-md shadow-[#2c4c38]/15 hover:shadow-lg flex items-center justify-center gap-2.5 group cursor-pointer"
          >
            <Microscope className="w-4 h-4 text-[#a3c9ae] group-hover:scale-110 transition-transform" />
            <span>START ANALYSIS</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={handleLoadDemo}
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-[#243746] bg-white hover:bg-[#f4f7f6] border border-[#d2dce2] transition-all shadow-xs hover:border-[#b0c2cc] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#4f7d96]" />
            <span>LOAD DEMO ANALYSIS</span>
          </button>
        </div>
      </div>

      {/* Visual Workflow Steps (Clean & Minimal) */}
      <div className="mt-20 pt-12 border-t border-[#e2e8e9]">
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#72889e] font-medium">
            Five-Stage Research Continuum
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 items-center">
          {/* Step 1: Residue */}
          <div className="p-4 rounded-xl bg-white border border-[#e2e8e9] text-center shadow-xs">
            <div className="w-8 h-8 mx-auto rounded-lg bg-[#eef3ee] text-[#2d5a37] flex items-center justify-center font-mono text-xs font-bold mb-2">
              01
            </div>
            <div className="font-semibold text-sm text-[#1e2e42] font-display">Residue</div>
            <div className="text-[11px] text-[#72889e] font-sans mt-0.5">Biomass Intake</div>
          </div>

          {/* Step 2: Microstructure */}
          <div className="p-4 rounded-xl bg-white border border-[#e2e8e9] text-center shadow-xs">
            <div className="w-8 h-8 mx-auto rounded-lg bg-[#eef5f8] text-[#34627b] flex items-center justify-center font-mono text-xs font-bold mb-2">
              02
            </div>
            <div className="font-semibold text-sm text-[#1e2e42] font-display">Microstructure</div>
            <div className="text-[11px] text-[#72889e] font-sans mt-0.5">SEM Characterization</div>
          </div>

          {/* Step 3: Material Fingerprint */}
          <div className="p-4 rounded-xl bg-white border border-[#e2e8e9] text-center shadow-xs">
            <div className="w-8 h-8 mx-auto rounded-lg bg-[#f4f1f8] text-[#5e4b7a] flex items-center justify-center font-mono text-xs font-bold mb-2">
              03
            </div>
            <div className="font-semibold text-sm text-[#1e2e42] font-display">Fingerprint</div>
            <div className="text-[11px] text-[#72889e] font-sans mt-0.5">8-Axis Vector</div>
          </div>

          {/* Step 4: Discovery */}
          <div className="p-4 rounded-xl bg-white border border-[#e2e8e9] text-center shadow-xs">
            <div className="w-8 h-8 mx-auto rounded-lg bg-[#eef3f7] text-[#2d5573] flex items-center justify-center font-mono text-xs font-bold mb-2">
              04
            </div>
            <div className="font-semibold text-sm text-[#1e2e42] font-display">Discovery</div>
            <div className="text-[11px] text-[#72889e] font-sans mt-0.5">Similarity & Physics</div>
          </div>

          {/* Step 5: Product */}
          <div className="p-4 rounded-xl bg-white border border-[#e2e8e9] text-center shadow-xs col-span-2 md:col-span-1">
            <div className="w-8 h-8 mx-auto rounded-lg bg-[#faf0ed] text-[#8c4c38] flex items-center justify-center font-mono text-xs font-bold mb-2">
              05
            </div>
            <div className="font-semibold text-sm text-[#1e2e42] font-display">Product</div>
            <div className="text-[11px] text-[#72889e] font-sans mt-0.5">Sustainable 3D Part</div>
          </div>
        </div>
      </div>
    </div>
  );
};
