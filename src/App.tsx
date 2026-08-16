import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { DesktopStudio } from './components/DesktopStudio';
import { ApiKeyModal } from './components/modals/ApiKeyModal';
import { BiophysicsGuideModal } from './components/modals/BiophysicsGuideModal';
import { KeyboardShortcutsModal } from './components/modals/KeyboardShortcutsModal';
import { ExportReportModal } from './components/modals/ExportReportModal';
import { DEMO_SCENES } from './lib/fixtures/demoScenes';
import { BREED_PROFILES } from './lib/fixtures/breedProfiles';
import { hasApiKey } from './lib/gemini/keyVault';
import { EnvironmentalAnalysis, BreedProfile } from './types';

export const App: React.FC = () => {
  // Modal visibility states
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [isBiophysicsOpen, setIsBiophysicsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Active report payload
  const [exportPayload, setExportPayload] = useState<{
    analysis: EnvironmentalAnalysis;
    breed: BreedProfile;
    sceneTitle: string;
  }>({
    analysis: DEMO_SCENES[0].analysis,
    breed: BREED_PROFILES[0],
    sceneTitle: DEMO_SCENES[0].title,
  });

  // Settings states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [hasKey, setHasKey] = useState(hasApiKey());

  // Sync theme with document root element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleKeyUpdated = () => {
    setHasKey(hasApiKey());
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenExport = (payload: {
    analysis: EnvironmentalAnalysis;
    breed: BreedProfile;
    sceneTitle: string;
  }) => {
    setExportPayload(payload);
    setIsExportOpen(true);
  };

  return (
    <div
      className={`w-full max-w-full overflow-x-hidden min-h-screen lg:h-screen lg:overflow-hidden flex flex-col transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-950 text-slate-100 selection:bg-amber-400 selection:text-slate-950'
          : 'bg-slate-50 text-slate-900 selection:bg-amber-400 selection:text-slate-950'
      }`}
    >
      {/* Top Application Header */}
      <Header
        onOpenKeyModal={() => setIsKeyModalOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onOpenBiophysicsGuide={() => setIsBiophysicsOpen(true)}
        isCustomKeySet={hasKey}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Desktop Workstation Studio */}
      <main className="flex-1 flex flex-col w-full max-w-full min-w-0 lg:overflow-hidden">
        <DesktopStudio
          onOpenKeyModal={() => setIsKeyModalOpen(true)}
          onOpenExportReport={handleOpenExport}
          soundEnabled={soundEnabled}
        />
      </main>

      {/* Application Footer (renders at bottom on mobile, compact on desktop) */}
      <div className="lg:hidden">
        <Footer />
      </div>

      {/* Modals & Dialogs */}
      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeyUpdated={handleKeyUpdated}
      />

      <BiophysicsGuideModal
        isOpen={isBiophysicsOpen}
        onClose={() => setIsBiophysicsOpen(false)}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <ExportReportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        analysis={exportPayload.analysis}
        breed={exportPayload.breed}
        sceneTitle={exportPayload.sceneTitle}
      />
    </div>
  );
};

export default App;
