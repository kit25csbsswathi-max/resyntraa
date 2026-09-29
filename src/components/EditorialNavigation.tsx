import React, { useState, useEffect } from 'react';
import { MaterialRecord } from '../types';
import { MATERIAL_DATASETS } from '../data/materialDataset';
import { ChevronDown, Upload, FileText, Sparkles, Sprout } from 'lucide-react';

interface EditorialNavigationProps {
  activeMaterial: MaterialRecord;
  onSelectMaterial: (m: MaterialRecord) => void;
  onOpenUpload: () => void;
  onOpenReport: () => void;
}

export const EditorialNavigation: React.FC<EditorialNavigationProps> = ({
  activeMaterial,
  onSelectMaterial,
  onOpenUpload,
  onOpenReport,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 sm:px-12 py-5 transition-all duration-300 pointer-events-none no-print">
      {/* Brand Wordmark (Editorial Display) */}
      <div className="pointer-events-auto">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-left group focus:outline-none"
        >
          <span className="text-xl sm:text-2xl font-extrabold tracking-tighter text-white font-syne group-hover:text-emerald-400 transition-colors">
            RESYNTRA
          </span>
          <span className="hidden md:block text-[9px] font-mono uppercase tracking-[0.25em] text-emerald-400/90 font-medium">
            Materials Intelligence
          </span>
        </button>
      </div>

      {/* Floating Glass-Like Minimalist Center Navigation */}
      <nav
        className={`pointer-events-auto hidden lg:flex items-center gap-7 px-7 py-3 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-500 border ${
          isScrolled
            ? 'bg-[#0c0f0d]/85 backdrop-blur-xl border-white/15 text-slate-300 shadow-2xl shadow-black/80'
            : 'bg-black/30 backdrop-blur-md border-white/10 text-slate-200'
        }`}
      >
        <button
          onClick={() => scrollTo('story')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Story
        </button>
        <button
          onClick={() => scrollTo('materials')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Materials
        </button>
        <button
          onClick={() => scrollTo('microstructure')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Microstructure
        </button>
        <button
          onClick={() => scrollTo('fingerprint')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Fingerprint
        </button>
        <button
          onClick={() => scrollTo('ai-analysis')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Intelligence
        </button>
        <button
          onClick={() => scrollTo('properties')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Properties
        </button>
        <button
          onClick={() => scrollTo('analogues')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Analogues
        </button>
        <button
          onClick={() => scrollTo('product-reveal')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Product
        </button>
        <button
          onClick={() => scrollTo('3d-lab')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          3D Lab
        </button>
        <button
          onClick={() => scrollTo('validation')}
          className="hover:text-emerald-300 transition-colors cursor-pointer"
        >
          Validation
        </button>
      </nav>

      {/* Right Actions: Specimen Switcher & Direct Actions */}
      <div className="pointer-events-auto flex items-center gap-3">
        {/* Active Specimen Quick-Select */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0c0f0d]/80 hover:bg-black/90 backdrop-blur-md border border-white/15 text-xs text-white transition-all shadow-lg"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[10px] tracking-wider uppercase text-emerald-300">
              {activeMaterial.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {isDropdownOpen && (
            <div
              className="absolute right-0 mt-2 w-64 bg-[#0d1210]/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-2 shadow-2xl z-50 text-left divide-y divide-white/5 animate-in fade-in"
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <div className="px-3 py-1.5 text-[9px] font-mono uppercase tracking-widest text-slate-400">
                Switch Characterized Specimen
              </div>
              <div className="max-h-64 overflow-y-auto pt-1 space-y-0.5">
                {MATERIAL_DATASETS.map((m, idx) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      onSelectMaterial(m);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-left flex items-center justify-between text-xs transition-colors ${
                      m.id === activeMaterial.id
                        ? 'bg-emerald-950/80 text-emerald-200 font-semibold'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div>
                      <div className="font-syne">{m.name}</div>
                      <div className="text-[10px] font-mono text-slate-500 italic truncate">{m.scientificName}</div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400/80">0{idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Specimen Intake Button */}
        <button
          onClick={onOpenUpload}
          className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs text-white transition-all font-mono uppercase tracking-wider"
          title="Upload Custom Microscopy Image"
        >
          <Upload className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden md:inline">Intake</span>
        </button>

        {/* Report Generator Button */}
        <button
          onClick={onOpenReport}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-950/50"
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Dossier</span>
        </button>
      </div>
    </header>
  );
};
