import React from 'react';
import { BreedProfile } from '../../types';
import { BREED_PROFILES } from '../../lib/fixtures/breedProfiles';
import { Dog, Compass, Volume2, ShieldAlert, Zap } from 'lucide-react';

interface BreedSelectorProps {
  selectedBreed: BreedProfile;
  onSelectBreed: (breed: BreedProfile) => void;
  onUpdateBreedTrait: (trait: keyof BreedProfile, value: number) => void;
}

export const BreedSelector: React.FC<BreedSelectorProps> = ({
  selectedBreed,
  onSelectBreed,
  onUpdateBreedTrait,
}) => {
  return (
    <div className="rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-4 shadow-sm dark:shadow-xl backdrop-blur-md space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-800 border-slate-200 pb-2.5">
        <h3 className="text-xs font-black uppercase tracking-wider dark:text-slate-200 text-slate-800 flex items-center gap-2">
          <Dog className="h-4 w-4 text-amber-500" />
          Dog Breed & Personality
        </h3>
        <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400 dark:bg-amber-950/70 bg-amber-50 border dark:border-amber-800/40 border-amber-300 px-2 py-0.5 rounded-full font-bold">
          Breed Profile
        </span>
      </div>

      {/* Preset Breed Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
        {BREED_PROFILES.map((breed) => {
          const isSelected = selectedBreed.id === breed.id;

          return (
            <button
              key={breed.id}
              onClick={() => onSelectBreed(breed)}
              className={`p-2 rounded-xl text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border border-amber-500 dark:border-amber-400/80 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 ring-1 ring-amber-400/30'
                  : 'border dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/60 bg-slate-50 dark:text-slate-300 text-slate-700 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-bold truncate">{breed.name}</div>
              <div className="text-[10px] dark:text-slate-400 text-slate-500 truncate mt-0.5">
                {breed.archetype}
              </div>
            </button>
          );
        })}
      </div>

      {/* Trait Fine-Tuning Sliders */}
      <div className="space-y-2.5 border-t dark:border-slate-800 border-slate-200 pt-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider">
            Natural Dog Instincts
          </span>
          <span className="text-[10px] dark:text-slate-500 text-slate-400 font-mono">Fine-tune</span>
        </div>

        {/* Scent Focus */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold dark:text-slate-300 text-slate-700 flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-amber-500" /> Scent & Sniffing Drive
            </span>
            <span className="font-mono text-amber-600 dark:text-amber-400 font-bold">
              {selectedBreed.scentFocus}/10
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={selectedBreed.scentFocus}
            onChange={(e) =>
              onUpdateBreedTrait('scentFocus', parseInt(e.target.value))
            }
            className="w-full accent-amber-500 cursor-pointer h-1.5 dark:bg-slate-800 bg-slate-200 rounded-lg"
          />
        </div>

        {/* Prey Drive */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold dark:text-slate-300 text-slate-700 flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-sky-500" /> Visual Chase & Prey Drive
            </span>
            <span className="font-mono text-sky-600 dark:text-sky-400 font-bold">
              {selectedBreed.preyDrive}/10
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={selectedBreed.preyDrive}
            onChange={(e) =>
              onUpdateBreedTrait('preyDrive', parseInt(e.target.value))
            }
            className="w-full accent-sky-500 cursor-pointer h-1.5 dark:bg-slate-800 bg-slate-200 rounded-lg"
          />
        </div>

        {/* Noise Sensitivity */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold dark:text-slate-300 text-slate-700 flex items-center gap-1.5">
              <Volume2 className="h-3.5 w-3.5 text-pink-500" /> Sound Sensitivity
            </span>
            <span className="font-mono text-pink-600 dark:text-pink-400 font-bold">
              {selectedBreed.noiseSensitivity}/10
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={selectedBreed.noiseSensitivity}
            onChange={(e) =>
              onUpdateBreedTrait('noiseSensitivity', parseInt(e.target.value))
            }
            className="w-full accent-pink-500 cursor-pointer h-1.5 dark:bg-slate-800 bg-slate-200 rounded-lg"
          />
        </div>

        {/* Territorial Alertness */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold dark:text-slate-300 text-slate-700 flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-emerald-500" /> Guarding & Alertness
            </span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">
              {selectedBreed.territorialDrive}/10
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={selectedBreed.territorialDrive}
            onChange={(e) =>
              onUpdateBreedTrait('territorialDrive', parseInt(e.target.value))
            }
            className="w-full accent-emerald-500 cursor-pointer h-1.5 dark:bg-slate-800 bg-slate-200 rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};
