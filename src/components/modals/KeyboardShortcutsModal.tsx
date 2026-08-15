import React from 'react';
import { Keyboard, X } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Space', desc: 'Snap split divider to center (50%) or toggle views' },
    { key: '1 – 5', desc: 'Switch instantly between pre-analyzed demo scenes' },
    { key: 'H', desc: 'Toggle Olfactory Scent Heatmap overlay' },
    { key: 'S', desc: 'Toggle Acoustic Ultrasound Waves overlay' },
    { key: 'Z', desc: 'Toggle Biomechanical Hazards overlay' },
    { key: 'L', desc: 'Toggle Spectrum Loupe color & wavelength inspector' },
    { key: 'F', desc: 'Toggle Fullscreen Sensory Canvas mode' },
    { key: 'M', desc: 'Read aloud Canine Internal Monologue (Speech API)' },
    { key: 'Esc', desc: 'Close any active dialog / fullscreen mode' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl ring-1 ring-white/10 space-y-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/20">
            <Keyboard className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-black text-white">
              Desktop Studio Keyboard Shortcuts
            </h2>
            <p className="text-[11px] text-slate-400">
              Quick keyboard controls for desktop workstation workflow
            </p>
          </div>
        </div>

        {/* Shortcut Table */}
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs"
            >
              <span className="text-slate-300">{s.desc}</span>
              <kbd className="px-2 py-1 rounded bg-slate-950 border border-slate-700 font-mono text-[11px] font-bold text-amber-300 shadow-inner">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-800 pt-3">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
