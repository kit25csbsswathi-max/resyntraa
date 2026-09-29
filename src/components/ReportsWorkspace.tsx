import React, { useState } from 'react';
import { MaterialRecord } from '../types';
import { ReportGenerator } from './ReportGenerator';
import { FileText, Download, Printer, Eye, CheckCircle2 } from 'lucide-react';

interface ReportsWorkspaceProps {
  material: MaterialRecord;
  onBackToOverview: () => void;
}

export const ReportsWorkspace: React.FC<ReportsWorkspaceProps> = ({
  material,
  onBackToOverview,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Workspace Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e8e9] pb-6 no-print">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#475b70] font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#475b70]" />
            <span>Reports Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2e42] font-display mt-1">
            Engineering Characterization Report: {material.name}
          </h1>
          <p className="text-sm text-[#556980] font-sans mt-0.5">
            13-section technical dossier covering cellular morphology, 8-axis digital fingerprint, constitutive estimations, and experimental ASTM validation.
          </p>
        </div>
      </div>

      {/* Embedded Full Printable & Exportable Report */}
      <ReportGenerator
        material={material}
        onBackToOverview={onBackToOverview}
      />
    </div>
  );
};
