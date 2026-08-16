import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-full overflow-x-hidden border-t transition-colors dark:border-slate-800/80 border-slate-200 dark:bg-slate-950/80 bg-white/80 backdrop-blur-md px-3 sm:px-4 py-3 sm:py-4 mt-auto">
      <div className="max-w-[1720px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-[11px] sm:text-xs dark:text-slate-400 text-slate-600 text-center sm:text-left">
        {/* Left Branding */}
        <div className="flex items-center justify-center gap-2">
          <div className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-lg overflow-hidden shadow-xs">
            <img
              src="./logo.svg"
              alt="CanisVision"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-bold dark:text-slate-200 text-slate-800">
            CanisVision
          </span>
          <span className="hidden md:inline dark:text-slate-600 text-slate-300">•</span>
          <span className="hidden md:inline">
            Canine Senses Simulation & Behavioral Telemetry
          </span>
        </div>

        {/* Center Challenge Attribution */}
        <div className="flex items-center justify-center gap-1.5 font-mono text-[10.5px] sm:text-[11px]">
          <span>Created for</span>
          <a
            href="https://dev.to/challenges/weekend-2026-08-13"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold dark:text-amber-400 text-amber-600 hover:underline flex items-center gap-1"
          >
            <Sparkles className="h-3 w-3" /> DEV.to Challenge
          </a>
        </div>

        {/* Right Author & Key Safety */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-1 text-[10.5px] sm:text-[11px] text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>100% Client-Side BYOK</span>
          </div>

          <div className="flex items-center gap-1 font-mono text-[10.5px] sm:text-[11px]">
            <span>by</span>
            <a
              href="https://github.com/johnnylemonny"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold dark:text-sky-400 text-sky-600 hover:underline"
            >
              johnnylemonny
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
