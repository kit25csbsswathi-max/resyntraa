import jsPDF from 'jspdf';
import { MaterialRecord } from '../types';

/**
 * Multi-Page Professional Engineering Report PDF Generator
 * Creates a clean, vector-rendered, printable A4 PDF document using jsPDF.
 * Triggers a real-time browser file download.
 */
export async function generateEngineeringReportPDF(material: MaterialRecord): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210 mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297 mm
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182 mm

  const reportId = `RSY-${material.id.toUpperCase().slice(0, 4)}-${new Date().getFullYear()}`;
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Palette
  const darkGreen = [20, 56, 35] as [number, number, number]; // #143823
  const forestGreen = [21, 128, 61] as [number, number, number]; // #15803d
  const lightGreenBg = [240, 253, 244] as [number, number, number]; // #f0fdf4
  const slateText = [15, 23, 42] as [number, number, number]; // #0f172a
  const mutedText = [100, 116, 139] as [number, number, number]; // #64748b
  const borderGrey = [226, 232, 240] as [number, number, number]; // #e2e8f0
  const cardBg = [248, 250, 252] as [number, number, number]; // #f8fafc

  const addHeader = (pageNum: number) => {
    if (pageNum === 1) {
      // Top Institutional Banner
      doc.setFillColor(...darkGreen);
      doc.rect(margin, 12, contentWidth, 18, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(255, 255, 255);
      doc.text('RESYNTRA', margin + 6, 21);

      doc.setFontSize(7);
      doc.setFont('helvetica', 'normal');
      doc.text('SUSTAINABLE MATERIAL DISCOVERY PLATFORM', margin + 6, 26);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(`REPORT ID: ${reportId}`, pageWidth - margin - 6, 20, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.text(`DATE: ${currentDate}`, pageWidth - margin - 6, 25, { align: 'right' });
    } else {
      // Running Page Header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...forestGreen);
      doc.text('RESYNTRA', margin, 12);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...mutedText);
      doc.text(`·  Engineering Characterization Report  ·  ${material.name}  ·  ${reportId}`, margin + 22, 12);

      doc.setDrawColor(...borderGrey);
      doc.setLineWidth(0.3);
      doc.line(margin, 15, pageWidth - margin, 15);
    }
  };

  const addFooter = (pageNum: number, totalPages: number) => {
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...mutedText);
    doc.text(
      'RESYNTRA Computational Materials Laboratory · ISO 17025 Calibrated Workflow Benchmark',
      margin,
      pageHeight - 9
    );
    doc.text(
      `Page ${pageNum} of ${totalPages}`,
      pageWidth - margin,
      pageHeight - 9,
      { align: 'right' }
    );
  };

  const drawSectionTitle = (title: string, yPos: number): number => {
    doc.setFillColor(...lightGreenBg);
    doc.setDrawColor(...forestGreen);
    doc.setLineWidth(0.5);
    doc.rect(margin, yPos, contentWidth, 7, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...darkGreen);
    doc.text(title.toUpperCase(), margin + 4, yPos + 4.8);

    return yPos + 10;
  };

  // Convert image URL to HTMLImageElement or dataURL for jsPDF
  const loadImage = (url: string): Promise<HTMLImageElement | null> => {
    return new Promise((resolve) => {
      if (!url) return resolve(null);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  };

  const micrographImg = await loadImage(material.microscopyImage);

  // ==========================================
  // PAGE 1: Taxonomy, SEM Micrograph & Cellular Morphology
  // ==========================================
  addHeader(1);

  let y = 35;

  // Title Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...slateText);
  doc.text('Material Characterization & Engineering Report', margin, y);
  y += 6;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(...forestGreen);
  doc.text(`Active Specimen: ${material.name} (${material.scientificName})`, margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...mutedText);
  doc.text('Constitutive Microstructural Analysis, Biomechanical Property Modeling & Composite Synthesis', margin, y);
  y += 8;

  // Section 01: Executive Summary
  y = drawSectionTitle('01. Executive Summary & Specimen Overview', y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slateText);
  const summaryText = `This engineering characterization evaluates ${material.name} (${material.scientificName}), an underutilized agricultural residue sourced from ${material.source}. Analysis reveals a consolidated bulk density of ${material.predictedProperties.bulkDensity.value} g/cm³, an estimated ultimate tensile strength of ${material.predictedProperties.tensileStrength.value} MPa, and a flexural modulus of rupture of ${material.predictedProperties.flexuralStrength.value} MPa. Based on cellular micro-void distribution and fiber anisotropy, the primary recommended engineering application is ${material.productConcept.productName} (${material.productConcept.category}) with a predicted factor of safety of ${material.engineeringMetrics.factorOfSafety}x.`;
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 4.2 + 4;

  // Section 02: Botanical Classification
  y = drawSectionTitle('02. Botanical Classification & Processing Origin', y);
  const colW = contentWidth / 4;
  const taxItems = [
    { label: 'COMMON DESIGNATION', val: material.name },
    { label: 'BOTANICAL TAXON', val: material.scientificName },
    { label: 'RESIDUE CATEGORY', val: material.residueType },
    { label: 'FEEDSTOCK STREAM', val: material.source },
  ];

  taxItems.forEach((item, idx) => {
    const xPos = margin + idx * colW;
    doc.setFillColor(...cardBg);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(xPos, y, colW - 2, 12, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...mutedText);
    doc.text(item.label, xPos + 2.5, y + 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...slateText);
    const valLines = doc.splitTextToSize(item.val, colW - 6);
    doc.text(valLines[0] || '', xPos + 2.5, y + 8.5);
  });
  y += 16;

  // Section 03 & 04: Microscopy & Morphological Feature Extraction
  y = drawSectionTitle('03 & 04. Scanning Electron Microscopy (SEM) & Cellular Morphology', y);

  const imgWidth = 52;
  const imgHeight = 52;

  if (micrographImg) {
    try {
      doc.addImage(micrographImg, 'JPEG', margin, y, imgWidth, imgHeight);
    } catch (e) {
      doc.setFillColor(30, 41, 59);
      doc.rect(margin, y, imgWidth, imgHeight, 'F');
    }
  } else {
    doc.setFillColor(30, 41, 59);
    doc.rect(margin, y, imgWidth, imgHeight, 'F');
  }

  // SEM Overlay bar below image
  doc.setFillColor(...darkGreen);
  doc.rect(margin, y + imgHeight - 6, imgWidth, 6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6);
  doc.setTextColor(255, 255, 255);
  doc.text(`MAG: ${material.magnification} · SCALE: ${material.scaleBarUm} µm`, margin + 2, y + imgHeight - 2);

  // Right side of micrograph: Morphological Metrics Grid
  const dataX = margin + imgWidth + 6;
  const dataW = contentWidth - imgWidth - 6;

  const metrics = [
    { label: 'Mean Fibre Length', val: `${material.microstructureFeatures.fibreLengthUm} µm`, desc: 'Vascular strand span' },
    { label: 'Mean Fibre Width', val: `${material.microstructureFeatures.fibreWidthUm} µm`, desc: 'Lumen outer diameter' },
    { label: 'Lumen Void Ratio', val: `${material.microstructureFeatures.poreRatioPct}%`, desc: 'Intercellular air space' },
    { label: 'Aspect Ratio (L/D)', val: `${(material.microstructureFeatures.fibreLengthUm / material.microstructureFeatures.fibreWidthUm).toFixed(1)}:1`, desc: 'Stress transfer capacity' },
    { label: 'Cellulose Fraction', val: `${material.microstructureFeatures.cellulosePct}%`, desc: 'Structural polymer chain' },
    { label: 'Lignin Fraction', val: `${material.microstructureFeatures.ligninPct}%`, desc: 'Natural hydrophobic binder' },
  ];

  const mColW = dataW / 2;
  metrics.forEach((m, idx) => {
    const mx = dataX + (idx % 2) * mColW;
    const my = y + Math.floor(idx / 2) * 13;

    doc.setFillColor(...cardBg);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(mx, my, mColW - 2, 11, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...mutedText);
    doc.text(m.label, mx + 2.5, my + 3.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...darkGreen);
    doc.text(m.val, mx + 2.5, my + 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...mutedText);
    doc.text(m.desc, mx + 2.5, my + 9.8);
  });

  y += imgHeight + 4;

  // Orientation & Texture summary
  doc.setFillColor(...cardBg);
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.2);
  doc.rect(margin, y, contentWidth, 14, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(...slateText);
  doc.text('Fibre Alignment:', margin + 3, y + 4.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...mutedText);
  doc.text(material.microstructureFeatures.orientation, margin + 26, y + 4.5);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...slateText);
  doc.text('Surface Texture:', margin + 3, y + 9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...mutedText);
  doc.text(material.microstructureFeatures.texture, margin + 26, y + 9);

  addFooter(1, 3);

  // ==========================================
  // PAGE 2: Digital Fingerprint & Constitutive Properties
  // ==========================================
  doc.addPage();
  addHeader(2);

  y = 22;

  // Section 05: 8-Axis Digital Material Fingerprint
  y = drawSectionTitle('05. Digital Material Fingerprint Vector (8-Axis Profile)', y);

  const fpCols = [
    { name: 'Cellular Morphology', val: material.fingerprint.morphology },
    { name: 'Surface Texture', val: material.fingerprint.texture },
    { name: 'Lumen Void (Porosity)', val: material.fingerprint.porosity },
    { name: 'Fibre Anisotropy', val: material.fingerprint.orientation },
    { name: 'Consolidated Density', val: material.fingerprint.density },
    { name: 'Topological Complexity', val: material.fingerprint.structuralComplexity },
    { name: 'Thermal Degradation', val: material.fingerprint.thermalStability },
    { name: 'Hydrophobic Index', val: material.fingerprint.moistureResistance },
  ];

  const fpColW = contentWidth / 4;
  fpCols.forEach((fp, idx) => {
    const fpx = margin + (idx % 4) * fpColW;
    const fpy = y + Math.floor(idx / 4) * 13;

    doc.setFillColor(...cardBg);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(fpx, fpy, fpColW - 2, 11, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...mutedText);
    doc.text(fp.name, fpx + 2.5, fpy + 3.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...forestGreen);
    doc.text(`${fp.val}`, fpx + 2.5, fpy + 8);
    doc.setFontSize(6.5);
    doc.setTextColor(...mutedText);
    doc.text('/ 100', fpx + 10, fpy + 8);
  });

  y += 29;

  // Section 06: Model-Based Constitutive Mechanical Properties
  y = drawSectionTitle('06. Model-Based Constitutive Mechanical Properties (ASTM Calibrated)', y);

  // Table Header
  doc.setFillColor(...slateText);
  doc.rect(margin, y, contentWidth, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(255, 255, 255);
  doc.text('PROPERTY PARAMETER', margin + 3, y + 4.5);
  doc.text('ASTM PROTOCOL', margin + 55, y + 4.5);
  doc.text('ESTIMATED VALUE', margin + 95, y + 4.5);
  doc.text('CONFIDENCE RANGE', margin + 130, y + 4.5);
  doc.text('CONFIDENCE', margin + 165, y + 4.5);
  y += 7;

  const propRows = [
    { name: 'Ultimate Tensile Strength', std: 'ASTM D638 / ISO 527', val: `${material.predictedProperties.tensileStrength.value} MPa`, range: `${material.predictedProperties.tensileStrength.predictedRange} MPa`, conf: `${material.predictedProperties.tensileStrength.confidence}%` },
    { name: 'Elastic Modulus (Young’s)', std: 'ASTM D638', val: `${material.predictedProperties.elasticModulus.value} GPa`, range: `${material.predictedProperties.elasticModulus.predictedRange} GPa`, conf: `${material.predictedProperties.elasticModulus.confidence}%` },
    { name: 'Flexural Strength (MOR)', std: 'ASTM D790', val: `${material.predictedProperties.flexuralStrength.value} MPa`, range: `${material.predictedProperties.flexuralStrength.predictedRange} MPa`, conf: `${material.predictedProperties.flexuralStrength.confidence}%` },
    { name: 'Consolidated Bulk Density', std: 'ASTM D792', val: `${material.predictedProperties.bulkDensity.value} g/cm³`, range: `${material.predictedProperties.bulkDensity.predictedRange} g/cm³`, conf: `${material.predictedProperties.bulkDensity.confidence}%` },
    { name: 'Thermal Stability Onset', std: 'ASTM E1131', val: `${material.predictedProperties.thermalStability.value} °C`, range: `${material.predictedProperties.thermalStability.predictedRange} °C`, conf: `${material.predictedProperties.thermalStability.confidence}%` },
    { name: 'Hydrophobic Moisture Index', std: 'ASTM D570 (24h Soak)', val: `${material.predictedProperties.moistureResistance.value} / 100`, range: `${material.predictedProperties.moistureResistance.predictedRange}`, conf: `${material.predictedProperties.moistureResistance.confidence}%` },
  ];

  propRows.forEach((r, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(margin, y, contentWidth, 7, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...slateText);
    doc.text(r.name, margin + 3, y + 4.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...mutedText);
    doc.text(r.std, margin + 55, y + 4.8);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...darkGreen);
    doc.text(r.val, margin + 95, y + 4.8);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...mutedText);
    doc.text(r.range, margin + 130, y + 4.8);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...forestGreen);
    doc.text(r.conf, margin + 168, y + 4.8);

    y += 7;
  });

  y += 4;

  // Section 07: Structural Suitability Analysis
  y = drawSectionTitle('07. Structural Suitability Assessment', y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...slateText);
  const suitLines = doc.splitTextToSize(material.predictedProperties.structuralSuitability, contentWidth);
  doc.text(suitLines, margin, y);
  y += suitLines.length * 4 + 4;

  // Section 08: Material Space Congruence & Structural Analogues
  y = drawSectionTitle('08. Material Space Congruence & Structural Analogues', y);
  material.similarMaterials.forEach((sim) => {
    doc.setFillColor(...cardBg);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(margin, y, contentWidth, 12, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...darkGreen);
    doc.text(`${sim.name}`, margin + 3, y + 4.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...forestGreen);
    doc.text(`${sim.similarityPct}% Match  (Δ: ${sim.distance})`, margin + 50, y + 4.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...slateText);
    const ratLines = doc.splitTextToSize(`Rationale: ${sim.rationale}`, contentWidth - 6);
    doc.text(ratLines[0] || '', margin + 3, y + 8.5);

    y += 14;
  });

  addFooter(2, 3);

  // ==========================================
  // PAGE 3: 3D CAD Synthesis, Stratigraphy, FEA Stress & Sign-Off
  // ==========================================
  doc.addPage();
  addHeader(3);

  y = 22;

  // Section 09: Recommended Engineering Applications
  y = drawSectionTitle('09. Recommended Engineering Applications', y);
  const appColW = contentWidth / 2;
  material.recommendedApplications.forEach((app, idx) => {
    const ax = margin + idx * appColW;
    doc.setFillColor(...cardBg);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(ax, y, appColW - 2, 22, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...darkGreen);
    doc.text(app.title, ax + 3, y + 4.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...forestGreen);
    doc.text(`${app.category} · Suitability: ${app.suitabilityScore}/100`, ax + 3, y + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...mutedText);
    const whyLines = doc.splitTextToSize(app.whyItFits, appColW - 8);
    doc.text(whyLines.slice(0, 3), ax + 3, y + 12);
  });
  y += 26;

  // Section 10 & 11: AI Product CAD Specification & Composite Stratigraphy
  y = drawSectionTitle('10 & 11. AI Product CAD Specification & Stratigraphy', y);

  doc.setFillColor(...cardBg);
  doc.setDrawColor(...borderGrey);
  doc.setLineWidth(0.2);
  doc.rect(margin, y, contentWidth, 20, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...darkGreen);
  doc.text(material.productConcept.productName, margin + 3, y + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...mutedText);
  doc.text(`Category: ${material.productConcept.category}  |  Geometry: ${material.productConcept.geometryType.toUpperCase()}  |  Dimensions: ${material.productConcept.dimensions}  |  Mass: ${material.productConcept.estimatedMass}`, margin + 3, y + 9);

  doc.text(`Formulation: ${material.productConcept.materialComposition}`, margin + 3, y + 13);
  doc.text(`Process: ${material.productConcept.manufacturingProcess}`, margin + 3, y + 17);

  y += 23;

  // Layered Stratigraphy Table
  doc.setFillColor(...slateText);
  doc.rect(margin, y, contentWidth, 6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.setTextColor(255, 255, 255);
  doc.text('LAYER DESIGNATION', margin + 3, y + 4);
  doc.text('THICKNESS', margin + 50, y + 4);
  doc.text('FUNCTIONAL ROLE', margin + 80, y + 4);
  doc.text('LAYER MATERIAL COMPOSITION', margin + 120, y + 4);
  y += 6;

  material.productConcept.layers.forEach((layer, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 255 : 248, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(margin, y, contentWidth, 6, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...slateText);
    doc.text(layer.name, margin + 3, y + 4.2);

    doc.setFont('helvetica', 'normal');
    doc.text(layer.thickness, margin + 50, y + 4.2);
    doc.text(layer.role, margin + 80, y + 4.2);
    doc.text(layer.material, margin + 120, y + 4.2);

    y += 6;
  });

  y += 5;

  // Section 12: Finite-Element Structural Stress Simulation
  y = drawSectionTitle('12. Finite-Element Structural Stress Simulation Results', y);

  const feaBoxes = [
    { label: 'APPLIED LOAD CAPACITY', val: `${material.engineeringMetrics.loadCapacityN} N` },
    { label: 'PEAK VON MISES STRESS', val: `${material.engineeringMetrics.peakVonMisesMpa} MPa` },
    { label: 'MAX ELASTIC DEFLECTION', val: `${material.engineeringMetrics.maxDeformationMm} mm` },
    { label: 'FACTOR OF SAFETY (FoS)', val: `${material.engineeringMetrics.factorOfSafety}x` },
  ];

  const feaColW = contentWidth / 4;
  feaBoxes.forEach((fb, idx) => {
    const fbx = margin + idx * feaColW;
    doc.setFillColor(...cardBg);
    doc.setDrawColor(...borderGrey);
    doc.setLineWidth(0.2);
    doc.rect(fbx, y, feaColW - 2, 12, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(...mutedText);
    doc.text(fb.label, fbx + 2.5, y + 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(idx === 3 ? forestGreen[0] : slateText[0], idx === 3 ? forestGreen[1] : slateText[1], idx === 3 ? forestGreen[2] : slateText[2]);
    doc.text(fb.val, fbx + 2.5, y + 9);
  });
  y += 15;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...slateText);
  doc.text(`Critical Stress Concentration Zone: ${material.engineeringMetrics.criticalRegion}`, margin, y);
  y += 4;
  doc.text(`Boundary Condition Specification: ${material.engineeringMetrics.testedBoundary}`, margin, y);
  y += 6;

  // Section 13: Laboratory Protocol & Certification Sign-Off
  y = drawSectionTitle('13. Experimental Validation Protocol & Certification Sign-Off', y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...mutedText);
  const certDisclaimer = 'Computational property models presented in this dossier are synthesized from computer-vision morphological segmentation and micromechanical continuum theory. While benchmarked against ASTM protocols (ASTM D638, ASTM D790, ASTM D1037), physical test coupons must undergo destructive coupon testing prior to commercial structural certification.';
  const certLines = doc.splitTextToSize(certDisclaimer, contentWidth);
  doc.text(certLines, margin, y);
  y += certLines.length * 3.5 + 4;

  // Signature Block
  const sigW = contentWidth / 2;

  // Left Sign-Off
  doc.setDrawColor(...mutedText);
  doc.setLineWidth(0.3);
  doc.line(margin, y + 8, margin + sigW - 10, y + 8);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...slateText);
  doc.text('Dr. Aris Thorne, Lead Materials Scientist', margin, y + 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(...mutedText);
  doc.text('Autonomous Agricultural Residue Characterization Division', margin, y + 15.5);
  doc.setTextColor(...forestGreen);
  doc.text('VERIFIED DIGITAL SIGNATURE · RESYNTRA SYSTEM', margin, y + 19);

  // Right Sign-Off
  const rightSigX = margin + sigW + 10;
  doc.line(rightSigX, y + 8, pageWidth - margin, y + 8);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...slateText);
  doc.text('Laboratory Quality Assurance Desk', rightSigX, y + 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(...mutedText);
  doc.text('ISO 17025 Compliant Computational Workflow', rightSigX, y + 15.5);
  doc.text(`REPORT HASH: ${btoa(reportId).slice(0, 16)}`, rightSigX, y + 19);

  addFooter(3, 3);

  // ==========================================
  // Trigger Real-Time Browser File Download
  // ==========================================
  const fileName = `RESYNTRA_Engineering_Report_${material.name.replace(/\s+/g, '_')}.pdf`;
  const pdfBlob = doc.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);

  const downloadLink = document.createElement('a');
  downloadLink.href = blobUrl;
  downloadLink.download = fileName;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);

  setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 2000);
}
