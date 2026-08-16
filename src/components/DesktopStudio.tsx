import React, { useState, useEffect } from 'react';
import {
  VisionFilterState,
  ScenePreset,
  BreedProfile,
  EnvironmentalAnalysis,
} from '../types';
import { DEMO_SCENES } from '../lib/fixtures/demoScenes';
import { BREED_PROFILES } from '../lib/fixtures/breedProfiles';
import { SplitSensoryCanvas } from './vision/SplitSensoryCanvas';
import { VisionControls } from './vision/VisionControls';
import { SceneSelector } from './controls/SceneSelector';
import { BreedSelector } from './controls/BreedSelector';
import { TelemetryDashboard } from './telemetry/TelemetryDashboard';
import { analyzeEnvironmentWithGemini } from '../lib/gemini/client';
import { hasApiKey } from '../lib/gemini/keyVault';
import { speakCanineMonologue } from '../lib/audio/canineAcoustics';
import { AlertCircle } from 'lucide-react';

interface DesktopStudioProps {
  onOpenKeyModal: () => void;
  onOpenExportReport: (payload: {
    analysis: EnvironmentalAnalysis;
    breed: BreedProfile;
    sceneTitle: string;
  }) => void;
  soundEnabled: boolean;
}

export const DesktopStudio: React.FC<DesktopStudioProps> = ({
  onOpenKeyModal,
  onOpenExportReport,
  soundEnabled,
}) => {
  // State: Active Scene & Analysis
  const [currentScene, setCurrentScene] = useState<ScenePreset>(DEMO_SCENES[0]);
  const [selectedBreed, setSelectedBreed] = useState<BreedProfile>(BREED_PROFILES[0]);
  const [activeAnalysis, setActiveAnalysis] = useState<EnvironmentalAnalysis>(
    DEMO_SCENES[0].analysis
  );

  // State: Vision & Biophysical Controls
  const [filterState, setFilterState] = useState<VisionFilterState>({
    dichromacyEnabled: true,
    dichromacyMode: 'canine_dichromacy',
    splitPosition: 50,
    acuityBlur: 3.5, // Realistic 20/75 dog acuity blur
    tapetumLucidum: false,
    tapetumIntensity: 0.35,
    motionSensitivityBoost: false,
    showScentHeatmap: true,
    showAcousticWaves: true,
    showHazards: true,
    loupeEnabled: false,
    zoomLevel: 1,
  });

  // State: Interactivity & AI Processing
  const [selectedVectorId, setSelectedVectorId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Update scene selection
  const handleSelectPreset = (preset: ScenePreset) => {
    setCurrentScene(preset);
    setActiveAnalysis(preset.analysis);
    setSelectedVectorId(null);
    setAnalysisError(null);
  };

  // Custom Image Upload handler
  const handleCustomImageUpload = async (dataUrl: string, title: string) => {
    const newScene: ScenePreset = {
      id: `custom_${Date.now()}`,
      title: title || 'Custom Dog Environment',
      category: 'indoor',
      description: 'User-provided physical environment analyzed for canine sensory perception.',
      imageUrl: dataUrl,
      analysis: currentScene.analysis,
    };

    setCurrentScene(newScene);
    setSelectedVectorId(null);
    setAnalysisError(null);

    // If API key is set, auto-trigger Gemini analysis
    if (hasApiKey()) {
      await runGeminiAnalysis(dataUrl, selectedBreed);
    } else {
      setAnalysisError(
        'Custom photo uploaded! To run a live Gemini Multimodal analysis on your image, click "Set Gemini Key" above.'
      );
    }
  };

  // Run live Gemini AI Multimodal Analysis
  const runGeminiAnalysis = async (
    imgUrl = currentScene.imageUrl,
    breed = selectedBreed
  ) => {
    if (!hasApiKey()) {
      onOpenKeyModal();
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const mimeType = imgUrl.startsWith('data:image/png')
        ? 'image/png'
        : 'image/jpeg';

      const result = await analyzeEnvironmentWithGemini(imgUrl, mimeType, breed);
      setActiveAnalysis(result);
      setCurrentScene((prev) => ({
        ...prev,
        analysis: result,
      }));
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Failed to analyze scene with Google Gemini.';
      setAnalysisError(errorMsg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Breed Trait Fine-Tuning
  const handleUpdateBreedTrait = (trait: keyof BreedProfile, value: number) => {
    setSelectedBreed((prev) => ({
      ...prev,
      [trait]: value,
    }));
  };

  // Trigger export modal with active payload
  const handleExport = () => {
    onOpenExportReport({
      analysis: activeAnalysis,
      breed: selectedBreed,
      sceneTitle: currentScene.title,
    });
  };

  // Global Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setFilterState((prev) => ({
          ...prev,
          splitPosition: prev.splitPosition === 50 ? 100 : 50,
        }));
      } else if (e.key >= '1' && e.key <= '5') {
        const index = parseInt(e.key) - 1;
        if (DEMO_SCENES[index]) {
          handleSelectPreset(DEMO_SCENES[index]);
        }
      } else if (e.code === 'KeyH') {
        setFilterState((prev) => ({
          ...prev,
          showScentHeatmap: !prev.showScentHeatmap,
        }));
      } else if (e.code === 'KeyS') {
        setFilterState((prev) => ({
          ...prev,
          showAcousticWaves: !prev.showAcousticWaves,
        }));
      } else if (e.code === 'KeyZ') {
        setFilterState((prev) => ({
          ...prev,
          showHazards: !prev.showHazards,
        }));
      } else if (e.code === 'KeyL') {
        setFilterState((prev) => ({
          ...prev,
          loupeEnabled: !prev.loupeEnabled,
        }));
      } else if (e.code === 'KeyM') {
        const fullText = `${activeAnalysis.monologue.headline}. ${activeAnalysis.monologue.thoughtStream.join('. ')}`;
        speakCanineMonologue(fullText);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeAnalysis]);

  return (
    <div className="w-full max-w-[1800px] mx-auto px-2.5 sm:px-4 lg:px-6 py-2.5 sm:py-3 lg:h-[calc(100vh-3.75rem)] lg:overflow-hidden flex flex-col min-w-0">
      {/* Alert Banner if Error or Setup Note */}
      {analysisError && (
        <div className="mb-2.5 flex items-center justify-between p-2.5 sm:p-3 rounded-xl border border-amber-500/50 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs shadow-md animate-in fade-in shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="h-4 w-4 text-amber-500 shrink-0" />
            <span className="truncate">{analysisError}</span>
          </div>
          <button
            onClick={onOpenKeyModal}
            className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 text-[11px] transition-colors shrink-0 cursor-pointer ml-2"
          >
            Configure Key
          </button>
        </div>
      )}

      {/* Main 3-Column Cockpit Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-4 items-stretch w-full flex-1 min-w-0 lg:overflow-hidden">
        {/* ========================================================= */}
        {/* LEFT COLUMN: Controls & Environment (3 cols)              */}
        {/* Independent scrollable panel on desktop                   */}
        {/* ========================================================= */}
        <aside className="lg:col-span-3 space-y-3.5 order-2 lg:order-1 w-full min-w-0 lg:h-full lg:overflow-y-auto lg:pr-1.5 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-800 scrollbar-track-transparent">
          <SceneSelector
            currentScene={currentScene}
            onSelectPreset={handleSelectPreset}
            onCustomImageUpload={handleCustomImageUpload}
            isAnalyzing={isAnalyzing}
          />

          <BreedSelector
            selectedBreed={selectedBreed}
            onSelectBreed={setSelectedBreed}
            onUpdateBreedTrait={handleUpdateBreedTrait}
          />

          <VisionControls
            filterState={filterState}
            onChange={setFilterState}
          />
        </aside>

        {/* ========================================================= */}
        {/* CENTER STAGE: Panoramic Sensory Canvas (5 cols)          */}
        {/* Pinned & Prominent in view                                */}
        {/* ========================================================= */}
        <main className="lg:col-span-5 space-y-3 order-1 lg:order-2 w-full min-w-0 lg:h-full lg:flex lg:flex-col lg:overflow-y-auto lg:px-0.5 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-800 scrollbar-track-transparent">
          {/* Main Interactive Sensory Canvas */}
          <div className="w-full shrink-0">
            <SplitSensoryCanvas
              imageUrl={currentScene.imageUrl}
              filterState={filterState}
              analysis={activeAnalysis}
              selectedVectorId={selectedVectorId}
              onSelectVector={setSelectedVectorId}
              onUpdateSplitPosition={(pos) =>
                setFilterState((prev) => ({ ...prev, splitPosition: pos }))
              }
              soundEnabled={soundEnabled}
            />
          </div>

          {/* Scene Meta Bar */}
          <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-3 sm:p-3.5 shadow-sm dark:shadow-xl backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-3 text-xs w-full min-w-0 shrink-0">
            <div className="space-y-0.5 min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold dark:text-white text-slate-900 text-xs sm:text-sm truncate">
                  {currentScene.title}
                </h3>
                <span className="font-mono text-[9.5px] sm:text-[10px] text-amber-700 dark:text-amber-400 dark:bg-amber-950/60 bg-amber-50 px-2 py-0.5 rounded-full border dark:border-amber-800/40 border-amber-300 capitalize font-bold shrink-0">
                  {currentScene.category}
                </span>
              </div>
              <p className="text-[10.5px] sm:text-[11px] dark:text-slate-400 text-slate-600 line-clamp-2">
                {currentScene.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-[10.5px] sm:text-[11px] text-sky-700 dark:text-sky-300 dark:bg-sky-950/80 bg-sky-50 px-2 sm:px-2.5 py-1 rounded-lg border dark:border-sky-800/40 border-sky-200 font-semibold">
                Dog: <strong>{selectedBreed.name}</strong>
              </span>
            </div>
          </div>
        </main>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: Cognitive Telemetry Stream (4 cols)         */}
        {/* Independent scrollable telemetry stream on desktop        */}
        {/* ========================================================= */}
        <aside className="lg:col-span-4 space-y-3.5 order-3 w-full min-w-0 lg:h-full lg:overflow-y-auto lg:pl-1.5 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-800 scrollbar-track-transparent">
          <TelemetryDashboard
            analysis={activeAnalysis}
            breed={selectedBreed}
            selectedVectorId={selectedVectorId}
            onSelectVector={setSelectedVectorId}
            onReanalyzeWithGemini={() =>
              runGeminiAnalysis(currentScene.imageUrl, selectedBreed)
            }
            onOpenExportReport={handleExport}
            isAnalyzing={isAnalyzing}
            soundEnabled={soundEnabled}
          />
        </aside>
      </div>
    </div>
  );
};
