import { GeometryType, LoadCaseType, MaterialProperties, MechanicalResult } from '../types';

/**
 * Model-Based Mechanical Analysis Engine
 * Computes stress distributions, factor of safety, and displacement under basic load cases.
 * Clearly designated as model-based estimation requiring experimental calibration.
 */

export function calculateMechanicalPerformance(
  properties: MaterialProperties,
  loadType: LoadCaseType,
  appliedLoadN: number,
  geometryType: GeometryType
): MechanicalResult {
  const E_GPa = properties.elasticModulus.value; // GPa
  const E_MPa = E_GPa * 1000; // MPa
  const tensileYield_MPa = properties.tensileStrength.value * 0.85;
  const compressiveYield_MPa = (properties.compressiveStrength?.value ?? properties.flexuralStrength.value * 0.75) * 0.9;

  let maxVonMises = 0;
  let maxDisplacement = 0;
  let criticalRegion = '';
  let relevantYield = tensileYield_MPa;
  const stressProfile: number[] = [];

  // Geometry dimensions approximation
  // Panel: L=500mm, W=300mm, t=12mm
  // Container: L=240mm, W=180mm, H=70mm, t=3mm
  // Beam: L=1200mm, H=80mm, B=40mm
  // Acoustic: L=600mm, W=600mm, t=20mm
  // Insulation: L=600mm, W=600mm, t=50mm

  if (loadType === 'bending') {
    relevantYield = properties.flexuralStrength.value * 0.85;

    if (geometryType === 'beam') {
      const L = 1200; // mm
      const b = 40; // mm
      const h = 80; // mm
      const I = (b * Math.pow(h, 3)) / 12; // mm^4
      const yMax = h / 2; // mm
      const M_max = (appliedLoadN * L) / 4; // N*mm
      maxVonMises = (M_max * yMax) / I;
      maxDisplacement = (appliedLoadN * Math.pow(L, 3)) / (48 * E_MPa * I);
      criticalRegion = 'Bottom tension flange at mid-span directly beneath load point';
    } else {
      // Plate bending
      const L = 500;
      const b = 300;
      const t = geometryType === 'insulation' ? 30 : 12;
      const I = (b * Math.pow(t, 3)) / 12;
      const M_max = (appliedLoadN * L) / 4;
      maxVonMises = (M_max * (t / 2)) / I;
      maxDisplacement = (appliedLoadN * Math.pow(L, 3)) / (48 * E_MPa * I);
      criticalRegion = 'Central bottom surface tension zone under three-point bending';
    }

    // Stress profile across length (parabolic from 0 to 1 to 0)
    for (let i = 0; i <= 10; i++) {
      const pos = i / 10;
      const factor = 1 - Math.abs(2 * pos - 1);
      stressProfile.push(Math.round(factor * 100) / 100);
    }
  } else if (loadType === 'compression') {
    relevantYield = compressiveYield_MPa;
    const areaMm2 = geometryType === 'beam' ? 40 * 80 : 300 * 12;
    maxVonMises = appliedLoadN / areaMm2;
    const lengthMm = geometryType === 'beam' ? 1200 : 500;
    maxDisplacement = (appliedLoadN * lengthMm) / (areaMm2 * E_MPa);
    criticalRegion = 'Upper contact platen boundary and lateral expansion buckling zone';

    for (let i = 0; i <= 10; i++) {
      stressProfile.push(0.85 + Math.sin((i / 10) * Math.PI) * 0.15);
    }
  } else if (loadType === 'tensile') {
    relevantYield = tensileYield_MPa;
    const areaMm2 = geometryType === 'beam' ? 40 * 40 : 200 * 8;
    maxVonMises = appliedLoadN / areaMm2;
    const lengthMm = 600;
    maxDisplacement = (appliedLoadN * lengthMm) / (areaMm2 * E_MPa);
    criticalRegion = 'Grip gauge transition fillet radius (stress concentration Kt ≈ 1.35)';

    for (let i = 0; i <= 10; i++) {
      stressProfile.push(0.95);
    }
  } else {
    // Distributed load (pressure on panel/container)
    relevantYield = properties.flexuralStrength.value * 0.85;
    const areaMm2 = 500 * 300;
    const pressureMPa = appliedLoadN / areaMm2;
    const t = 10;
    maxVonMises = (0.75 * pressureMPa * Math.pow(300 / t, 2));
    maxDisplacement = (0.0138 * pressureMPa * Math.pow(300, 4)) / (E_MPa * Math.pow(t, 3));
    criticalRegion = 'Underside geometric center and perimeter clamped edge fillets';

    for (let i = 0; i <= 10; i++) {
      const pos = i / 10;
      const factor = Math.sin(pos * Math.PI);
      stressProfile.push(Math.round(factor * 100) / 100);
    }
  }

  // Factor of safety calculation
  const factorOfSafety =
    maxVonMises > 0 ? Math.round((relevantYield / maxVonMises) * 100) / 100 : 99.0;

  let failureRisk: 'Low' | 'Moderate' | 'Elevated' = 'Low';
  if (factorOfSafety < 1.3) {
    failureRisk = 'Elevated';
  } else if (factorOfSafety < 2.2) {
    failureRisk = 'Moderate';
  }

  return {
    appliedLoadN,
    loadType,
    maxVonMisesMpa: Math.round(maxVonMises * 10) / 10,
    yieldStrengthMpa: Math.round(relevantYield * 10) / 10,
    maxDisplacementMm: Math.round(maxDisplacement * 100) / 100,
    factorOfSafety,
    failureRisk,
    criticalRegion,
    stressDistributionGradient: stressProfile,
    assumptions: [
      'Isotropic continuum elasticity approximation for consolidated bio-composite matrix',
      'Euler-Bernoulli linear small-deflection beam & Kirchhoff thin-plate theory',
      'No interlaminar shear delamination under quasi-static monotonic loading',
      'Ambient lab conditions (23°C, 50% relative humidity, equilibrium moisture)',
    ],
    confidencePct: Math.round(properties.elasticModulus.confidence * 0.95),
  };
}
