import React from 'react';
import { AcousticVector } from '../../types';
import { Radio, Volume2 } from 'lucide-react';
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
  const handlePlaySound = (e: React.MouseEvent, vector: AcousticVector) => {
    e.stopPropagation();
    if (!soundEnabled) return;

    if (vector.frequencyType === 'ultrasound' || vector.frequencyHz > 15000) {
      playCanineAcousticTone('ultrasound_whistle', 1.2);
    } else if (vector.frequencyHz > 4000) {
      playCanineAcousticTone('appliance_whine', 1.0);
    } else {
      playCanineAcousticTone('calming_hum', 1.5);
    }
  };

  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-2">
          <Radio className="h-4 w-4 text-sky-500" />
          Secret Sounds (High-Frequency Hearing)
        </h3>
        <span className="text-[10px] font-mono text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/70 border border-sky-300 dark:border-sky-800/40 px-2 py-0.5 rounded-full font-bold">
          40 Hz - 65 kHz Range
        </span>
      </div>

      {/* Sounds List */}
      <div className="space-y-2">
        {acousticVectors.map((vector) => {
          const isSelected = selectedVectorId === vector.id;

          return (
            <button
              key={vector.id}
              onClick={() => onSelectVector(isSelected ? null : vector.id)}
              className={`w-full p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                isSelected
                  ? 'border-sky-500 dark:border-sky-400/80 bg-sky-50 dark:bg-sky-950/40 ring-1 ring-sky-400/30'
                  : 'dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold dark:text-slate-200 text-slate-800 flex items-center gap-1.5 truncate">
                  <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
                  {vector.source}
                </span>

                {/* Simulate Tone Button */}
                {soundEnabled && (
                  <button
                    onClick={(e) => handlePlaySound(e, vector)}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-500 hover:bg-sky-400 text-slate-950 text-[10px] font-bold transition-colors shrink-0 shadow-xs cursor-pointer"
                    title="Simulate Sound in Web Audio (Tone & Pitch)"
                  >
                    <Volume2 className="h-3 w-3" />
                    <span>Play Tone</span>
                  </button>
                )}
              </div>

              <p className="text-[11px] dark:text-slate-400 text-slate-600 line-clamp-2 leading-relaxed">
                {vector.description}
              </p>

              {/* Frequency & Loudness */}
              <div className="flex items-center justify-between mt-2 pt-2 border-t dark:border-slate-800/80 border-slate-200/80 text-[10px] font-mono">
                <span className="text-sky-700 dark:text-sky-400 font-bold">
                  Frequency: {vector.frequencyHz > 1000 ? `${(vector.frequencyHz / 1000).toFixed(1)} kHz` : `${vector.frequencyHz} Hz`}
                </span>
                <span className="dark:text-slate-400 text-slate-500 font-medium">
                  {vector.intensityDb} dB • {vector.stressFactor}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
