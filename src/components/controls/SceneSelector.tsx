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
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-sky-400" />
          Scene & Environment
        </h3>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-800/40 px-2 py-0.5 rounded-full flex items-center gap-1">
          <Sparkles className="h-2.5 w-2.5" /> 5 Pre-Analyzed Presets
        </span>
      </div>

      {/* Preset Cards List */}
      <div className="space-y-2 max-h-56 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
        {DEMO_SCENES.map((scene, index) => {
          const isSelected = currentScene.id === scene.id;

          return (
            <button
              key={scene.id}
              onClick={() => onSelectPreset(scene)}
              disabled={isAnalyzing}
              className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-all cursor-pointer group ${
                isSelected
                  ? 'border border-amber-400/80 bg-amber-950/40 ring-1 ring-amber-400/30'
                  : 'border border-slate-800/80 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/50'
              }`}
            >
              {/* Thumbnail */}
              <div className="relative h-12 w-16 shrink-0 rounded-lg overflow-hidden border border-slate-700/80">
                <img
                  src={scene.imageUrl}
                  alt={scene.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-0.5 right-0.5 text-[9px] font-mono font-bold bg-slate-950/90 text-slate-300 px-1 rounded">
                  #{index + 1}
                </span>
              </div>

              {/* Title & Category */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4
                    className={`text-xs font-bold truncate ${
                      isSelected ? 'text-amber-300' : 'text-slate-200 group-hover:text-white'
                    }`}
                  >
                    {scene.title}
                  </h4>
                </div>
                <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                  {scene.description}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-mono text-sky-400 bg-sky-950/60 px-1.5 py-0.2 rounded border border-sky-800/40">
                    Interest: {scene.analysis.canineInterestIndex}/100
                  </span>
                  <span className="text-[9px] font-mono text-slate-400">
                    {scene.analysis.scentVectors.length} scents
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Upload Custom Photo or Take Picture */}
      <div className="border-t border-slate-800/80 pt-3">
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
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-sky-500/60 bg-sky-950/20 text-xs font-bold text-sky-300 hover:bg-sky-950/40 hover:border-sky-400 transition-all cursor-pointer shadow-sm group"
        >
          <Upload className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
          <span>Upload Custom Dog Environment Photo</span>
        </button>
      </div>
    </div>
  );
};
