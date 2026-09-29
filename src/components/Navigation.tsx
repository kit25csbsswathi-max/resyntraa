import React, { useState } from 'react';
import { StageType, MaterialRecord } from '../types';
import { MATERIAL_DATASETS } from '../data/materialDataset';
import { 
  Sprout, 
  ChevronDown, 
  Bot, 
  User as UserIcon, 
  Sparkles,
  Layers,
  Compass,
  Briefcase,
  Box,
  Cpu,
  Activity,
  FileText,
  Menu,
  X
} from 'lucide-react';
import { User } from 'firebase/auth';

interface NavigationProps {
  currentStage: StageType;
  onSelectStage: (stage: StageType) => void;
  activeMaterial: MaterialRecord;
  onSelectMaterial: (material: MaterialRecord) => void;
  onToggleChat: () => void;
  isChatOpen: boolean;
  onOpenUserModal: () => void;
  currentUser: User | null;
}

export const WORKSPACES: { id: StageType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: Sprout },
  { id: 'analyze', label: 'Analyze', icon: Layers },
  { id: 'discovery', label: 'Discovery', icon: Compass },
  { id: 'applications', label: 'Applications', icon: Briefcase },
  { id: 'product-studio', label: 'Product Studio', icon: Box },
  { id: '3dlab', label: '3D Lab', icon: Cpu },
  { id: 'mechanics', label: 'Mechanical Lab', icon: Activity },
  { id: 'reports', label: 'Reports', icon: FileText },
];

export const Navigation: React.FC<NavigationProps> = ({
  currentStage,
  onSelectStage,
  activeMaterial,
  onSelectMaterial,
  onToggleChat,
  isChatOpen,
  onOpenUserModal,
  currentUser,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Normalize legacy stage IDs to workspace IDs
  const activeWorkspace: StageType = (() => {
    if (currentStage === 'upload' || currentStage === 'microstructure') return 'analyze';
    if (currentStage === 'fingerprint' || currentStage === 'properties') return 'discovery';
    if (currentStage === 'design') return 'product-studio';
    if (currentStage === 'report') return 'reports';
    return currentStage;
  })();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e2e8e9] shadow-[0_1px_3px_rgba(0,0,0,0.02)] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => onSelectStage('overview')}
            className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#2c4c38] flex items-center justify-center text-white shadow-xs group-hover:bg-[#223b2c] transition-colors">
              <Sprout className="w-4 h-4 text-[#a3c9ae]" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[#1e2e42] font-display block leading-none">
                RESYNTRA
              </span>
              <span className="text-[10px] font-mono tracking-wider uppercase text-[#426b4e] font-semibold block mt-0.5">
                Material Intelligence
              </span>
            </div>
          </button>

          {/* Active Specimen Dropdown Switcher */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#f6f9f8] hover:bg-[#ebf2ef] border border-[#d6e2dd] rounded-lg text-xs transition-colors cursor-pointer text-left"
            >
              <div className="w-2 h-2 rounded-full bg-[#3d7a4b] animate-pulse" />
              <div>
                <span className="text-[9px] uppercase font-mono text-[#6e857b] block leading-tight">
                  Active Residue
                </span>
                <span className="font-semibold text-[#1e2e42] font-display text-xs">
                  {activeMaterial.name}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-[#6e857b] ml-1" />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-[#d2dce2] rounded-xl shadow-xl py-2 z-50 max-h-80 overflow-y-auto">
                <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#6e857b] font-semibold">
                  Cataloged Agricultural Residues
                </div>
                {MATERIAL_DATASETS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      onSelectMaterial(m);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#f4f7f6] transition-colors cursor-pointer ${
                      m.id === activeMaterial.id ? 'bg-[#eef3ee] text-[#2d5a37] font-semibold' : 'text-[#2b3a4a]'
                    }`}
                  >
                    <span>{m.name}</span>
                    <span className="text-[10px] font-mono text-[#72889e]">
                      {m.predictedProperties?.tensileStrength?.value || 50} MPa
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Primary Workspace Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1">
          {WORKSPACES.map((ws) => {
            const isActive = activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                onClick={() => onSelectStage(ws.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1e2e42] text-white shadow-xs font-semibold'
                    : 'text-[#475b70] hover:text-[#1e2e42] hover:bg-[#f0f4f7]'
                }`}
              >
                {ws.label}
              </button>
            );
          })}
        </nav>

        {/* Right Tools & Account */}
        <div className="flex items-center gap-2">
          {/* User Account / Cloud Sync */}
          <button
            onClick={onOpenUserModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#3b4e63] hover:text-[#1e2e42] hover:bg-[#f0f4f7] border border-[#d2dce2] transition-colors cursor-pointer"
            title="User Account & Saved Dossiers"
          >
            <UserIcon className="w-3.5 h-3.5 text-[#5e4b7a]" />
            <span className="hidden sm:inline">
              {currentUser?.displayName ? currentUser.displayName.split(' ')[0] : 'Account'}
            </span>
          </button>

          {/* AI Advisor Trigger */}
          <button
            onClick={onToggleChat}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              isChatOpen
                ? 'bg-[#5e4b7a] text-white shadow-xs'
                : 'text-[#3b4e63] hover:text-[#1e2e42] hover:bg-[#f0f4f7] border border-[#d2dce2]'
            }`}
            title="Materials Science AI Advisor"
          >
            <Bot className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-1.5 rounded-lg text-[#3b4e63] hover:bg-[#f0f4f7] cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#e2e8e9] bg-white px-4 py-3 space-y-1">
          <div className="text-[10px] font-mono uppercase text-[#72889e] mb-2 px-2">Workspaces</div>
          {WORKSPACES.map((ws) => {
            const Icon = ws.icon;
            const isActive = activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                onClick={() => {
                  onSelectStage(ws.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-left cursor-pointer ${
                  isActive
                    ? 'bg-[#1e2e42] text-white font-semibold'
                    : 'text-[#3b4e63] hover:bg-[#f0f4f7]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{ws.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
