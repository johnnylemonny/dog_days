import React from 'react';
import { ScentVector } from '../../types';
import { Wind, Sparkles } from 'lucide-react';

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
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'food':
        return 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/70 border-amber-300 dark:border-amber-800/40';
      case 'pheromone':
        return 'text-pink-700 dark:text-pink-400 bg-pink-50 dark:bg-pink-950/70 border-pink-300 dark:border-pink-800/40';
      case 'human':
        return 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/70 border-sky-300 dark:border-sky-800/40';
      case 'nature':
        return 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 border-emerald-300 dark:border-emerald-800/40';
      default:
        return 'text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/70 border-purple-300 dark:border-purple-800/40';
    }
  };

  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-2">
          <Wind className="h-4 w-4 text-amber-500" />
          Super-Sniffer (Invisible Scent Trails)
        </h3>
        <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-800/40 px-2 py-0.5 rounded-full font-bold">
          {scentVectors.length} Scent Zones
        </span>
      </div>

      {/* Scent Cards List */}
      <div className="space-y-2">
        {scentVectors.map((scent) => {
          const isSelected = selectedVectorId === scent.id;

          return (
            <button
              key={scent.id}
              onClick={() => onSelectVector(isSelected ? null : scent.id)}
              className={`w-full p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                isSelected
                  ? 'border-amber-500 dark:border-amber-400/80 bg-amber-50 dark:bg-amber-950/40 ring-1 ring-amber-400/30'
                  : 'dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold dark:text-slate-200 text-slate-800 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                  {scent.label}
                </span>
                <span
                  className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border font-bold ${getCategoryColor(
                    scent.category
                  )}`}
                >
                  {scent.category}
                </span>
              </div>

              <p className="text-[11px] dark:text-slate-400 text-slate-600 line-clamp-2 leading-relaxed">
                {scent.description}
              </p>

              {/* Intensity & Freshness */}
              <div className="flex items-center justify-between mt-2 pt-2 border-t dark:border-slate-800/80 border-slate-200/80 text-[10px] font-mono">
                <div className="flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold">
                  <Sparkles className="h-3 w-3" />
                  <span>Scent Strength: {scent.intensity}%</span>
                </div>
                <span className="dark:text-slate-400 text-slate-500 capitalize">
                  {scent.freshness}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
