import { MaterialFingerprint, MaterialProperties } from '../types';

/**
 * Model-Based Material Property Estimation
 * Estimates engineering properties from microstructural descriptors with explicit uncertainty ranges.
 * Distinguishes theoretical predictions from laboratory measurements.
 */

export function predictPropertiesFromFingerprint(
  fingerprint: MaterialFingerprint
): MaterialProperties {
  const fibreAlignment = fingerprint.fibreAlignment ?? fingerprint.orientation ?? 50;
  const structuralDensity = fingerprint.structuralDensity ?? fingerprint.density ?? 60;
  const compactness = fingerprint.compactness ?? fingerprint.morphology ?? 65;
  const moistureSensitivity = fingerprint.moistureSensitivity ?? (100 - (fingerprint.moistureResistance ?? 50));
  const thermalStability = fingerprint.thermalStability ?? 70;
  const orientationCoherence = fingerprint.orientationCoherence ?? fingerprint.orientation ?? 50;
  const porosity = fingerprint.porosity ?? 30;

  // Fibre alignment and structural density dominate tensile load capacity
  const tensileVal = Math.round(
    (18 + Math.pow(fibreAlignment / 100, 1.8) * 145 + (structuralDensity / 100) * 25) * 10
  ) / 10;
  const tensileSpan = Math.round(tensileVal * 0.18 * 10) / 10;

  // Flexural strength combines compactness and fiber tension
  const flexuralVal = Math.round(
    (24 + (compactness / 100) * 45 + (fibreAlignment / 100) * 58) * 10
  ) / 10;
  const flexuralSpan = Math.round(flexuralVal * 0.16 * 10) / 10;

  // Compressive strength is heavily governed by compactness and inversely by porosity
  const compressiveVal = Math.round(
    (20 + Math.pow(compactness / 100, 1.5) * 65 + (1 - porosity / 100) * 28) * 10
  ) / 10;
  const compressiveSpan = Math.round(compressiveVal * 0.15 * 10) / 10;

  // Elastic modulus (Young's modulus in GPa)
  const modulusVal = Math.round(
    (1.4 + Math.pow(fibreAlignment / 100, 1.6) * 6.8 + (compactness / 100) * 2.2) * 10
  ) / 10;
  const modulusSpan = Math.round(modulusVal * 0.18 * 10) / 10;

  // Density estimate (g/cm³)
  const densityVal = Math.round(
    (0.52 + (structuralDensity / 100) * 0.65 + (1 - porosity / 100) * 0.28) * 100
  ) / 100;
  const densitySpan = 0.08;

  // Thermal stability onset (°C)
  const thermalVal = Math.round(
    215 + (thermalStability / 100) * 75 + (compactness / 100) * 15
  );
  const thermalSpan = 14;

  // 24h moisture absorption (%)
  const moistureVal = Math.round(
    (3.5 + (moistureSensitivity / 100) * 13.5 + (porosity / 100) * 4.2) * 10
  ) / 10;
  const moistureSpan = Math.round(moistureVal * 0.22 * 10) / 10;

  // Confidence calculation based on fingerprint consistency
  const baseConfidence = 85;

  return {
    tensileStrength: {
      value: tensileVal,
      min: Math.max(10, Math.round((tensileVal - tensileSpan) * 10) / 10),
      max: Math.round((tensileVal + tensileSpan) * 10) / 10,
      unit: 'MPa',
      confidence: Math.round(baseConfidence + (orientationCoherence > 60 ? 4 : -3)),
      interpretation:
        fibreAlignment > 60
          ? 'High unidirectional fiber alignment enables efficient axial load transfer.'
          : 'Particulate or isotropic cellular morphology limits tensile transfer; requires matrix resin.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    flexuralStrength: {
      value: flexuralVal,
      min: Math.max(15, Math.round((flexuralVal - flexuralSpan) * 10) / 10),
      max: Math.round((flexuralVal + flexuralSpan) * 10) / 10,
      unit: 'MPa',
      confidence: Math.round(baseConfidence - 2),
      interpretation:
        flexuralVal > 70
          ? 'Sufficient flexural rigidity for semi-structural architectural panels.'
          : 'Compliant flexural response; suitable for flexible packaging or damped cores.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    compressiveStrength: {
      value: compressiveVal,
      min: Math.max(12, Math.round((compressiveVal - compressiveSpan) * 10) / 10),
      max: Math.round((compressiveVal + compressiveSpan) * 10) / 10,
      unit: 'MPa',
      confidence: Math.round(baseConfidence + (compactness > 70 ? 5 : -4)),
      interpretation:
        compressiveVal > 60
          ? 'Strong compressive resistance derived from thick-walled cellular packing.'
          : 'Open-pore structure compresses progressively, absorbing impact energy.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    elasticModulus: {
      value: modulusVal,
      min: Math.max(0.8, Math.round((modulusVal - modulusSpan) * 10) / 10),
      max: Math.round((modulusVal + modulusSpan) * 10) / 10,
      unit: 'GPa',
      confidence: Math.round(baseConfidence - 1),
      interpretation:
        modulusVal > 5.0
          ? 'High-modulus stiffness matching commercial bio-composites.'
          : 'Low-modulus elasticity providing flexible shock absorption.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    density: {
      value: densityVal,
      min: Math.round((densityVal - densitySpan) * 100) / 100,
      max: Math.round((densityVal + densitySpan) * 100) / 100,
      unit: 'g/cm³',
      confidence: 91,
      interpretation:
        densityVal < 0.8
          ? 'Ultralight cellular bulk density; floats on water and insulates thermal flow.'
          : 'Compact consolidated density comparable to engineered fiberboards.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    bulkDensity: {
      value: densityVal,
      min: Math.round((densityVal - densitySpan) * 100) / 100,
      max: Math.round((densityVal + densitySpan) * 100) / 100,
      unit: 'g/cm³',
      confidence: 91,
      interpretation:
        densityVal < 0.8
          ? 'Ultralight cellular bulk density; floats on water and insulates thermal flow.'
          : 'Compact consolidated density comparable to engineered fiberboards.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    thermalStabilityOnset: {
      value: thermalVal,
      min: thermalVal - thermalSpan,
      max: thermalVal + thermalSpan,
      unit: '°C',
      confidence: 88,
      interpretation: `Thermal degradation begins around ${thermalVal}°C. Safe for standard thermoplastic compounding below ${thermalVal - 30}°C.`,
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    thermalStability: {
      value: thermalVal,
      min: thermalVal - thermalSpan,
      max: thermalVal + thermalSpan,
      unit: '°C',
      confidence: 88,
      interpretation: `Thermal degradation begins around ${thermalVal}°C. Safe for standard thermoplastic compounding below ${thermalVal - 30}°C.`,
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    moistureAbsorption24h: {
      value: moistureVal,
      min: Math.max(1.5, Math.round((moistureVal - moistureSpan) * 10) / 10),
      max: Math.round((moistureVal + moistureSpan) * 10) / 10,
      unit: '%',
      confidence: 84,
      interpretation:
        moistureVal < 7
          ? 'Naturally low moisture affinity; hydrophobic cuticles or dense lignin block water ingress.'
          : 'Moderate hygroscopicity; bio-based hydrophobic silane coating recommended.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    moistureResistance: {
      value: Math.max(10, Math.min(95, Math.round(100 - moistureVal * 4))),
      unit: 'index',
      confidence: 84,
      interpretation:
        moistureVal < 7
          ? 'Naturally low moisture affinity; hydrophobic cuticles or dense lignin block water ingress.'
          : 'Moderate hygroscopicity; bio-based hydrophobic silane coating recommended.',
      validationStatus: 'MODEL_BASED_ESTIMATE',
    },
    structuralSuitability: 'Excellent for sustainable composite development and architectural barrier applications.',
  };
}
