import React from 'react';
import { SpectrumColorSample } from '../../types';

interface SpectrumLoupeProps {
  x: number; // container coordinate X
  y: number; // container coordinate Y
  sample: SpectrumColorSample | null;
  visible: boolean;
}

export const SpectrumLoupe: React.FC<SpectrumLoupeProps> = ({
  x,
  y,
  sample,
  visible,
}) => {
  if (!visible || !sample) return null;

  const { humanRgb, canineRgb, dominantWavelengthNm, caninePerceptionNote } = sample;

  const humanHex = `#${((1 << 24) + (humanRgb.r << 16) + (humanRgb.g << 8) + humanRgb.b).toString(16).slice(1)}`;
  const canineHex = `#${((1 << 24) + (canineRgb.r << 16) + (canineRgb.g << 8) + canineRgb.b).toString(16).slice(1)}`;

  return (
    <div
      className="pointer-events-none absolute z-20 transition-transform duration-75 ease-out"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -120%)',
      }}
    >
      <div className="w-64 rounded-xl border transition-colors dark:border-slate-700/80 border-slate-300 dark:bg-slate-950/95 bg-white/95 p-3 shadow-2xl backdrop-blur-md text-xs dark:text-slate-200 text-slate-800">
        {/* Loupe Header */}
        <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2 mb-2">
          <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
            Biophysical Spectrum Probe
          </span>
          <span className="font-mono text-[10px] text-sky-700 dark:text-sky-300 font-bold dark:bg-sky-950/60 bg-sky-50 px-1.5 py-0.5 rounded border dark:border-sky-800/40 border-sky-200">
            ~{dominantWavelengthNm} nm
          </span>
        </div>

        {/* Color Comparison Swatches */}
        <div className="grid grid-cols-2 gap-2 mb-2.5">
          {/* Human Trichromacy */}
          <div className="rounded-lg border dark:border-slate-800 border-slate-200 dark:bg-slate-900/80 bg-slate-50 p-2">
            <div className="text-[10px] font-semibold dark:text-slate-400 text-slate-500 mb-1">
              Human Eye
            </div>
            <div className="flex items-center gap-2">
              <div
                className="h-6 w-6 rounded-md border border-black/10 dark:border-white/20 shadow-inner"
                style={{ backgroundColor: humanHex }}
              />
              <span className="font-mono text-[11px] dark:text-slate-300 text-slate-700 uppercase font-semibold">
                {humanHex}
              </span>
            </div>
          </div>

          {/* Canine Dichromacy */}
          <div className="rounded-lg border dark:border-amber-900/40 border-amber-200 dark:bg-amber-950/20 bg-amber-50/60 p-2">
            <div className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 mb-1">
              Dog Eye
            </div>
            <div className="flex items-center gap-2">
              <div
                className="h-6 w-6 rounded-md border border-amber-400/40 shadow-inner"
                style={{ backgroundColor: canineHex }}
              />
              <span className="font-mono text-[11px] text-amber-700 dark:text-amber-300 uppercase font-semibold">
                {canineHex}
              </span>
            </div>
          </div>
        </div>

        {/* Biological Explanation Note */}
        <p className="text-[10.5px] leading-relaxed dark:text-slate-300 text-slate-600 dark:bg-slate-900/60 bg-slate-100 p-2 rounded-md border dark:border-slate-800/70 border-slate-200">
          {caninePerceptionNote}
        </p>
      </div>
    </div>
  );
};
