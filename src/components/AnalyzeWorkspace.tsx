import React, { useState } from 'react';
import { MaterialRecord, ExtractedImageFeatures, StageType } from '../types';
import { UploadPanel } from './UploadPanel';
import { MicrostructureAnalysis } from './MicrostructureAnalysis';
import { MaterialFingerprint } from './MaterialFingerprint';
import { ArrowRight, Microscope, Layers, Fingerprint } from 'lucide-react';

interface AnalyzeWorkspaceProps {
  activeMaterial: MaterialRecord;
  residueName: string;
  setResidueName: (name: string) => void;
  onImageSelected: (dataUrl: string, name?: string) => void;
  onSelectRegisteredMaterial: (material: MaterialRecord) => void;
  customFeatures: ExtractedImageFeatures | null;
  onProceedToDiscovery: () => void;
}

export const AnalyzeWorkspace: React.FC<AnalyzeWorkspaceProps> = ({
  activeMaterial,
  residueName,
  setResidueName,
  onImageSelected,
  onSelectRegisteredMaterial,
  customFeatures,
  onProceedToDiscovery,
}) => {
  const [activeTab, setActiveTab] = useState<'input' | 'microstructure' | 'fingerprint'>('input');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Workspace Header & Step Navigation */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e8e9] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#34627b] font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34627b]" />
            <span>Material Analysis Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2e42] font-display mt-1">
            Residue Characterization: {activeMaterial.name}
          </h1>
          <p className="text-sm text-[#556980] font-sans mt-0.5">
            Biomass intake, scanning electron microscopy segmentation, cellular feature extraction, and 8-axis digital fingerprinting.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center p-1 bg-[#f0f4f7] rounded-xl border border-[#d2dce2] self-start md:self-auto">
          <button
            onClick={() => setActiveTab('input')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'input'
                ? 'bg-white text-[#1e2e42] shadow-xs font-semibold'
                : 'text-[#556980] hover:text-[#1e2e42]'
            }`}
          >
            <Microscope className="w-3.5 h-3.5 text-[#2d5a37]" />
            <span>01 Intake & Quality</span>
          </button>
          <button
            onClick={() => setActiveTab('microstructure')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'microstructure'
                ? 'bg-white text-[#1e2e42] shadow-xs font-semibold'
                : 'text-[#556980] hover:text-[#1e2e42]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#34627b]" />
            <span>02 Microstructure</span>
          </button>
          <button
            onClick={() => setActiveTab('fingerprint')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'fingerprint'
                ? 'bg-white text-[#1e2e42] shadow-xs font-semibold'
                : 'text-[#556980] hover:text-[#1e2e42]'
            }`}
          >
            <Fingerprint className="w-3.5 h-3.5 text-[#5e4b7a]" />
            <span>03 Fingerprint</span>
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === 'input' && (
        <div className="space-y-6">
          <UploadPanel
            residueName={residueName}
            setResidueName={setResidueName}
            onImageSelected={(url, name) => {
              onImageSelected(url, name);
              setActiveTab('microstructure');
            }}
            onSelectRegisteredMaterial={(m) => {
              onSelectRegisteredMaterial(m);
              setActiveTab('microstructure');
            }}
            activeMaterial={activeMaterial}
          />

          <div className="flex justify-end pt-4">
            <button
              onClick={() => setActiveTab('microstructure')}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#2c4c38] hover:bg-[#223b2c] transition-all cursor-pointer shadow-xs"
            >
              <span>Proceed to Microstructure Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'microstructure' && (
        <div className="space-y-6">
          <MicrostructureAnalysis
            material={activeMaterial}
            features={customFeatures}
            onProceed={() => setActiveTab('fingerprint')}
          />
        </div>
      )}

      {activeTab === 'fingerprint' && (
        <div className="space-y-6">
          <MaterialFingerprint
            material={activeMaterial}
            onProceed={onProceedToDiscovery}
          />
        </div>
      )}
    </div>
  );
};
