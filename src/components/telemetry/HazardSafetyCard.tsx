import React from 'react';
import { HazardItem } from '../../types';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface HazardSafetyCardProps {
  hazards: HazardItem[];
  selectedVectorId: string | null;
  onSelectVector: (id: string | null) => void;
}

export const HazardSafetyCard: React.FC<HazardSafetyCardProps> = ({
  hazards,
  selectedVectorId,
  onSelectVector,
}) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-rose-400" />
          Biomechanical Hazards & Ergonomics ({hazards.length})
        </h3>
        <span className="text-[10px] font-mono text-rose-400 bg-rose-950/70 border border-rose-800/40 px-2 py-0.5 rounded-full">
          Safety Audit
        </span>
      </div>

      {/* Hazards List */}
      <div className="space-y-2">
        {hazards.map((hazard) => {
          const isSelected = selectedVectorId === hazard.id;

          const severityClass = {
            low: 'bg-slate-900 text-slate-300 border-slate-700',
            medium: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
            high: 'bg-orange-950/60 text-orange-300 border-orange-500/40',
            critical: 'bg-rose-950/60 text-rose-300 border-rose-500/40 font-bold',
          }[hazard.severity];

          return (
            <div
              key={hazard.id}
              onClick={() => onSelectVector(isSelected ? null : hazard.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-rose-400 bg-rose-950/40 ring-2 ring-rose-400/30'
                  : 'border-slate-800/80 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                  {hazard.hazard}
                </span>
                <span
                  className={`text-[9.5px] font-mono uppercase px-1.5 py-0.5 rounded border ${severityClass}`}
                >
                  {hazard.severity} Risk
                </span>
              </div>

              {/* Actionable recommendation */}
              <div className="mt-2 bg-slate-900/80 p-2 rounded-lg border border-slate-800 flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-[10.5px] text-slate-300 leading-snug">
                  <strong>Fix:</strong> {hazard.recommendation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
