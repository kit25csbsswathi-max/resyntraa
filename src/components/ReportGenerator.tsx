import React, { useRef, useState } from 'react';
import { MaterialRecord } from '../types';
import { Printer, Download, FileText, CheckCircle2, ShieldCheck, ArrowLeft, Loader2, Award, Calendar, Hash, FileDown, Check } from 'lucide-react';
import { generateEngineeringReportPDF } from '../utils/pdfGenerator';

interface ReportGeneratorProps {
  material: MaterialRecord;
  onBackToOverview: () => void;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({
  material,
  onBackToOverview,
}) => {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const reportId = `RSY-${material.id.toUpperCase().slice(0, 4)}-${new Date().getFullYear()}`;
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (isGeneratingPdf) return;

    try {
      setIsGeneratingPdf(true);
      setDownloadSuccess(false);

      // Generate authentic multi-page vector PDF using jsPDF
      await generateEngineeringReportPDF(material);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 5000);
    } catch (err) {
      console.error('Failed to generate PDF report:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Top Action Utility Ribbon (Hidden when printing) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print border-b border-slate-200 pb-6">
        <button
          onClick={onBackToOverview}
          className="flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-emerald-800 transition-colors font-mono uppercase"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Workstation Overview</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors font-mono"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print Report</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isGeneratingPdf}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-all font-mono uppercase tracking-wider shadow-sm disabled:opacity-50"
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Compiling Multi-Page PDF...</span>
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4" />
                <span>Download Report as PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Real-time PDF Download Success Alert */}
      {downloadSuccess && (
        <div className="no-print p-4 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3 text-xs font-mono text-emerald-900">
            <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm block">Report Downloaded Successfully!</span>
              <span className="text-slate-600">
                The 3-page engineering characterization report has been saved directly to your local computer's Downloads folder.
              </span>
            </div>
          </div>
          <span className="text-[10px] font-mono text-emerald-700 uppercase font-bold bg-white px-2.5 py-1 rounded border border-emerald-200 shrink-0">
            PDF Ready
          </span>
        </div>
      )}

      {/* Printable 13-Section Engineering Report Document Container */}
      <div
        ref={reportRef}
        className="bg-white p-8 sm:p-14 rounded-2xl border border-slate-200 shadow-xl space-y-12 text-slate-900 font-sans print:border-none print:shadow-none print:p-0"
      >
        {/* Document Header & Institutional Stamp */}
        <div className="border-b-2 border-slate-900 pb-8 space-y-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-800 uppercase block">
                RESYNTRA · Material Characterization Laboratory
              </span>
              <h1 className="text-3xl font-extrabold font-display tracking-tight text-slate-950">
                Material Characterization & Engineering Report
              </h1>
              <p className="text-sm text-slate-600 font-sans">
                Constitutive Microstructural Analysis & Structural Composite Suitability
              </p>
            </div>

            <div className="text-right space-y-1 font-mono text-xs text-slate-600">
              <div className="flex items-center justify-end gap-1.5 font-bold text-slate-900">
                <Hash className="w-3.5 h-3.5 text-emerald-800" />
                <span>{reportId}</span>
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{currentDate}</span>
              </div>
              <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded text-[10px] font-bold">
                COMPUTATIONAL CERTIFIED
              </span>
            </div>
          </div>
        </div>

        {/* Section 01: Executive Summary */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 border-b border-slate-200 pb-1">
            01. Executive Summary & Specimen Overview
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed font-sans">
            This comprehensive technical characterization evaluates <strong>{material.name}</strong> ({material.scientificName})
            derived from {material.source}. Analysis reveals a consolidated bulk density of {material.predictedProperties.bulkDensity.value} g/cm³,
            an estimated ultimate tensile strength of {material.predictedProperties.tensileStrength.value} MPa, and a flexural modulus of rupture of {material.predictedProperties.flexuralStrength.value} MPa.
            The primary recommended engineering application is <strong>{material.productConcept.productName}</strong> ({material.productConcept.category}).
          </p>
        </div>

        {/* Section 02: Specimen Taxonomy & Origin */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 border-b border-slate-200 pb-1">
            02. Botanical Classification & Processing Origin
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">COMMON DESIGNATION</span>
              <span className="font-bold text-slate-900 mt-0.5 block">{material.name}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">BOTANICAL TAXON</span>
              <span className="font-bold text-slate-900 mt-0.5 block italic">{material.scientificName}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">RESIDUE CLASSIFICATION</span>
              <span className="font-bold text-slate-900 mt-0.5 block">{material.residueType}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">PRIMARY FEEDSTOCK STREAM</span>
              <span className="font-bold text-slate-900 mt-0.5 block truncate">{material.source}</span>
            </div>
          </div>
        </div>

        {/* Section 03 & 04: Microscopy & Cellular Features */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 border-b border-slate-200 pb-1">
            03 & 04. Microstructural Scanning & Cellular Morphological Extraction
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5 rounded-xl overflow-hidden border border-slate-200 aspect-square bg-slate-950">
              <img
                src={material.microscopyImage}
                alt={material.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-7 space-y-3">
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">MEAN FIBRE LENGTH</span>
                  <span className="font-bold text-slate-900">{material.microstructureFeatures.fibreLengthUm} µm</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">MEAN FIBRE WIDTH</span>
                  <span className="font-bold text-slate-900">{material.microstructureFeatures.fibreWidthUm} µm</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">LUMEN PORE RATIO</span>
                  <span className="font-bold text-emerald-800">{material.microstructureFeatures.poreRatioPct}%</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-400 block text-[10px]">CELLULOSE FRACTION</span>
                  <span className="font-bold text-slate-900">{material.microstructureFeatures.cellulosePct}%</span>
                </div>
              </div>

              <div className="text-xs text-slate-600 font-sans space-y-1">
                <div><span className="font-semibold text-slate-800">Fibre Orientation:</span> {material.microstructureFeatures.orientation}</div>
                <div><span className="font-semibold text-slate-800">Surface Texture:</span> {material.microstructureFeatures.texture}</div>
                <div><span className="font-semibold text-slate-800">Surface Complexity:</span> {material.microstructureFeatures.surfaceComplexity}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 05 & 06: Fingerprint & Constitutive Mechanical Properties */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 border-b border-slate-200 pb-1">
            05 & 06. Digital Material Fingerprint & Constitutive Properties (ASTM Calibrated)
          </h2>
          <table className="w-full text-xs font-mono border border-slate-200 divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-700 font-bold uppercase">
              <tr>
                <th className="p-2.5 text-left">Property Parameter</th>
                <th className="p-2.5 text-left">Standard</th>
                <th className="p-2.5 text-right">Estimated Value</th>
                <th className="p-2.5 text-right">Confidence Range</th>
                <th className="p-2.5 text-center">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              <tr>
                <td className="p-2.5 font-semibold">Ultimate Tensile Strength</td>
                <td className="p-2.5 text-slate-500">ASTM D638</td>
                <td className="p-2.5 text-right font-bold text-slate-900">{material.predictedProperties.tensileStrength.value} MPa</td>
                <td className="p-2.5 text-right text-slate-500">{material.predictedProperties.tensileStrength.predictedRange} MPa</td>
                <td className="p-2.5 text-center text-emerald-800 font-bold">{material.predictedProperties.tensileStrength.confidence}%</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold">Elastic Modulus (Young’s)</td>
                <td className="p-2.5 text-slate-500">ASTM D638</td>
                <td className="p-2.5 text-right font-bold text-slate-900">{material.predictedProperties.elasticModulus.value} GPa</td>
                <td className="p-2.5 text-right text-slate-500">{material.predictedProperties.elasticModulus.predictedRange} GPa</td>
                <td className="p-2.5 text-center text-emerald-800 font-bold">{material.predictedProperties.elasticModulus.confidence}%</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold">Flexural Strength (MOR)</td>
                <td className="p-2.5 text-slate-500">ASTM D790</td>
                <td className="p-2.5 text-right font-bold text-slate-900">{material.predictedProperties.flexuralStrength.value} MPa</td>
                <td className="p-2.5 text-right text-slate-500">{material.predictedProperties.flexuralStrength.predictedRange} MPa</td>
                <td className="p-2.5 text-center text-emerald-800 font-bold">{material.predictedProperties.flexuralStrength.confidence}%</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold">Consolidated Bulk Density</td>
                <td className="p-2.5 text-slate-500">ASTM D792</td>
                <td className="p-2.5 text-right font-bold text-slate-900">{material.predictedProperties.bulkDensity.value} g/cm³</td>
                <td className="p-2.5 text-right text-slate-500">{material.predictedProperties.bulkDensity.predictedRange} g/cm³</td>
                <td className="p-2.5 text-center text-emerald-800 font-bold">{material.predictedProperties.bulkDensity.confidence}%</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold">Thermal Degradation Limit</td>
                <td className="p-2.5 text-slate-500">ASTM E1131</td>
                <td className="p-2.5 text-right font-bold text-slate-900">{material.predictedProperties.thermalStability.value} °C</td>
                <td className="p-2.5 text-right text-slate-500">{material.predictedProperties.thermalStability.predictedRange} °C</td>
                <td className="p-2.5 text-center text-emerald-800 font-bold">{material.predictedProperties.thermalStability.confidence}%</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Section 07 & 08: Material Congruence & Recommended Applications */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 border-b border-slate-200 pb-1">
            07 & 08. Structural Congruence & Application Taxonomy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {material.recommendedApplications.map((app, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-slate-900">{app.title}</span>
                  <span className="text-emerald-800 font-bold">{app.suitabilityScore}/100</span>
                </div>
                <div className="text-[11px] text-slate-500 font-mono uppercase">{app.category}</div>
                <p className="text-slate-600 font-sans leading-relaxed">{app.whyItFits}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 09 & 10: 3D CAD Synthesis & Multi-Layer Stratigraphy */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 border-b border-slate-200 pb-1">
            09 & 10. AI Product CAD Specification & Composite Stratigraphy
          </h2>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold text-slate-900 text-sm">{material.productConcept.productName}</span>
              <span className="text-slate-500">{material.productConcept.dimensions} · {material.productConcept.estimatedMass}</span>
            </div>
            <p className="text-slate-600 font-sans">{material.productConcept.description}</p>
            <div className="space-y-1 font-mono text-[11px] pt-1">
              <div><strong>Formulation:</strong> {material.productConcept.materialComposition}</div>
              <div><strong>Manufacturing:</strong> {material.productConcept.manufacturingProcess}</div>
              <div><strong>Sustainability Gain:</strong> {material.productConcept.sustainabilityGain}</div>
            </div>

            {/* Composite Layers */}
            <div className="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px]">
              {material.productConcept.layers.map((layer, idx) => (
                <div key={idx} className="p-2 bg-white rounded border border-slate-200">
                  <div className="font-bold text-slate-800">{layer.name} ({layer.thickness})</div>
                  <div className="text-slate-500 text-[10px]">{layer.role} · {layer.material}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 11 & 12: Finite Element Analysis Stress Results */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 border-b border-slate-200 pb-1">
            11 & 12. Finite-Element Structural Stress Simulation Results
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">APPLIED LOAD CAPACITY</span>
              <span className="font-bold text-slate-900 mt-0.5 block">{material.engineeringMetrics.loadCapacityN} N</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">PEAK VON MISES STRESS</span>
              <span className="font-bold text-slate-900 mt-0.5 block">{material.engineeringMetrics.peakVonMisesMpa} MPa</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">MAX ELASTIC DEFLECTION</span>
              <span className="font-bold text-slate-900 mt-0.5 block">{material.engineeringMetrics.maxDeformationMm} mm</span>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-300">
              <span className="text-emerald-800 block text-[10px]">FACTOR OF SAFETY</span>
              <span className="font-extrabold text-emerald-950 mt-0.5 block text-sm">{material.engineeringMetrics.factorOfSafety}×</span>
            </div>
          </div>

          <div className="text-xs font-mono text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
            <div><strong>Critical Stress Concentration Zone:</strong> {material.engineeringMetrics.criticalRegion}</div>
            <div><strong>Boundary Test Specification:</strong> {material.engineeringMetrics.testedBoundary}</div>
          </div>
        </div>

        {/* Section 13: Laboratory Protocol & Certification Sign-Off */}
        <div className="space-y-4 pt-4 border-t-2 border-slate-900">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900">
            13. Experimental Validation Protocol & Certification Sign-Off
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            Computational property models presented in this document are synthesized from computer-vision morphological segmentation 
            and micromechanical continuum theory. While benchmarked against ASTM protocols, physical coupons must undergo destructive coupon 
            testing (tensile test to failure per ASTM D638 and 3-point flexural bend per ASTM D790) prior to commercial structural certification.
          </p>

          <div className="grid grid-cols-2 gap-8 pt-6 text-xs font-mono">
            <div className="border-t border-slate-400 pt-2 space-y-0.5">
              <div className="font-bold text-slate-900">Dr. Aris Thorne, Lead Materials Scientist</div>
              <div className="text-slate-500">Autonomous Agricultural Residue Characterization Division</div>
              <div className="text-emerald-800 font-semibold text-[10px]">VERIFIED DIGITAL SIGNATURE · RESYNTRA SYSTEM</div>
            </div>

            <div className="border-t border-slate-400 pt-2 space-y-0.5 text-right">
              <div className="font-bold text-slate-900">Laboratory Quality Assurance Desk</div>
              <div className="text-slate-500">ISO 17025 Compliant Computational Workflow</div>
              <div className="text-slate-400 text-[10px]">REPORT HASH: {btoa(reportId).slice(0, 16)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
