import React, { useState } from 'react';
import { CanineMonologue, BreedProfile } from '../../types';
import { Volume2, VolumeX, MessageSquareHeart, Sparkles } from 'lucide-react';
import { speakCanineMonologue, stopCanineSpeech } from '../../lib/audio/canineAcoustics';

interface CanineMonologueCardProps {
  monologue: CanineMonologue;
  breed: BreedProfile;
  soundEnabled: boolean;
}

export const CanineMonologueCard: React.FC<CanineMonologueCardProps> = ({
  monologue,
  breed,
  soundEnabled,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleSpeech = () => {
    if (isPlaying) {
      stopCanineSpeech();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const fullText = `${monologue.headline}. ${monologue.thoughtStream.join('. ')}`;
      speakCanineMonologue(fullText, () => setIsPlaying(false));
    }
  };

  return (
    <div className="rounded-2xl border transition-colors dark:border-amber-500/30 border-amber-300 dark:bg-amber-950/20 bg-amber-50/70 p-4 shadow-sm backdrop-blur-md relative overflow-hidden group">
      {/* Decorative Glow Accent */}
      <div className="absolute top-0 right-0 h-28 w-28 bg-gradient-to-bl from-amber-400/10 via-amber-500/5 to-transparent rounded-bl-full pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500 text-slate-950 shadow-xs">
            <MessageSquareHeart className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              Dog Mind Stream (What Your Dog Thinks)
            </h3>
            <span className="text-[10px] dark:text-slate-400 text-slate-600">
              First-dog perspective • {breed.name}
            </span>
          </div>
        </div>

        {/* Read Aloud Button */}
        {soundEnabled && (
          <button
            onClick={handleToggleSpeech}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs ${
              isPlaying
                ? 'bg-rose-500 text-white animate-pulse'
                : 'border border-amber-400/80 bg-amber-400 text-slate-950 hover:bg-amber-300'
            }`}
            title="Listen to Dog Thoughts in Natural English (M)"
          >
            {isPlaying ? (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span>Read Aloud</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Inner Thought Headline */}
      <div className="rounded-xl border dark:border-amber-500/30 border-amber-200 dark:bg-slate-950/60 bg-white p-3.5 shadow-xs mb-3">
        <p className="text-xs sm:text-sm font-black italic dark:text-amber-200 text-amber-900 leading-relaxed">
          {monologue.headline}
        </p>
      </div>

      {/* Thought Stream Items */}
      <div className="space-y-1.5 mb-3.5">
        <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1">
          <Sparkles className="h-3 w-3" /> Live Sensory Flow:
        </span>
        {monologue.thoughtStream.map((thought, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2 text-xs dark:text-slate-300 text-slate-700 dark:bg-slate-900/60 bg-white/80 p-2 rounded-lg border dark:border-slate-800 border-amber-100"
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-[10px] font-mono font-bold text-amber-700 dark:text-amber-400">
              {idx + 1}
            </span>
            <span className="leading-snug">{thought}</span>
          </div>
        ))}
      </div>

      {/* Primary Focus & Tail Wag Prediction */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-2 border-t dark:border-amber-500/20 border-amber-200">
        <div className="rounded-lg dark:bg-slate-950/50 bg-white/90 p-2 border dark:border-slate-800/80 border-amber-100">
          <span className="text-[10px] font-mono dark:text-slate-400 text-slate-500 uppercase block mb-0.5 font-bold">
            Attention Magnet
          </span>
          <span className="font-semibold text-sky-700 dark:text-sky-300">
            {monologue.primaryFocus}
          </span>
        </div>

        <div className="rounded-lg dark:bg-slate-950/50 bg-white/90 p-2 border dark:border-slate-800/80 border-amber-100">
          <span className="text-[10px] font-mono dark:text-slate-400 text-slate-500 uppercase block mb-0.5 font-bold">
            Tail Wag & Mood
          </span>
          <span className="font-semibold text-emerald-700 dark:text-emerald-300">
            {monologue.tailWagPrediction}
          </span>
        </div>
      </div>
    </div>
  );
};
