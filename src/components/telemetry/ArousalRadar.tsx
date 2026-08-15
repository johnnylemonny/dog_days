import React from 'react';
import { ArousalCategory } from '../../types';
import { Activity, Heart, Flame } from 'lucide-react';

interface ArousalRadarProps {
  arousalLevel: number;
  interestIndex: number;
  category: ArousalCategory;
  heartRateBpm: number;
}

export const ArousalRadar: React.FC<ArousalRadarProps> = ({
  arousalLevel,
  interestIndex,
  category,
  heartRateBpm,
}) => {
  const categoryConfig: Record<
    ArousalCategory,
    { label: string; bg: string; text: string; border: string; desc: string }
  > = {
    calm: {
      label: 'Calm & Grounded',
      bg: 'bg-emerald-950/60',
      text: 'text-emerald-300',
      border: 'border-emerald-500/50',
      desc: 'Resting parasympathetic tone. Ready for gentle mental work.',
    },
    engaged: {
      label: 'Alert & Focused',
      bg: 'bg-sky-950/60',
      text: 'text-sky-300',
      border: 'border-sky-500/50',
      desc: 'Optimal cognitive arousal. High curiosity & learning readiness.',
    },
    overstimulated: {
      label: 'Sensory Overdrive',
      bg: 'bg-amber-950/60',
      text: 'text-amber-300',
      border: 'border-amber-500/50',
      desc: 'High sensory inputs. Needs decompression or structured activity.',
    },
    anxious: {
      label: 'Hyper-Vigilant',
      bg: 'bg-orange-950/60',
      text: 'text-orange-300',
      border: 'border-orange-500/50',
      desc: 'Elevated cortisol and startle readiness. Seek calm perimeter.',
    },
    reactive: {
      label: 'Peak Adrenaline Drive',
      bg: 'bg-rose-950/60',
      text: 'text-rose-300',
      border: 'border-rose-500/50',
      desc: 'Sympathetic arousal spike. Instant kinetic response triggered.',
    },
  };

  const currentCfg = categoryConfig[category] || categoryConfig.engaged;

  // Heartbeat animation duration based on BPM (e.g. 100 bpm = 0.6s per beat)
  const beatDuration = (60 / Math.max(50, heartRateBpm)).toFixed(2);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Activity className="h-4 w-4 text-sky-400" />
          Neuro-Arousal & Biometrics
        </h3>
        <span
          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${currentCfg.bg} ${currentCfg.text} ${currentCfg.border}`}
        >
          {currentCfg.label}
        </span>
      </div>

      {/* Dual Metric Gauges */}
      <div className="grid grid-cols-2 gap-3">
        {/* Canine Interest Index */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-slate-400 uppercase">
              Sensory Magnetism
            </span>
            <Flame className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="my-1 flex items-baseline gap-1">
            <span className="text-2xl font-black text-amber-400 font-mono">
              {interestIndex}
            </span>
            <span className="text-xs text-slate-500 font-mono">/100</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full transition-all duration-500"
              style={{ width: `${interestIndex}%` }}
            />
          </div>
        </div>

        {/* Estimated Heart Rate */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-slate-400 uppercase">
              Heart Telemetry
            </span>
            <Heart
              className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse"
              style={{ animationDuration: `${beatDuration}s` }}
            />
          </div>
          <div className="my-1 flex items-baseline gap-1">
            <span className="text-2xl font-black text-rose-400 font-mono">
              ~{heartRateBpm}
            </span>
            <span className="text-xs text-slate-500 font-mono">BPM</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, ((heartRateBpm - 50) / 130) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Arousal Meter Level Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-slate-400">Cortisol & Arousal Potential:</span>
          <span className="font-mono text-sky-400 font-bold">{arousalLevel}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden p-0.5">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 rounded-full transition-all duration-500"
            style={{ width: `${arousalLevel}%` }}
          />
        </div>
        <p className="text-[10.5px] text-slate-400 italic">
          {currentCfg.desc}
        </p>
      </div>
    </div>
  );
};
