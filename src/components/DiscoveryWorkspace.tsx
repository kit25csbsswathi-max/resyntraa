import React, { useState } from 'react';
import { MaterialRecord } from '../types';
import { MaterialFingerprint } from './MaterialFingerprint';
import { PropertyEstimator } from './PropertyEstimator';
import { SimilaritySearch } from './SimilaritySearch';
import { Compass, Gauge, Layers, ArrowRight } from 'lucide-react';

interface DiscoveryWorkspaceProps {
  material: MaterialRecord;
  onSelectSimilar: (m: MaterialRecord) => void;
  onProceedToApplications: () => void;
}

export const DiscoveryWorkspace: React.FC<DiscoveryWorkspaceProps> = ({
  material,
  onSelectSimilar,
  onProceedToApplications,
}) => {
  const [activeTab, setActiveTab] = useState<'fingerprint-properties' | 'similarity'>('fingerprint-properties');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Workspace Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e8e9] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#5e4b7a] font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5e4b7a]" />
            <span>Material Discovery Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2e42] font-display mt-1">
            Material Fingerprint & Structural Discovery: {material.name}
          </h1>
          <p className="text-sm text-[#556980] font-sans mt-0.5">
            Identify what kind of material you discovered: 8-axis digital signature, constitutive mechanical estimations, and similarity vector mapping.
          </p>
        </div>

        {/* Workspace Mode Toggle */}
        <div className="flex items-center p-1 bg-[#f0f4f7] rounded-xl border border-[#d2dce2] self-start md:self-auto">
          <button
            onClick={() => setActiveTab('fingerprint-properties')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'fingerprint-properties'
                ? 'bg-white text-[#1e2e42] shadow-xs font-semibold'
                : 'text-[#556980] hover:text-[#1e2e42]'
            }`}
          >
            <Gauge className="w-3.5 h-3.5 text-[#5e4b7a]" />
            <span>Fingerprint & Properties</span>
          </button>
          <button
            onClick={() => setActiveTab('similarity')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === 'similarity'
                ? 'bg-white text-[#1e2e42] shadow-xs font-semibold'
                : 'text-[#556980] hover:text-[#1e2e42]'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-[#2d5573]" />
            <span>Similarity Search & Landscape</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Content */}
      {activeTab === 'fingerprint-properties' ? (
        <div className="space-y-12">
          {/* Fingerprint Organic Scientific Visualizer */}
          <MaterialFingerprint
            material={material}
            onProceed={() => setActiveTab('similarity')}
          />

          {/* Dedicated Property Estimator with Confidence Intervals */}
          <div className="pt-8 border-t border-[#e2e8e9]">
            <PropertyEstimator
              material={material}
              onProceed={() => setActiveTab('similarity')}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <SimilaritySearch
            material={material}
            onSelectSimilar={onSelectSimilar}
            onProceed={onProceedToApplications}
          />
        </div>
      )}
    </div>
  );
};
