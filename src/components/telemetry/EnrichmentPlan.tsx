import React from 'react';
import { EnrichmentProtocol } from '../../types';
import { Sparkles, Clock, Target, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnrichmentPlanProps {
  protocols: EnrichmentProtocol[];
}

export const EnrichmentPlan: React.FC<EnrichmentPlanProps> = ({ protocols }) => {
  const triggerConfetti = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x, y },
      colors: ['#FFD166', '#118AB2', '#06D6A0', '#EF476F'],
    });
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          Enrichment & Decompression Protocols ({protocols.length})
        </h3>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-800/40 px-2 py-0.5 rounded-full">
          Canine Training Drills
        </span>
      </div>

      {/* Protocols List */}
      <div className="space-y-2.5">
        {protocols.map((plan, index) => (
          <div
            key={index}
            className="p-3 rounded-xl border border-slate-800/80 bg-slate-950/70 hover:border-emerald-500/40 transition-all space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-emerald-400" />
                {plan.title}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[9.5px] font-mono text-emerald-300 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40 flex items-center gap-1">
                  <Clock className="h-2.5 w-2.5" /> {plan.durationMinutes} min
                </span>
                <span className="text-[9.5px] font-mono capitalize bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800">
                  {plan.difficulty}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              {plan.instructions}
            </p>

            <div className="flex justify-end pt-1">
              <button
                onClick={triggerConfetti}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-300 text-[10.5px] font-semibold border border-emerald-800/50 transition-colors cursor-pointer"
                title="Mark activity completed with your dog!"
              >
                <CheckCircle className="h-3 w-3" /> Mark Completed
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
