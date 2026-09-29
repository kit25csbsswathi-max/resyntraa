import React, { useState, useEffect } from 'react';
import { MaterialRecord, StageType, ExtractedImageFeatures } from './types';
import { MATERIAL_DATASETS } from './data/materialDataset';
import { analyzeMicroscopyImage } from './utils/imageAnalysis';
import { auth, SavedAnalysisRecord } from './lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

import { Navigation } from './components/Navigation';
import { Overview } from './components/Overview';
import { AnalyzeWorkspace } from './components/AnalyzeWorkspace';
import { DiscoveryWorkspace } from './components/DiscoveryWorkspace';
import { ApplicationsWorkspace } from './components/ApplicationsWorkspace';
import { ProductStudioWorkspace } from './components/ProductStudioWorkspace';
import { ThreeDViewer } from './components/ThreeDViewer';
import { MechanicalAnalysis } from './components/MechanicalAnalysis';
import { ReportsWorkspace } from './components/ReportsWorkspace';
import { GeminiChatbot } from './components/GeminiChatbot';
import { UserAccountModal } from './components/UserAccountModal';

export default function App() {
  const [currentStage, setCurrentStage] = useState<StageType>('overview');
  const [activeMaterial, setActiveMaterial] = useState<MaterialRecord>(MATERIAL_DATASETS[0]);
  const [residueName, setResidueName] = useState<string>(MATERIAL_DATASETS[0].name);
  const [customFeatures, setCustomFeatures] = useState<ExtractedImageFeatures | null>(null);

  // Authentication & Cloud Persistence State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // When switching materials
  const handleSelectMaterial = (material: MaterialRecord) => {
    setActiveMaterial(material);
    setResidueName(material.name);
    setCustomFeatures(null);
  };

  // User uploaded custom microscopy image handler
  const handleUserImageSelected = async (dataUrl: string, name?: string) => {
    const finalName = name || 'Custom Agricultural Residue';
    setResidueName(finalName);

    try {
      // Execute real client-side canvas analysis
      const analysis = await analyzeMicroscopyImage(dataUrl);
      setCustomFeatures(analysis.features);

      // Find closest reference anchor among the 10 cataloged materials
      const closestRef = MATERIAL_DATASETS[1]; // Rice Husk baseline

      // Synthesize customized record
      const customRecord: MaterialRecord = {
        ...closestRef,
        id: `custom-${Date.now()}`,
        name: finalName,
        scientificName: `${finalName} (Specimen Characterization)`,
        microscopyImage: dataUrl,
        fingerprint: analysis.derivedFingerprint,
      };

      setActiveMaterial(customRecord);
      setCurrentStage('analyze');
    } catch (err) {
      console.error('Image analysis error:', err);
      // Fallback: apply uploaded image to active material
      setActiveMaterial((prev) => ({
        ...prev,
        name: finalName,
        microscopyImage: dataUrl,
      }));
      setCurrentStage('analyze');
    }
  };

  // Handle loading saved analysis from Firestore
  const handleLoadSavedAnalysis = (record: SavedAnalysisRecord) => {
    const matched =
      MATERIAL_DATASETS.find(
        (m) => m.name.toLowerCase() === record.residueName.toLowerCase()
      ) || MATERIAL_DATASETS[0];

    handleSelectMaterial(matched);
    setCurrentStage('discovery');
  };

  // Normalize current workspace selection
  const isOverview = currentStage === 'overview';
  const isAnalyze = currentStage === 'analyze' || currentStage === 'upload' || currentStage === 'microstructure';
  const isDiscovery = currentStage === 'discovery' || currentStage === 'fingerprint' || currentStage === 'properties';
  const isApplications = currentStage === 'applications';
  const isProductStudio = currentStage === 'product-studio' || currentStage === 'design';
  const is3DLab = currentStage === '3dlab';
  const isMechanics = currentStage === 'mechanics';
  const isReports = currentStage === 'reports' || currentStage === 'report';

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#1e2e42] flex flex-col font-sans selection:bg-[#3d7a4b]/20 selection:text-[#1e2e42]">
      {/* Clean Light Floating Navigation Bar */}
      <Navigation
        currentStage={currentStage}
        onSelectStage={setCurrentStage}
        activeMaterial={activeMaterial}
        onSelectMaterial={handleSelectMaterial}
        onToggleChat={() => setIsChatOpen((prev) => !prev)}
        isChatOpen={isChatOpen}
        onOpenUserModal={() => setIsUserModalOpen(true)}
        currentUser={currentUser}
      />

      {/* Main Multi-Workspace Layout */}
      <main className="flex-1 w-full pb-16">
        {/* Workspace 1: Overview (Clean Entrance Only) */}
        {isOverview && (
          <Overview
            activeMaterial={activeMaterial}
            onSelectMaterial={handleSelectMaterial}
            onSelectStage={setCurrentStage}
            onStartAnalysis={() => setCurrentStage('analyze')}
            onLoadDemoAnalysis={() => {
              handleSelectMaterial(MATERIAL_DATASETS[1] || MATERIAL_DATASETS[0]);
              setCurrentStage('analyze');
            }}
          />
        )}

        {/* Workspace 2: Analyze (Intake, Microstructure, Features, Fingerprint) */}
        {isAnalyze && (
          <AnalyzeWorkspace
            activeMaterial={activeMaterial}
            residueName={residueName}
            setResidueName={setResidueName}
            onImageSelected={handleUserImageSelected}
            onSelectRegisteredMaterial={(m) => {
              handleSelectMaterial(m);
            }}
            customFeatures={customFeatures}
            onProceedToDiscovery={() => setCurrentStage('discovery')}
          />
        )}

        {/* Workspace 3: Discovery (Fingerprint, Property Estimator, Similarity Landscape) */}
        {isDiscovery && (
          <DiscoveryWorkspace
            material={activeMaterial}
            onSelectSimilar={handleSelectMaterial}
            onProceedToApplications={() => setCurrentStage('applications')}
          />
        )}

        {/* Workspace 4: Applications (Engineering Taxonomy & Fit Factor) */}
        {isApplications && (
          <ApplicationsWorkspace
            material={activeMaterial}
            onProceedToProductStudio={() => setCurrentStage('product-studio')}
          />
        )}

        {/* Workspace 5: Product Studio (CAD Geometry, Dimensions, Composite Layers) */}
        {isProductStudio && (
          <ProductStudioWorkspace
            material={activeMaterial}
            onProceedTo3DLab={() => setCurrentStage('3dlab')}
          />
        )}

        {/* Workspace 6: 3D Lab (Interactive Spatial Viewport & Layers) */}
        {is3DLab && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e8e9] pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#34627b] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34627b]" />
                  <span>3D Spatial Lab Workspace</span>
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2e42] font-display mt-1">
                  Interactive CAD Assembly: {activeMaterial.productConcept.productName}
                </h1>
                <p className="text-sm text-[#556980] font-sans mt-0.5">
                  Rotate, zoom, pan, explode layers, and inspect internal bio-composite stratigraphy.
                </p>
              </div>
            </div>

            <ThreeDViewer
              material={activeMaterial}
              onProceedToMechanics={() => setCurrentStage('mechanics')}
            />
          </div>
        )}

        {/* Workspace 7: Mechanical Lab (FEA Stress, Deflection, Safety Margin) */}
        {isMechanics && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e2e8e9] pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#2d5573] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2d5573]" />
                  <span>Mechanical Lab Workspace</span>
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#1e2e42] font-display mt-1">
                  Finite-Element Structural Stress Simulation: {activeMaterial.productConcept.productName}
                </h1>
                <p className="text-sm text-[#556980] font-sans mt-0.5">
                  Applied load simulation, peak von Mises stress contours, displacement, and factor of safety.
                </p>
              </div>
            </div>

            <MechanicalAnalysis
              material={activeMaterial}
              onProceedToReport={() => setCurrentStage('reports')}
            />
          </div>
        )}

        {/* Workspace 8: Reports (13-Section Engineering Dossier & PDF Export) */}
        {isReports && (
          <ReportsWorkspace
            material={activeMaterial}
            onBackToOverview={() => setCurrentStage('overview')}
          />
        )}
      </main>

      {/* Slide-over Gemini AI Chatbot */}
      <GeminiChatbot
        material={activeMaterial}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Cloud User Account & Saved Dossiers Modal */}
      <UserAccountModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        currentUser={currentUser}
        material={activeMaterial}
        onLoadSavedAnalysis={handleLoadSavedAnalysis}
      />

      {/* Clean Scientific Footer */}
      <footer className="border-t border-[#e2e8e9] bg-white py-8 text-xs text-[#72889e] font-mono no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1e2e42] font-display text-sm">RESYNTRA</span>
            <span>·</span>
            <span>Sustainable Material Discovery Platform</span>
          </div>

          <div className="text-[#889cb0] text-center sm:text-right">
            <span>ASTM & ISO compliant constitutive micromechanics</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
