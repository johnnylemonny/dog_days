import React, { useState } from 'react';
import { EnrichmentProtocol } from '../../types';
import { Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnrichmentPlanProps {
  protocols: EnrichmentProtocol[];
}

export const EnrichmentPlan: React.FC<EnrichmentPlanProps> = ({ protocols }) => {
  const [completedDrills, setCompletedDrills] = useState<Record<string, boolean>>({});

  const handleToggleDrill = (title: string) => {
    setCompletedDrills((prev) => {
      const isDone = !prev[title];
      if (isDone) {
        // Trigger celebratory confetti burst
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#FFD166', '#118AB2', '#06D6A0'],
        });
      }
      return { ...prev, [title]: isDone };
    });
  };

  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-emerald-500" />
          Fun Brain Games & Training Drills
        </h3>
        <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800/40 px-2 py-0.5 rounded-full font-bold">
          {protocols.length} Activities
        </span>
      </div>

      {/* Protocols List */}
      <div className="space-y-2.5">
        {protocols.map((protocol, idx) => {
          const isDone = !!completedDrills[protocol.title];

          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border transition-all ${
                isDone
                  ? 'border-emerald-500/60 dark:bg-emerald-950/20 bg-emerald-50/60'
                  : 'dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <h4
                    className={`text-xs font-bold ${
                      isDone
                        ? 'text-emerald-800 dark:text-emerald-400 line-through'
                        : 'dark:text-slate-200 text-slate-800'
                    }`}
                  >
                    {protocol.title}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] font-mono dark:text-slate-400 text-slate-500 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {protocol.durationMinutes} min
                    </span>
                    <span>•</span>
                    <span className="capitalize">{protocol.difficulty} level</span>
                  </div>
                </div>

                {/* Mark Done Button */}
                <button
                  onClick={() => handleToggleDrill(protocol.title)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs ${
                    isDone
                      ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                      : 'border dark:border-slate-700 border-slate-300 hover:border-emerald-500 dark:bg-slate-900 bg-white dark:text-slate-300 text-slate-700'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{isDone ? 'Completed!' : 'Mark Done'}</span>
                </button>
              </div>

              {/* Instructions */}
              <p
                className={`text-[11px] leading-relaxed mt-1.5 ${
                  isDone ? 'dark:text-slate-400 text-slate-500' : 'dark:text-slate-300 text-slate-600'
                }`}
              >
                {protocol.instructions}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
