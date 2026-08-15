import React from 'react';
import { HazardItem } from '../../types';
import { ShieldAlert, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface HazardSafetyCardProps {
  hazards: HazardItem[];
}

export const HazardSafetyCard: React.FC<HazardSafetyCardProps> = ({
  hazards,
}) => {
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/70 border-rose-300 dark:border-rose-800/40';
      case 'medium':
        return 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/70 border-amber-300 dark:border-amber-800/40';
      default:
        return 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/70 border-sky-300 dark:border-sky-800/40';
    }
  };

  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-rose-500" />
          Paws & Safety: Floor Grip & Hazards
        </h3>
        <span className="text-[10px] font-mono text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/70 border border-rose-300 dark:border-rose-800/40 px-2 py-0.5 rounded-full font-bold">
          {hazards.length} Safety Notes
        </span>
      </div>

      {/* Hazards List */}
      <div className="space-y-2.5">
        {hazards.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-xl border dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                {item.hazard}
              </span>
              <span
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border font-bold ${getSeverityStyle(
                  item.severity
                )}`}
              >
                {item.severity} Risk
              </span>
            </div>

            {/* Recommendation */}
            <div className="flex items-start gap-1.5 text-[11px] text-emerald-800 dark:text-emerald-300 dark:bg-emerald-950/30 bg-emerald-50/80 p-2 rounded-lg border dark:border-emerald-800/30 border-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
              <span className="leading-snug">{item.recommendation}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
