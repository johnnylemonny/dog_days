import React from 'react';
import { AcousticVector } from '../../types';
import { Radio, Play } from 'lucide-react';
import { playCanineAcousticTone } from '../../lib/audio/canineAcoustics';

interface AcousticCardProps {
  acousticVectors: AcousticVector[];
  selectedVectorId: string | null;
  onSelectVector: (id: string | null) => void;
  soundEnabled: boolean;
}

export const AcousticCard: React.FC<AcousticCardProps> = ({
  acousticVectors,
  selectedVectorId,
  onSelectVector,
  soundEnabled,
}) => {
  const handlePlaySound = (
    e: React.MouseEvent,
    vector: AcousticVector
  ) => {
    e.stopPropagation();
    if (!soundEnabled) return;

    if (vector.frequencyHz > 15000) {
      playCanineAcousticTone('ultrasound_whistle', 1.0);
    } else if (vector.frequencyHz > 4000) {
      playCanineAcousticTone('appliance_whine', 1.0);
    } else {
      playCanineAcousticTone('calming_hum', 1.0);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-2">
          <Radio className="h-4 w-4 text-sky-400" />
          Acoustic & Ultrasound Stressors ({acousticVectors.length})
        </h3>
        <span className="text-[10px] font-mono text-sky-400 bg-sky-950/70 border border-sky-800/40 px-2 py-0.5 rounded-full">
          40Hz - 65,000Hz Range
        </span>
      </div>

      {/* Vectors List */}
      <div className="space-y-2">
        {acousticVectors.map((acoustic) => {
          const isSelected = selectedVectorId === acoustic.id;

          const stressBadge = {
            calming: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
            neutral: 'bg-slate-900 text-slate-300 border-slate-700',
            distracting: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
            alarm: 'bg-rose-950/60 text-rose-300 border-rose-500/40 animate-pulse',
          }[acoustic.stressFactor];

          return (
            <div
              key={acoustic.id}
              onClick={() => onSelectVector(isSelected ? null : acoustic.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-sky-400 bg-sky-950/40 ring-2 ring-sky-400/30'
                  : 'border-slate-800/80 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Radio className="h-3.5 w-3.5 text-sky-400" />
                  {acoustic.source}
                </span>
                <span
                  className={`text-[9.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${stressBadge}`}
                >
                  {acoustic.stressFactor}
                </span>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed mt-1.5">
                {acoustic.description}
              </p>

              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mt-2 pt-2 border-t border-slate-800/60">
                <span className="text-sky-300 font-bold flex items-center gap-1">
                  Freq: {acoustic.frequencyHz.toLocaleString()} Hz ({acoustic.intensityDb} dB)
                </span>

                {/* Simulate Tone Button */}
                <button
                  onClick={(e) => handlePlaySound(e, acoustic)}
                  disabled={!soundEnabled}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-sky-950 border border-sky-800/60 text-sky-300 hover:bg-sky-900 text-[10px] font-semibold transition-colors cursor-pointer"
                  title="Simulate acoustic frequency via Web Audio API"
                >
                  <Play className="h-2.5 w-2.5 fill-sky-300" />
                  <span>Simulate Tone</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
