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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl ring-1 ring-white/10 space-y-5 scrollbar-thin scrollbar-thumb-slate-800">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20 font-bold">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-white">
              Canine Biophysics & Neuro-Sensory Science
            </h2>
            <p className="text-xs text-slate-400">
              The biological foundations powering CanisVision's optical shaders and Google Gemini telemetry
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4 text-xs text-slate-300">
          {/* Section 1: Optics */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-bold text-amber-400 flex items-center gap-2 text-sm">
              <Eye className="h-4 w-4" /> 1. Dichromatic Photoreceptors & Color Space
            </h3>
            <p className="leading-relaxed">
              Unlike human trichromatic vision (which utilizes three cone classes: S-420nm, M-530nm, and L-560nm), domestic canines (*Canis lupus familiaris*) possess a <strong>dichromatic visual system</strong> equipped with only two cone types:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-300">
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
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-bold text-sky-400 flex items-center gap-2 text-sm">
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
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-bold text-emerald-400 flex items-center gap-2 text-sm">
              <Moon className="h-4 w-4" /> 3. Tapetum Lucidum (Night Vision Retro-Reflection)
            </h3>
            <p className="leading-relaxed">
              Beneath the canine retina lies a reflective cellular layer called the <strong>tapetum lucidum</strong> composed of organized zinc-cysteine crystals. Unabsorbed photons bounce back through photoreceptors, multiplying photon capture in twilight (~4x human sensitivity) with a distinctive cyan-amber retro-glow.
            </p>
          </div>

          {/* Section 4: Olfaction */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-bold text-pink-400 flex items-center gap-2 text-sm">
              <Wind className="h-4 w-4" /> 4. Vomeronasal Organ & Olfactory Dominance
            </h3>
            <p className="leading-relaxed">
              A dog possesses up to <strong>300 million olfactory receptors</strong> (vs. 6 million in humans), and a dedicated olfactory bulb that is proportionally 40 times larger. Using specialized breathing aerodynamics (continuous unidirectional flow via lateral alar folds), dogs deconstruct volatile molecules into temporal histories ("who was here and when"). CanisVision uses Google Gemini to infer and visualize these invisible scent vectors.
            </p>
          </div>

          {/* Section 5: Acoustics */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-bold text-purple-400 flex items-center gap-2 text-sm">
              <Radio className="h-4 w-4" /> 5. High-Frequency & Ultrasonic Hearing (40Hz - 65kHz)
            </h3>
            <p className="leading-relaxed">
              Canine hearing extends up to <strong>65,000 Hz</strong> (compared to ~20,000 Hz in young humans). Common indoor appliances, inverter compressors, and power transformers emit ultrasound switching frequencies that can induce unexplained stress or pacing.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-800 pt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all cursor-pointer"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
