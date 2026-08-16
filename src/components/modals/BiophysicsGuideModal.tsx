import React from 'react';
import { BookOpen, X, Eye, Wind, Radio, Moon, Zap } from 'lucide-react';

interface BiophysicsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BiophysicsGuideModal: React.FC<BiophysicsGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-950 bg-white p-4 sm:p-6 shadow-2xl space-y-4 sm:space-y-5 scrollbar-thin dark:scrollbar-thumb-slate-800 scrollbar-thumb-slate-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg dark:text-slate-400 text-slate-500 hover:text-slate-900 dark:hover:text-white dark:hover:bg-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close Guide"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b dark:border-slate-800 border-slate-200 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20 font-bold">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black dark:text-white text-slate-900">
              Canine Biophysics & Neuro-Sensory Science
            </h2>
            <p className="text-xs dark:text-slate-400 text-slate-600">
              The biological foundations powering CanisVision's optical shaders and Google Gemini telemetry
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4 text-xs dark:text-slate-300 text-slate-700">
          {/* Section 1: Optics */}
          <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-4 space-y-2">
            <h3 className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2 text-sm">
              <Eye className="h-4 w-4" /> 1. Dichromatic Photoreceptors & Color Space
            </h3>
            <p className="leading-relaxed">
              Unlike human trichromatic vision (which utilizes three cone classes: S-420nm, M-530nm, and L-560nm), domestic canines (*Canis lupus familiaris*) possess a <strong>dichromatic visual system</strong> equipped with only two cone types:
            </p>
            <ul className="list-disc pl-5 space-y-1 dark:text-slate-300 text-slate-600">
              <li>
                <strong>S-Cones (~429 nm):</strong> Sensitive to short blue/violet wavelengths. Blues appear vivid and highly distinguishable.
              </li>
              <li>
                <strong>M-Cones (~555 nm):</strong> Sensitive to yellow-green wavelengths.
              </li>
              <li>
                <strong>Red/Green Blindness:</strong> Dogs lack red-sensitive L-cones. Wavelengths beyond 600 nm (reds, oranges, greens) collapse into shades of muted yellow, tan, and neutral gray.
              </li>
            </ul>
          </div>

          {/* Section 2: Acuity & Motion */}
          <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-4 space-y-2">
            <h3 className="font-bold text-sky-600 dark:text-sky-400 flex items-center gap-2 text-sm">
              <Zap className="h-4 w-4" /> 2. Visual Acuity (~20/75) & Flicker Fusion Rate
            </h3>
            <p className="leading-relaxed">
              Dogs lack a true fovea centralis; instead, they possess a horizontal <em>visual streak</em> optimized for panoramic peripheral monitoring. Their static visual acuity is approximately <strong>20/75</strong> (an object must be at 20 feet for a dog to resolve what a human sees sharply at 75 feet).
            </p>
            <p className="leading-relaxed">
              However, canine temporal resolution is superior: their <strong>Critical Flicker Fusion (CFF)</strong> threshold reaches <strong>70–85 Hz</strong> (compared to ~55–60 Hz in humans), allowing them to detect sudden kinetic motion in peripheral zones almost instantaneously.
            </p>
          </div>

          {/* Section 3: Tapetum Lucidum */}
          <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-4 space-y-2">
            <h3 className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2 text-sm">
              <Moon className="h-4 w-4" /> 3. Tapetum Lucidum (Night Vision Retro-Reflection)
            </h3>
            <p className="leading-relaxed">
              Beneath the canine retina lies a reflective cellular layer called the <strong>tapetum lucidum</strong> composed of organized zinc-cysteine crystals. Unabsorbed photons bounce back through photoreceptors, multiplying photon capture in twilight (~4x human sensitivity) with a distinctive cyan-amber retro-glow.
            </p>
          </div>

          {/* Section 4: Olfaction */}
          <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-4 space-y-2">
            <h3 className="font-bold text-pink-600 dark:text-pink-400 flex items-center gap-2 text-sm">
              <Wind className="h-4 w-4" /> 4. Vomeronasal Organ & Olfactory Dominance
            </h3>
            <p className="leading-relaxed">
              A dog possesses up to <strong>300 million olfactory receptors</strong> (vs. 6 million in humans), and a dedicated olfactory bulb that is proportionally 40 times larger. Using specialized breathing aerodynamics (continuous unidirectional flow via lateral alar folds), dogs deconstruct volatile molecules into temporal histories ("who was here and when"). CanisVision uses Google Gemini to infer and visualize these invisible scent vectors.
            </p>
          </div>

          {/* Section 5: Acoustics */}
          <div className="rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 p-4 space-y-2">
            <h3 className="font-bold text-purple-600 dark:text-purple-400 flex items-center gap-2 text-sm">
              <Radio className="h-4 w-4" /> 5. High-Frequency & Ultrasonic Hearing (40Hz - 65kHz)
            </h3>
            <p className="leading-relaxed">
              Canine hearing extends up to <strong>65,000 Hz</strong> (compared to ~20,000 Hz in young humans). Common indoor appliances, inverter compressors, and power transformers emit ultrasound switching frequencies that can induce unexplained stress or pacing.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t dark:border-slate-800 border-slate-200 pt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-xs"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
