import React, { useState } from 'react';
import { CanineMonologue } from '../../types';
import { Brain, Volume2, Square, Sparkles } from 'lucide-react';
import { speakCanineMonologue, stopCanineSpeech } from '../../lib/audio/canineAcoustics';

interface CanineMonologueCardProps {
  monologue: CanineMonologue;
  breedName: string;
}

export const CanineMonologueCard: React.FC<CanineMonologueCardProps> = ({
  monologue,
  breedName,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleToggleSpeech = () => {
    if (isPlayingAudio) {
      stopCanineSpeech();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      const fullText = `${monologue.headline}. ${monologue.thoughtStream.join('. ')}`;
      speakCanineMonologue(fullText, () => setIsPlayingAudio(false));
    }
  };

  return (
    <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-950/40 via-slate-900/90 to-slate-950 p-4 shadow-xl backdrop-blur-md space-y-3 relative overflow-hidden ring-1 ring-amber-400/20">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-amber-800/40 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20">
            <Brain className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-300">
              Canine Cognitive Stream
            </h3>
            <span className="text-[10px] text-slate-400">
              First-dog perspective ({breedName})
            </span>
          </div>
        </div>

        {/* Read Aloud Button */}
        <button
          onClick={handleToggleSpeech}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
            isPlayingAudio
              ? 'bg-rose-500 text-white animate-pulse'
              : 'border border-amber-500/40 bg-amber-950/40 text-amber-300 hover:bg-amber-900/60'
          }`}
          title="Read internal monologue using Web Speech API"
        >
          {isPlayingAudio ? (
            <>
              <Square className="h-3 w-3" /> Stop Speech
            </>
          ) : (
            <>
              <Volume2 className="h-3 w-3" /> Read Aloud
            </>
          )}
        </button>
      </div>

      {/* Headline Thought */}
      <div className="rounded-xl border border-amber-400/30 bg-amber-950/30 p-3">
        <p className="text-xs font-bold italic text-amber-200 leading-relaxed">
          {monologue.headline}
        </p>
      </div>

      {/* Stream of consciousness list */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-mono font-semibold uppercase text-slate-400 flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-amber-400" /> Sensory Stream Sequence:
        </span>
        {monologue.thoughtStream.map((thought, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80"
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-[9px] font-mono font-bold text-amber-300 mt-0.5">
              {idx + 1}
            </span>
            <p className="leading-snug">{thought}</p>
          </div>
        ))}
      </div>

      {/* Tail Wag & Focus Prediction */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-slate-800/80 pt-2.5 text-[11px]">
        <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
          <span className="text-[9.5px] font-semibold uppercase text-slate-400 block mb-0.5">
            Primary Magnetic Magnet
          </span>
          <span className="font-bold text-sky-300 leading-tight block">
            {monologue.primaryFocus}
          </span>
        </div>

        <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
          <span className="text-[9.5px] font-semibold uppercase text-slate-400 block mb-0.5">
            Tail Wag & Body Posture
          </span>
          <span className="font-bold text-emerald-300 leading-tight block">
            {monologue.tailWagPrediction}
          </span>
        </div>
      </div>
    </div>
  );
};
