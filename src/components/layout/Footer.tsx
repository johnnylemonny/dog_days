import React from 'react';
import { Heart, Sparkles, Shield, Cpu, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-850 bg-slate-950/80 px-4 lg:px-6 py-4 text-xs text-slate-400 mt-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span>
            Created with <Heart className="inline h-3.5 w-3.5 text-rose-500 fill-rose-500" /> for the{' '}
            <a
              href="https://dev.to/challenges/weekend-2026-08-13"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 font-semibold hover:underline inline-flex items-center gap-1"
            >
              DEV.to Weekend Challenge (Dog Days) <ExternalLink className="h-3 w-3" />
            </a>
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="hidden sm:inline font-mono text-slate-300">
            Author: <strong className="text-white">johnnylemonny</strong>
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-slate-500">
          <span className="flex items-center gap-1 text-sky-400">
            <Cpu className="h-3.5 w-3.5" /> Built on Google AI (Gemini Flash)
          </span>
          <span className="flex items-center gap-1 text-emerald-400">
            <Shield className="h-3.5 w-3.5" /> PolyForm Noncommercial 1.0.0
          </span>
          <span className="flex items-center gap-1 text-amber-400 hidden lg:inline-flex">
            <Sparkles className="h-3 w-3" /> 100% Client-Side Safe
          </span>
        </div>
      </div>
    </footer>
  );
};
