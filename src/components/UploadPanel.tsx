import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, AlertCircle, Sparkles, Check, Microscope, ArrowRight, Sliders, Info } from 'lucide-react';
import { MATERIAL_DATASETS } from '../data/materialDataset';
import { MaterialRecord } from '../types';

interface UploadPanelProps {
  residueName: string;
  setResidueName: (name: string) => void;
  onImageSelected: (dataUrl: string, name?: string) => void;
  onSelectRegisteredMaterial: (material: MaterialRecord) => void;
  activeMaterial: MaterialRecord;
}

export const UploadPanel: React.FC<UploadPanelProps> = ({
  residueName,
  setResidueName,
  onImageSelected,
  onSelectRegisteredMaterial,
  activeMaterial,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [magnification, setMagnification] = useState<string>('500x');
  const [scaleBarUm, setScaleBarUm] = useState<number>(50);
  const [sampleOrigin, setSampleOrigin] = useState<string>('Agro-Industrial Processing Waste');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setErrorMsg(null);

    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Unsupported file format. Please upload PNG, JPG, JPEG, or WebP microscopy imagery.');
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setErrorMsg('File size exceeds 25MB limit for client-side microstructural processing.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      const img = new Image();
      img.onload = () => {
        if (img.width < 100 || img.height < 100) {
          setErrorMsg('Image resolution is too low for microstructural segmentation (minimum 100×100 px).');
          return;
        }
        setPreviewUrl(result);
        if (!residueName.trim()) {
          const autoName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
          setResidueName(autoName.charAt(0).toUpperCase() + autoName.slice(1));
        }
      };
      img.onerror = () => {
        setErrorMsg('Failed to decode image data.');
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewUrl) {
      setErrorMsg('Please select or upload a microscopy specimen image.');
      return;
    }
    if (!residueName.trim()) {
      setErrorMsg('Please enter the agricultural residue specimen designation.');
      return;
    }
    setErrorMsg(null);
    onImageSelected(previewUrl, residueName.trim());
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
          <span>Stage 01</span>
          <span aria-hidden="true">·</span>
          <span>Specimen Intake & Calibration Workstation</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
          Microscopy Specimen Ingestion
        </h2>
        <p className="text-sm text-slate-600 max-w-2xl font-sans">
          Upload scanning electron (SEM) or high-magnification optical micrographs of raw, untreated or pre-treated agricultural residues.
          The computer vision engine will segment micro-fibrils, calculate pore void fraction, and synthesize the digital material fingerprint.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Upload Form & Live Calibration */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Specimen Identification */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
                1. Specimen Designation & Metadata
              </h3>
              
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 font-mono">
                  Agricultural Residue Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={residueName}
                  onChange={(e) => setResidueName(e.target.value)}
                  placeholder="e.g. Pineapple Leaf, Rice Husk, Sugarcane Bagasse..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700/40 focus:border-emerald-700 transition-all font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700 font-mono">
                    Magnification Power
                  </label>
                  <select
                    value={magnification}
                    onChange={(e) => setMagnification(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-emerald-700 font-mono"
                  >
                    <option value="250x">250x (Wide Field Overview)</option>
                    <option value="500x">500x (Standard Microstructure)</option>
                    <option value="1000x">1000x (High-Res Cellular Wall)</option>
                    <option value="2000x">2000x (Micro-Fibril Sub-Domain)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700 font-mono">
                    Calibration Scale Bar (µm)
                  </label>
                  <input
                    type="number"
                    value={scaleBarUm}
                    onChange={(e) => setScaleBarUm(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-emerald-700 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 font-mono">
                  Sample Source & Origin
                </label>
                <input
                  type="text"
                  value={sampleOrigin}
                  onChange={(e) => setSampleOrigin(e.target.value)}
                  placeholder="e.g. Post-harvest farm residue, commercial processing stream"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                />
              </div>
            </div>

            {/* Dropzone */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 font-display uppercase tracking-wider text-emerald-900">
                2. Micrograph Upload
              </h3>

              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[220px] ${
                  dragActive
                    ? 'border-emerald-600 bg-emerald-50/60'
                    : 'border-slate-300 hover:border-emerald-600 hover:bg-slate-50/80'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png, image/jpeg, image/jpg, image/webp"
                  className="hidden"
                  onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                />

                {previewUrl ? (
                  <div className="space-y-3 w-full max-w-xs">
                    <img
                      src={previewUrl}
                      alt="Microscopy preview"
                      className="w-36 h-36 mx-auto object-cover rounded-lg border border-slate-300 shadow-sm"
                    />
                    <div className="text-xs text-slate-600 font-mono">
                      Image calibrated & ready for feature extraction
                    </div>
                    <span className="text-[11px] text-emerald-700 font-semibold underline block">
                      Click to choose another image
                    </span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-sm font-bold text-slate-900 block font-display">
                        Drag and drop microscopy image here
                      </span>
                      <span className="text-xs text-slate-500 font-sans block mt-1">
                        or click to browse your local file system (PNG, JPG, WebP up to 25MB)
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            {/* Launch Characterization Button */}
            <button
              type="submit"
              disabled={!previewUrl || !residueName.trim()}
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 font-display"
            >
              <span>Execute Microstructural Characterization</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Right Side: Quick-Load From Material Registry (10 Records) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-50/80 p-6 rounded-xl border border-slate-200 space-y-4">
            <div>
              <span className="text-[11px] font-mono uppercase text-emerald-800 font-bold block">
                Field Material Registry
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Select Pre-Characterized Specimen
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Instantly populate the analysis pipeline with authentic high-resolution SEM micrographs and biological records.
              </p>
            </div>

            <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
              {MATERIAL_DATASETS.map((m) => {
                const isActive = m.id === activeMaterial.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      onSelectRegisteredMaterial(m);
                      setResidueName(m.name);
                      setPreviewUrl(m.microscopyImage);
                    }}
                    className={`w-full p-3 rounded-lg border text-left flex items-center gap-3 transition-all ${
                      isActive
                        ? 'bg-emerald-100/70 border-emerald-700 text-emerald-950 font-medium shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <img
                      src={m.microscopyImage}
                      alt={m.name}
                      className="w-12 h-12 rounded object-cover border border-slate-300 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold font-display truncate">{m.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono truncate">{m.scientificName}</div>
                      <div className="text-[10px] text-emerald-800 font-medium mt-0.5">{m.residueType}</div>
                    </div>
                    {isActive && (
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
