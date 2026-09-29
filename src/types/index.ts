export type StageType = 
  | 'overview'
  | 'analyze'
  | 'discovery'
  | 'applications'
  | 'product-studio'
  | '3dlab'
  | 'mechanics'
  | 'reports'
  // Backward compatibility alias stages
  | 'upload'
  | 'microstructure'
  | 'fingerprint'
  | 'properties'
  | 'design'
  | 'report';

export interface ImageQualityMetrics {
  resolution: string;
  pixelWidth: number;
  pixelHeight: number;
  contrastRatio: number;
  signalToNoise: number;
  focusSharpness: number;
  illuminationUniformity: number;
  edgeDensity: number;
  verdict: 'Optimal' | 'Acceptable' | 'Marginal' | 'Pass' | 'Borderline';
}

export interface ExtractedImageFeatures {
  meanLuminance: number;
  contrast?: number;
  estimatedPorosity?: number;
  fiberOrientationDeg?: number;
  dominantAnisotropy?: number;
  edgeDensityRatio?: number;
  poreCountEstimate?: number;
  variance?: number;
  edgeGradientMean?: number;
  detectedVoidFractionPct?: number;
  dominantOrientationAngleDeg?: number;
  orientationAnisotropy?: number;
  textureEntropy?: number;
  histogramBins?: number[];
}

export type GeometryType = 'tray' | 'panel' | 'container' | 'board' | 'beam' | 'insulation';
export type LoadCaseType = 'bending' | 'compression' | 'tensile' | 'distributed';

export interface MechanicalResult {
  maxStressMpa?: number;
  peakVonMisesMpa?: number;
  displacementMm?: number;
  maxDeformationMm?: number;
  factorOfSafety: number;
  safetyMarginPct?: number;
  isSafe?: boolean;
  criticalRegion: string;
  stressDistribution?: number[];
  recommendation?: string;
  appliedLoadN?: number;
  [key: string]: any;
}

export type MaterialFingerprint = MaterialFingerprintData;
export type MaterialProperties = PredictedPropertiesData;
export type ProductDesignSpec = RealWorldProductConcept;
export type SimilarityMatch = SimilarMaterialMatch;

export interface ReferenceResidue {
  id: string;
  name: string;
  scientificName?: string;
  category: string;
  referenceImage: string;
  scaleBarUm?: number;
  detectorInfo?: string;
  magnification?: string;
  fingerprint: any;
  properties: any;
  suitableApplications: any[];
  microstructureFeatures?: any;
  [key: string]: any;
}

export interface MicrostructureFeatureData {
  fibreLengthUm: number;
  fibreWidthUm: number;
  poreRatioPct: number;
  orientation: string;
  texture: string;
  surfaceComplexity: string;
  cellulosePct: number;
  ligninPct: number;
  silicaAshPct: number;
  keyRegions: {
    id: string;
    label: string;
    x: number; // percentage 0-100
    y: number; // percentage 0-100
    category: 'fibre' | 'pore' | 'boundary' | 'orientation' | 'matrix';
    description: string;
  }[];
}

export interface MaterialFingerprintData {
  morphology: number; // 0 - 100
  texture: number; // 0 - 100
  porosity: number; // 0 - 100
  orientation: number; // 0 - 100
  density: number; // 0 - 100
  structuralComplexity: number; // 0 - 100
  thermalStability: number; // 0 - 100
  moistureResistance: number; // 0 - 100
  structuralDensity?: number;
  fibreAlignment?: number;
  textureRoughness?: number;
  orientationCoherence?: number;
  compactness?: number;
  surfaceComplexity?: number;
  moistureSensitivity?: number;
  [key: string]: any;
}

export interface PropertyMetric {
  value: number;
  unit: string;
  predictedRange?: string;
  confidence: number;
  interpretation: string;
  status?: 'Computational Model' | 'Predicted Estimate';
  validationStatus?: string;
  min?: number;
  max?: number;
}

export interface PredictedPropertiesData {
  tensileStrength: PropertyMetric;
  elasticModulus: PropertyMetric;
  bulkDensity: PropertyMetric;
  thermalStability: PropertyMetric;
  moistureResistance: PropertyMetric;
  flexuralStrength: PropertyMetric;
  compressiveStrength?: PropertyMetric;
  density?: PropertyMetric;
  moistureAbsorption24h?: PropertyMetric;
  structuralSuitability: string;
  [key: string]: any;
}

export interface SimilarMaterialMatch {
  materialId: string;
  name?: string;
  materialName?: string;
  similarityPct: number;
  similarityScore?: number;
  distance: number;
  rationale: string;
  vectorCoord: [number, number]; // x, y for 2D material space map
  [key: string]: any;
}

export interface ProductStructureLayer {
  name: string;
  role: string;
  material: string;
  thickness: string;
  colorHex: string;
}

export interface RealWorldProductConcept {
  productName: string;
  category: string;
  geometryType: 'tray' | 'panel' | 'container' | 'board' | 'beam';
  description: string;
  materialComposition: string;
  dimensions: string;
  estimatedMass: string;
  manufacturingProcess: string;
  sustainabilityGain: string;
  layers: ProductStructureLayer[];
  productImage?: string;
}

export interface EngineeringValidationMetrics {
  loadCapacityN: number;
  peakVonMisesMpa: number;
  maxDeformationMm: number;
  factorOfSafety: number;
  criticalRegion: string;
  testedBoundary: string;
  stressDistributionGradient: number[];
}

export interface MaterialRecord {
  id: string;
  name: string;
  scientificName: string;
  residueType: string;
  source: string;
  rawImage: string;
  microscopyImage: string;
  productImage?: string;
  scaleBarUm: number;
  magnification: string;
  detectorInfo: string;
  summary: string;
  microstructureFeatures: MicrostructureFeatureData;
  fingerprint: MaterialFingerprintData;
  predictedProperties: PredictedPropertiesData;
  similarMaterials: SimilarMaterialMatch[];
  recommendedApplications: {
    title: string;
    category: string;
    whyItFits: string;
    suitabilityScore: number;
  }[];
  productConcept: RealWorldProductConcept;
  engineeringMetrics: EngineeringValidationMetrics;
}
