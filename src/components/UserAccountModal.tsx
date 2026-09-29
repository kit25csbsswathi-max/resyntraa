import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import {
  signInWithGoogle,
  signOutUser,
  getSavedAnalysesFromFirestore,
  deleteSavedAnalysisFromFirestore,
  saveAnalysisToFirestore,
  SavedAnalysisRecord,
} from '../lib/firebase';
import { X, LogIn, LogOut, Bookmark, Trash2, CheckCircle2, User as UserIcon, Calendar, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import { MaterialRecord } from '../types';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  material: MaterialRecord;
  onLoadSavedAnalysis: (record: SavedAnalysisRecord) => void;
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  material,
  onLoadSavedAnalysis,
}) => {
  const [savedRecords, setSavedRecords] = useState<SavedAnalysisRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && currentUser) {
      loadRecords();
    }
  }, [isOpen, currentUser]);

  const loadRecords = async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      const records = await getSavedAnalysesFromFirestore();
      setSavedRecords(records);
    } catch (err: any) {
      console.error('Error fetching saved analyses:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setAuthError(err.message || 'Authentication failed.');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setSavedRecords([]);
    } catch (err: any) {
      console.error('Sign out error:', err);
    }
  };

  const handleSaveCurrent = async () => {
    if (!currentUser) {
      handleSignIn();
      return;
    }

    try {
      setLoading(true);
      await saveAnalysisToFirestore({
        id: `analysis-${Date.now()}`,
        createdAt: new Date().toISOString(),
        residueName: material.name,
        applicationTitle: material.recommendedApplications[0]?.title || material.productConcept.productName,
        productName: material.productConcept.productName,
        tensileMpa: material.predictedProperties.tensileStrength.value,
        elasticModulusGpa: material.predictedProperties.elasticModulus.value,
        densityGcm3: material.predictedProperties.bulkDensity.value,
        factorOfSafety: material.engineeringMetrics.factorOfSafety,
      });

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
      loadRecords();
    } catch (err: any) {
      setAuthError(err.message || 'Failed to save analysis to cloud.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await deleteSavedAnalysisFromFirestore(id);
      setSavedRecords((prev) => prev.filter((r) => r.id !== id));
    } catch (err: any) {
      console.error('Error deleting record:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm no-print">
      <div className="bg-white border border-slate-300 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 p-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <UserIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 font-display">
                Material Scientist Account
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Persistent Cloud Records & Laboratory Characterizations
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
          {authError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-mono">
              {authError}
            </div>
          )}

          {/* User Status Bar */}
          {currentUser ? (
            <div className="flex items-center justify-between p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl">
              <div className="flex items-center gap-3">
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'User'}
                    className="w-10 h-10 rounded-full border border-emerald-300"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold font-mono">
                    {currentUser.email?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="text-xs font-bold text-slate-900 font-display">
                    {currentUser.displayName || 'Authenticated Scientist'}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    {currentUser.email}
                  </div>
                </div>
              </div>

              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors border border-slate-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="text-center py-6 px-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900 font-display">
                  Synchronize Characterization Dossiers
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto font-sans">
                  Sign in with your Google account to save material microstructural reports, FEA stress outputs, and custom bio-composite specifications across devices.
                </p>
              </div>
              <button
                onClick={handleSignIn}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-sm transition-all font-mono"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign in with Google</span>
              </button>
            </div>
          )}

          {/* Save Current Characterization Button */}
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-800 font-bold block">
                  Active Specimen in Memory
                </span>
                <div className="text-sm font-bold text-slate-900 font-display">
                  {material.name} ({material.productConcept.productName})
                </div>
              </div>

              <button
                onClick={handleSaveCurrent}
                disabled={loading}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-bold text-xs rounded-lg transition-colors font-mono shadow-xs"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Save to Cloud</span>
              </button>
            </div>

            {saveSuccess && (
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 bg-emerald-50 p-2 rounded border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Dossier successfully saved to Firestore!</span>
              </div>
            )}
          </div>

          {/* Saved History */}
          {currentUser && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold uppercase text-slate-500">
                  Saved Laboratory Analyses ({savedRecords.length})
                </h4>
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-700" />}
              </div>

              {savedRecords.length === 0 && !loading ? (
                <div className="text-center py-6 text-xs text-slate-400 font-mono bg-slate-50 rounded-lg border border-dashed border-slate-200">
                  No saved records found. Save the current characterization above.
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {savedRecords.map((rec) => (
                    <div
                      key={rec.id}
                      onClick={() => {
                        onLoadSavedAnalysis(rec);
                        onClose();
                      }}
                      className="p-3 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-600 rounded-lg flex items-center justify-between cursor-pointer transition-all group"
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-slate-900 font-display group-hover:text-emerald-950">
                          {rec.residueName}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">
                          Target: {rec.applicationTitle} · FoS: {rec.factorOfSafety}×
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-emerald-800 font-semibold flex items-center gap-1 group-hover:underline">
                          <span>Load</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                        <button
                          onClick={(e) => rec.id && handleDelete(rec.id, e)}
                          title="Delete Record"
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
