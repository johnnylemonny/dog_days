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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-950 bg-white p-4 sm:p-6 shadow-2xl space-y-3.5 sm:space-y-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg dark:text-slate-400 text-slate-500 hover:text-slate-900 dark:hover:text-white dark:hover:bg-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close Shortcuts"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b dark:border-slate-800 border-slate-200 pb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/20">
            <Keyboard className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-black dark:text-white text-slate-900">
              Desktop Studio Keyboard Shortcuts
            </h2>
            <p className="text-[11px] dark:text-slate-400 text-slate-600">
              Quick keyboard controls for desktop workstation workflow
            </p>
          </div>
        </div>

        {/* Shortcut Table */}
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2 rounded-xl dark:bg-slate-900/60 bg-slate-50 border dark:border-slate-800/80 border-slate-200 text-xs"
            >
              <span className="dark:text-slate-300 text-slate-700">{s.desc}</span>
              <kbd className="px-2 py-1 rounded dark:bg-slate-950 bg-white border dark:border-slate-700 border-slate-300 font-mono text-[11px] font-bold text-amber-600 dark:text-amber-300 shadow-xs">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t dark:border-slate-800 border-slate-200 pt-3">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl dark:bg-slate-900 bg-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 dark:text-slate-200 text-slate-700 text-xs font-semibold border dark:border-slate-700 border-slate-300 transition-colors cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
