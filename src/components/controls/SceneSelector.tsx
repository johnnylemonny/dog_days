import React, { useRef } from 'react';
import { ScenePreset } from '../../types';
import { DEMO_SCENES } from '../../lib/fixtures/demoScenes';
import { Image as ImageIcon, Upload, Sparkles } from 'lucide-react';

interface SceneSelectorProps {
  currentScene: ScenePreset;
  onSelectPreset: (preset: ScenePreset) => void;
  onCustomImageUpload: (imageDataUrl: string, title: string) => void;
  isAnalyzing: boolean;
}

export const SceneSelector: React.FC<SceneSelectorProps> = ({
  currentScene,
  onSelectPreset,
  onCustomImageUpload,
  isAnalyzing,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onCustomImageUpload(dataUrl, file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-3 sm:p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-1.5">
          <ImageIcon className="h-3.5 w-3.5 text-sky-500" />
          Environment & Scenarios
        </h3>
        <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5" /> 5 Presets
        </span>
      </div>

      {/* Preset Cards List (Mobile compact, desktop full) */}
      <div className="space-y-1.5 max-h-48 sm:max-h-56 overflow-y-auto pr-1 scrollbar-thin">
        {DEMO_SCENES.map((scene, index) => {
          const isSelected = currentScene.id === scene.id;

          return (
            <button
              key={scene.id}
              onClick={() => onSelectPreset(scene)}
              disabled={isAnalyzing}
              className={`w-full flex items-center gap-2.5 p-1.5 sm:p-2 rounded-xl text-left transition-all cursor-pointer group ${
                isSelected
                  ? 'border border-amber-500/90 dark:border-amber-400/80 bg-amber-50 dark:bg-amber-950/40 ring-1 ring-amber-400/30'
                  : 'border dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {/* Thumbnail */}
              <div className="relative h-10 w-14 sm:h-12 sm:w-16 shrink-0 rounded-lg overflow-hidden border dark:border-slate-700/80 border-slate-200">
                <img
                  src={scene.imageUrl}
                  alt={scene.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-0.5 right-0.5 text-[8.5px] font-mono font-bold bg-slate-950/90 text-white px-1 rounded">
                  #{index + 1}
                </span>
              </div>

              {/* Title & Category */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4
                    className={`text-xs font-bold truncate ${
                      isSelected
                        ? 'text-amber-800 dark:text-amber-300'
                        : 'dark:text-slate-200 text-slate-800 group-hover:text-sky-600 dark:group-hover:text-white'
                    }`}
                  >
                    {scene.title}
                  </h4>
                </div>
                <p className="text-[10px] dark:text-slate-400 text-slate-500 line-clamp-1 mt-0.5 hidden sm:block">
                  {scene.description}
                </p>
                <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1">
                  <span className="text-[9px] font-mono text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-1.5 py-0.2 rounded border border-sky-200 dark:border-sky-800/40 font-semibold">
                    Interest: {scene.analysis.canineInterestIndex}/100
                  </span>
                  <span className="text-[9px] font-mono dark:text-slate-400 text-slate-500">
                    {scene.analysis.scentVectors.length} scents
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Upload Custom Photo */}
      <div className="border-t dark:border-slate-800 border-slate-200 pt-2.5">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isAnalyzing}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-dashed dark:border-sky-500/60 border-sky-400 dark:bg-sky-950/20 bg-sky-50 text-xs font-bold text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-950/40 transition-all cursor-pointer shadow-xs group"
        >
          <Upload className="h-3.5 w-3.5 group-hover:-translate-y-0.5 transition-transform" />
          <span>Upload Custom Dog Photo</span>
        </button>
      </div>
    </div>
  );
};
