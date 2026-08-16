import React from 'react';
import {
  Key,
  Keyboard,
  BookOpen,
  Sparkles,
  Sun,
  Moon,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getStoredApiKey, getStoredModel } from '../../lib/gemini/keyVault';

interface HeaderProps {
  onOpenKeyModal: () => void;
  onOpenShortcuts: () => void;
  onOpenBiophysicsGuide: () => void;
  isCustomKeySet: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenKeyModal,
  onOpenShortcuts,
  onOpenBiophysicsGuide,
  isCustomKeySet,
  soundEnabled,
  onToggleSound,
  theme,
  onToggleTheme,
}) => {
  const currentModel = getStoredModel();
  const hasKey = isCustomKeySet || !!getStoredApiKey();

  // Clean, short label for mobile screen widths
  const shortModelLabel = currentModel.replace('gemini-', '').replace('-lite', '-L');

  return (
    <header className="sticky top-0 z-30 w-full border-b transition-colors dark:border-slate-800/80 border-slate-200/90 dark:bg-slate-950/90 bg-white/90 backdrop-blur-md px-3 sm:px-4 lg:px-6 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 shadow-xs">
      <div className="flex items-center justify-between gap-2 max-w-[1720px] mx-auto">
        {/* Logo & Brand Title */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* New Custom Brand Vector Logo */}
          <div className="relative flex h-8.5 w-8.5 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl overflow-hidden shadow-md shadow-amber-500/20 ring-1 ring-white/20">
            <img
              src="./logo.svg"
              alt="CanisVision Logo"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h1 className="text-sm sm:text-base md:text-lg font-black tracking-tight dark:text-white text-slate-900 flex items-center gap-0.5">
                Canis<span className="text-amber-500 dark:text-amber-400">Vision</span>
              </h1>
              <span className="text-[9px] font-bold dark:text-amber-300 text-amber-700 dark:bg-amber-950/60 bg-amber-50 border dark:border-amber-800/50 border-amber-300 px-1.5 py-0.2 rounded-full hidden md:inline-flex items-center gap-1">
                <Sparkles className="h-2.5 w-2.5" /> DEV.to Challenge
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] dark:text-slate-400 text-slate-500 hidden sm:block">
              Canine Senses Simulation & Behavioral Telemetry
            </p>
          </div>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Active Model Pill */}
          <button
            onClick={onOpenKeyModal}
            className="flex items-center gap-1.5 px-2 sm:px-2.5 h-8.5 rounded-lg border dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-slate-100/90 text-xs font-mono dark:text-slate-300 text-slate-700 hover:border-amber-500/50 transition-all cursor-pointer group whitespace-nowrap"
            title="Configure Google Gemini Model & API Key"
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                hasKey ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
              }`}
            />
            <span className="hidden lg:inline dark:text-slate-400 text-slate-500">Model:</span>
            {/* Desktop model label */}
            <span className="hidden sm:inline font-semibold text-sky-600 dark:text-sky-300 group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors text-xs">
              {currentModel}
            </span>
            {/* Compact mobile model label */}
            <span className="sm:hidden font-semibold text-sky-600 dark:text-sky-300 group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors text-[11px]">
              {shortModelLabel}
            </span>
          </button>

          {/* Key Vault Button */}
          <button
            onClick={onOpenKeyModal}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 h-8.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-xs whitespace-nowrap ${
              hasKey
                ? 'border dark:border-emerald-500/40 border-emerald-300 dark:bg-emerald-950/30 bg-emerald-50 dark:text-emerald-300 text-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/40'
                : 'border dark:border-amber-500/40 border-amber-300 dark:bg-amber-950/30 bg-amber-50 dark:text-amber-300 text-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/40 animate-pulse'
            }`}
            title="Set API Key"
          >
            <Key className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">
              {hasKey ? 'Key Active' : 'Set Key'}
            </span>
          </button>

          {/* Science Guide */}
          <button
            onClick={onOpenBiophysicsGuide}
            className="flex items-center gap-1.5 px-2 sm:px-2.5 h-8.5 rounded-lg border dark:border-slate-800 border-slate-200 dark:bg-slate-900/80 bg-slate-100 text-xs font-medium dark:text-slate-300 text-slate-700 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-300 transition-all cursor-pointer"
            title="Biophysics & Science Documentation"
            aria-label="Science Guide"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden md:inline">Science Guide</span>
          </button>

          {/* Sound FX Toggle */}
          <button
            onClick={onToggleSound}
            className="h-8.5 w-8.5 flex items-center justify-center rounded-lg border dark:border-slate-800 border-slate-200 dark:bg-slate-900/80 bg-slate-100 dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer shrink-0"
            title={soundEnabled ? 'Disable Audio Simulation' : 'Enable Audio Simulation'}
            aria-label="Toggle Sound Effects"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-sky-500 dark:text-sky-400" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {/* Keyboard Shortcuts (Desktop only) */}
          <button
            onClick={onOpenShortcuts}
            className="h-8.5 w-8.5 items-center justify-center rounded-lg border dark:border-slate-800 border-slate-200 dark:bg-slate-900/80 bg-slate-100 dark:text-slate-400 text-slate-600 hover:text-amber-500 dark:hover:text-amber-400 transition-all cursor-pointer hidden md:flex shrink-0"
            title="Keyboard Shortcuts"
            aria-label="Keyboard Shortcuts"
          >
            <Keyboard className="h-4 w-4" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="h-8.5 w-8.5 flex items-center justify-center rounded-lg border dark:border-slate-800 border-slate-200 dark:bg-slate-900/80 bg-slate-100 dark:text-slate-400 text-slate-600 hover:text-amber-500 dark:hover:text-amber-400 transition-all cursor-pointer shrink-0"
            title="Toggle Light / Dark Mode"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          {/* GitHub Repository Icon */}
          <a
            href="https://github.com/johnnylemonny/dog_days"
            target="_blank"
            rel="noopener noreferrer"
            className="h-8.5 w-8.5 flex items-center justify-center rounded-lg border dark:border-slate-800 border-slate-200 dark:bg-slate-900/80 bg-slate-100 dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white transition-all shrink-0"
            title="View on GitHub (johnnylemonny/dog_days)"
            aria-label="GitHub Repository"
          >
            <svg
              className="h-4 w-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
};
