import React from 'react';
import { ScentVector } from '../../types';
import { Wind } from 'lucide-react';

interface ScentRadarCardProps {
  scentVectors: ScentVector[];
  selectedVectorId: string | null;
  onSelectVector: (id: string | null) => void;
}

export const ScentRadarCard: React.FC<ScentRadarCardProps> = ({
  scentVectors,
  selectedVectorId,
  onSelectVector,
}) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Wind className="h-4 w-4 text-amber-400" />
          Olfactory Scent Vectors ({scentVectors.length})
        </h3>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-950/70 border border-amber-800/40 px-2 py-0.5 rounded-full">
          Vomeronasal Organ
        </span>
      </div>

      {/* Scent Vector List */}
      <div className="space-y-2 max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
        {scentVectors.map((scent) => {
          const isSelected = selectedVectorId === scent.id;

          const categoryColors = {
            food: 'text-amber-400 border-amber-500/40 bg-amber-950/30',
            pheromone: 'text-pink-400 border-pink-500/40 bg-pink-950/30',
            human: 'text-sky-400 border-sky-500/40 bg-sky-950/30',
            nature: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/30',
            decay: 'text-purple-400 border-purple-500/40 bg-purple-950/30',
          };

          const currentStyle =
            categoryColors[scent.category] || categoryColors.nature;

          return (
            <div
              key={scent.id}
              onClick={() =>
                onSelectVector(isSelected ? null : scent.id)
              }
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-amber-400 bg-amber-950/40 ring-2 ring-amber-400/30'
                  : 'border-slate-800/80 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Wind className="h-3.5 w-3.5 text-amber-400" />
                  {scent.label}
                </span>
                <span
                  className={`text-[9.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${currentStyle}`}
                >
                  {scent.category}
                </span>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed mt-1.5">
                {scent.description}
              </p>

              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mt-2 pt-2 border-t border-slate-800/60">
                <span className="flex items-center gap-1">
                  Intensity: <strong className="text-amber-400">{scent.intensity}%</strong>
                </span>
                <span className="capitalize">
                  Freshness: <strong className="text-slate-200">{scent.freshness}</strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
