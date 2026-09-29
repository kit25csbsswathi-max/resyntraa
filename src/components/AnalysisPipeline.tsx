import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { ImageQualityMetrics, ExtractedImageFeatures, MaterialFingerprint } from '../types';

interface AnalysisPipelineProps {
  imageSrc: string;
  residueName: string;
  quality: ImageQualityMetrics | null;
  features: ExtractedImageFeatures | null;
  fingerprint: MaterialFingerprint | null;
  onComplete: () => void;
}

const PIPELINE_STEPS = [
  { id: 1, name: 'Image Quality Verification', desc: 'Validating SNR, focus sharpness, and illumination uniformity' },
  { id: 2, name: 'Pixel Normalization & Preprocessing', desc: 'Grayscale luminance mapping and dynamic range equalization' },
  { id: 3, name: 'Microstructure Segmentation', desc: 'Otsu thresholding for void fraction and Sobel gradient calculation' },
  { id: 4, name: 'Structural Feature Extraction', desc: 'Quantifying fiber alignment, orientation coherence, and surface roughness' },
  { id: 5, name: 'Digital Fingerprint Synthesis', desc: 'Compiling 9-dimensional calibrated material descriptor matrix' },
];

export const AnalysisPipeline: React.FC<AnalysisPipelineProps> = ({
  imageSrc,
  residueName,
  quality,
  features,
  fingerprint,
  onComplete,
}) => {
  const [activeStep, setActiveStep] = useState(1);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    // Progress sequentially through the scientific pipeline stages
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < 5) return prev + 1;
        setCompleted(true);
        clearInterval(timer);
        return 5;
      });
    }, 450);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <span>Stage 02</span>
          <span aria-hidden="true">·</span>
          <span>Automated Microstructure Pipeline</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white font-display">
          Microscopy Characterization in Progress
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Specimen: <span className="text-white font-medium">{residueName}</span> · Deterministic browser-native image segmentation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Specimen image & live canvas status */}
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden border border-slate-800 bg-[#080b11] relative">
            <img
              src={imageSrc}
              alt="Microscopy active pipeline"
              className="w-full h-full object-cover"
            />
            {/* Scanline sweep effect */}
            {!completed && (
              <div
                className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee] animate-pulse"
                style={{
                  top: `${(activeStep / 5) * 100}%`,
                  transition: 'top 0.4s ease-out',
                }}
              />
            )}
            <div className="absolute bottom-2 left-2 right-2 bg-black/75 backdrop-blur px-3 py-1.5 rounded text-[11px] font-mono text-slate-300 flex items-center justify-between border border-white/10">
              <span>ACTIVE SCAN</span>
              <span className="text-cyan-400">STEP {activeStep} / 5</span>
            </div>
          </div>

          {/* Quality telemetry if ready */}
          {quality && (
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-lg space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">OPTICAL VERDICT</span>
                <span className={`font-semibold ${
                  quality.verdict === 'Optimal' ? 'text-emerald-400' : 'text-cyan-400'
                }`}>
                  ● {quality.verdict.toUpperCase()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="text-slate-400">Resolution: <span className="text-white">{quality.resolution}</span></div>
                <div className="text-slate-400">Contrast: <span className="text-white tabular-nums">{quality.contrastRatio}%</span></div>
                <div className="text-slate-400">SNR: <span className="text-white tabular-nums">{quality.signalToNoise} dB</span></div>
                <div className="text-slate-400">Sharpness: <span className="text-white tabular-nums">{quality.focusSharpness}%</span></div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Step by step progress */}
        <div className="space-y-4">
          <div className="space-y-3">
            {PIPELINE_STEPS.map((step) => {
              const isDone = activeStep > step.id || completed;
              const isRunning = activeStep === step.id && !completed;

              return (
                <div
                  key={step.id}
                  className={`p-3.5 rounded-lg border transition-all ${
                    isRunning
                      ? 'border-cyan-500/50 bg-cyan-950/20 text-white'
                      : isDone
                      ? 'border-slate-800 bg-slate-900/40 text-slate-300'
                      : 'border-slate-900 bg-slate-950/40 text-slate-600 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isRunning ? (
                        <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center text-[10px] font-mono text-slate-500">
                          {step.id}
                        </div>
                      )}
                    </div>
                    <div className="space-y-0.5 flex-1">
                      <div className="text-xs font-semibold flex items-center justify-between">
                        <span>{step.name}</span>
                        {isDone && <span className="text-[10px] font-mono text-emerald-400">Complete</span>}
                        {isRunning && <span className="text-[10px] font-mono text-cyan-400">Computing...</span>}
                      </div>
                      <p className="text-[11px] text-slate-400">{step.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Proceed button */}
          <div className="pt-4 flex justify-end">
            <button
              onClick={onComplete}
              disabled={!completed}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-all font-mono uppercase tracking-wider shadow-sm shadow-cyan-950"
            >
              <span>View Microstructure Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
