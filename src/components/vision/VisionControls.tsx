import React from 'react';
import { VisionFilterState, DichromacyMode } from '../../types';
import {
  Eye,
  Sliders,
  Moon,
  Zap,
  Search,
  Wind,
  Radio,
  AlertTriangle,
} from 'lucide-react';

interface VisionControlsProps {
  filterState: VisionFilterState;
  onChange: (updater: (prev: VisionFilterState) => VisionFilterState) => void;
}

export const VisionControls: React.FC<VisionControlsProps> = ({
  filterState,
  onChange,
}) => {
  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-4">
      {/* Title */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-2">
          <Eye className="h-4 w-4 text-amber-500" />
          Dog Vision & Senses Controls
        </h3>
        <span className="text-[10px] font-mono font-bold text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/70 border border-sky-200 dark:border-sky-800/40 px-2 py-0.5 rounded-full">
          Optical Simulation
        </span>
      </div>

      {/* Dichromacy Mode Switcher */}
      <div>
        <label className="text-[11px] font-semibold dark:text-slate-400 text-slate-600 mb-1.5 flex items-center justify-between">
          <span>Color Vision Mode</span>
          <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">
            {filterState.dichromacyMode === 'canine_dichromacy'
              ? 'Blue-Yellow Dog Spectrum'
              : filterState.dichromacyMode}
          </span>
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'canine_dichromacy', label: 'True Dog Vision' },
              { id: 'protanopia', label: 'Red-Blind Spectrum' },
              { id: 'deuteranopia', label: 'Green-Blind Spectrum' },
              { id: 'full_spectrum', label: 'Human Full Color' },
            ] as { id: DichromacyMode; label: string }[]
          ).map((mode) => (
            <button
              key={mode.id}
              onClick={() =>
                onChange((prev) => ({ ...prev, dichromacyMode: mode.id }))
              }
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-left transition-all cursor-pointer ${
                filterState.dichromacyMode === mode.id
                  ? 'border border-amber-500 dark:border-amber-400/80 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 font-bold shadow-xs'
                  : 'border dark:border-slate-800 border-slate-200 dark:bg-slate-950/60 bg-slate-50 dark:text-slate-400 text-slate-600 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Acuity Slider (20/75 Blur) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold dark:text-slate-300 text-slate-700 flex items-center gap-1.5">
            <Sliders className="h-3.5 w-3.5 text-sky-500" />
            Dog Visual Clarity (20/75 Blur)
          </span>
          <span className="font-mono text-xs text-sky-600 dark:text-sky-400 font-bold">
            {filterState.acuityBlur === 0
              ? 'Off (Human 20/20)'
              : `20/${Math.round(20 + filterState.acuityBlur * 11)} (Dog Vision)`}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="8"
          step="0.5"
          value={filterState.acuityBlur}
          onChange={(e) =>
            onChange((prev) => ({
              ...prev,
              acuityBlur: parseFloat(e.target.value),
            }))
          }
          className="w-full accent-amber-500 cursor-pointer h-1.5 dark:bg-slate-800 bg-slate-200 rounded-lg"
        />
        <div className="flex justify-between text-[9.5px] dark:text-slate-500 text-slate-400 font-mono">
          <span>Human Crisp (20/20)</span>
          <span>True Dog Vision (~20/75)</span>
          <span>Heavy Blur</span>
        </div>
      </div>

      {/* Tapetum Lucidum (Night Vision Retro-Reflection) */}
      <div className="space-y-2 border-t dark:border-slate-800 border-slate-200 pt-3">
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs font-semibold dark:text-slate-300 text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={filterState.tapetumLucidum}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  tapetumLucidum: e.target.checked,
                }))
              }
              className="accent-amber-500 h-4 w-4 rounded cursor-pointer"
            />
            <span className="flex items-center gap-1.5">
              <Moon className="h-3.5 w-3.5 text-amber-500" />
              Tapetum Lucidum (Night Vision Boost)
            </span>
          </label>
          <span className="text-[10px] dark:text-slate-400 text-slate-500 font-mono">
            {filterState.tapetumLucidum ? 'Active' : 'Off'}
          </span>
        </div>

        {filterState.tapetumLucidum && (
          <div className="pl-6 space-y-1">
            <div className="flex items-center justify-between text-[10.5px] dark:text-slate-400 text-slate-600">
              <span>Night Glow Sensitivity</span>
              <span className="font-mono text-amber-600 dark:text-amber-400 font-bold">
                {Math.round(filterState.tapetumIntensity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={filterState.tapetumIntensity}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  tapetumIntensity: parseFloat(e.target.value),
                }))
              }
              className="w-full accent-amber-500 cursor-pointer h-1 dark:bg-slate-800 bg-slate-200 rounded-lg"
            />
          </div>
        )}
      </div>

      {/* Motion Boost & Loupe Quick Toggles */}
      <div className="grid grid-cols-2 gap-2 border-t dark:border-slate-800 border-slate-200 pt-3">
        {/* Motion Boost */}
        <button
          onClick={() =>
            onChange((prev) => ({
              ...prev,
              motionSensitivityBoost: !prev.motionSensitivityBoost,
            }))
          }
          className={`flex items-center gap-2 p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            filterState.motionSensitivityBoost
              ? 'border border-amber-500 dark:border-amber-400/80 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 font-bold'
              : 'border dark:border-slate-800 border-slate-200 dark:bg-slate-950/60 bg-slate-50 dark:text-slate-400 text-slate-600 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          <Zap className="h-3.5 w-3.5 text-amber-500" />
          <span>80Hz Motion Boost</span>
        </button>

        {/* Spectrum Loupe */}
        <button
          onClick={() =>
            onChange((prev) => ({
              ...prev,
              loupeEnabled: !prev.loupeEnabled,
            }))
          }
          className={`flex items-center gap-2 p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            filterState.loupeEnabled
              ? 'border border-sky-500 dark:border-sky-400/80 bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-300 font-bold'
              : 'border dark:border-slate-800 border-slate-200 dark:bg-slate-950/60 bg-slate-50 dark:text-slate-400 text-slate-600 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
        >
          <Search className="h-3.5 w-3.5 text-sky-500" />
          <span>Color Loupe (L)</span>
        </button>
      </div>

      {/* Multimodal Telemetry Overlays */}
      <div className="border-t dark:border-slate-800 border-slate-200 pt-3 space-y-2">
        <span className="text-[11px] font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider block">
          Interactive Map Overlays
        </span>
        <div className="flex items-center gap-2">
          {/* Scent Heatmap */}
          <button
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                showScentHeatmap: !prev.showScentHeatmap,
              }))
            }
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterState.showScentHeatmap
                ? 'bg-amber-400 text-slate-950 shadow-sm font-bold'
                : 'border dark:border-slate-800 border-slate-200 dark:bg-slate-950 bg-slate-50 dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            <span>Scents (H)</span>
          </button>

          {/* Acoustic Waves */}
          <button
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                showAcousticWaves: !prev.showAcousticWaves,
              }))
            }
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterState.showAcousticWaves
                ? 'bg-sky-400 text-slate-950 shadow-sm font-bold'
                : 'border dark:border-slate-800 border-slate-200 dark:bg-slate-950 bg-slate-50 dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Radio className="h-3.5 w-3.5" />
            <span>Sounds (S)</span>
          </button>

          {/* Hazards */}
          <button
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                showHazards: !prev.showHazards,
              }))
            }
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterState.showHazards
                ? 'bg-rose-500 text-white shadow-sm font-bold'
                : 'border dark:border-slate-800 border-slate-200 dark:bg-slate-950 bg-slate-50 dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Hazards (Z)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
