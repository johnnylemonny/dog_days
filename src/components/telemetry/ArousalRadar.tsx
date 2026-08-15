import React from 'react';
import { Activity, Heart, Flame } from 'lucide-react';
import { ArousalCategory } from '../../types';

interface ArousalRadarProps {
  canineInterestIndex: number; // 0 - 100
  arousalLevel: number; // 0 - 100
  arousalCategory: ArousalCategory;
  estimatedHeartRateBpm: number;
}

export const ArousalRadar: React.FC<ArousalRadarProps> = ({
  canineInterestIndex,
  arousalLevel,
  arousalCategory,
  estimatedHeartRateBpm,
}) => {
  const getArousalBadge = (category: ArousalCategory) => {
    switch (category) {
      case 'calm':
        return {
          label: 'Calm & Content',
          bg: 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-300 dark:border-emerald-700/60 text-emerald-700 dark:text-emerald-400',
        };
      case 'engaged':
        return {
          label: 'Alert & Curious',
          bg: 'bg-sky-50 dark:bg-sky-950/70 border-sky-300 dark:border-sky-700/60 text-sky-700 dark:text-sky-400',
        };
      case 'overstimulated':
        return {
          label: 'Sensory Overload',
          bg: 'bg-amber-50 dark:bg-amber-950/70 border-amber-300 dark:border-amber-700/60 text-amber-700 dark:text-amber-400',
        };
      case 'reactive':
        return {
          label: 'High Reaction State',
          bg: 'bg-rose-50 dark:bg-rose-950/70 border-rose-300 dark:border-rose-700/60 text-rose-700 dark:text-rose-400',
        };
      default:
        return {
          label: 'Balanced',
          bg: 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300',
        };
    }
  };

  const badge = getArousalBadge(arousalCategory);

  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-2">
          <Activity className="h-4 w-4 text-sky-500" />
          Dog Arousal & Heart Pulse
        </h3>
        <span
          className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full border ${badge.bg}`}
        >
          {badge.label}
        </span>
      </div>

      {/* Main Metrics 2-Column */}
      <div className="grid grid-cols-2 gap-3">
        {/* Sensory Magnetism (Interest) */}
        <div className="rounded-xl border dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50 p-3 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider dark:text-slate-400 text-slate-500 font-bold">
              Curiosity Level
            </span>
            <Flame className="h-3.5 w-3.5 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-amber-500 dark:text-amber-400 font-mono">
              {canineInterestIndex}
            </span>
            <span className="text-[10px] dark:text-slate-400 text-slate-500 font-mono">/100</span>
          </div>
          {/* Progress Bar */}
          <div className="h-1.5 w-full rounded-full dark:bg-slate-800 bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${canineInterestIndex}%` }}
            />
          </div>
        </div>

        {/* Heart Telemetry */}
        <div className="rounded-xl border dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50 p-3 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider dark:text-slate-400 text-slate-500 font-bold">
              Heart Rate
            </span>
            <Heart className="h-3.5 w-3.5 text-rose-500 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
              ~{estimatedHeartRateBpm}
            </span>
            <span className="text-[10px] dark:text-slate-400 text-slate-500 font-mono">BPM</span>
          </div>
          {/* Heart Rate Indicator Bar */}
          <div className="h-1.5 w-full rounded-full dark:bg-slate-800 bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, Math.max(10, ((estimatedHeartRateBpm - 60) / 120) * 100))}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Arousal Gauge Bar */}
      <div className="space-y-1 pt-1">
        <div className="flex items-center justify-between text-[10.5px]">
          <span className="dark:text-slate-400 text-slate-600 font-medium">Emotional Excitement Level:</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {arousalLevel}%
          </span>
        </div>
        <div className="h-2 w-full rounded-full dark:bg-slate-800 bg-slate-200 overflow-hidden p-0.5">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              arousalLevel > 75
                ? 'bg-gradient-to-r from-amber-400 to-rose-500'
                : arousalLevel > 40
                ? 'bg-gradient-to-r from-emerald-400 to-sky-400'
                : 'bg-emerald-400'
            }`}
            style={{ width: `${arousalLevel}%` }}
          />
        </div>
        <p className="text-[10px] dark:text-slate-400 text-slate-500 italic mt-1">
          {arousalLevel > 75
            ? 'High excitement. Great time for a calming snuffle search.'
            : arousalLevel > 40
            ? 'Optimal learning state. Curious and eager to explore.'
            : 'Calm and rested pack state.'}
        </p>
      </div>
    </div>
  );
};
