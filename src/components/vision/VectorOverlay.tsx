import React, { useState } from 'react';
import { ScentVector, AcousticVector, HazardItem } from '../../types';
import { Wind, Radio, AlertTriangle } from 'lucide-react';
import { playCanineAcousticTone } from '../../lib/audio/canineAcoustics';

interface VectorOverlayProps {
  scentVectors: ScentVector[];
  acousticVectors: AcousticVector[];
  hazards: HazardItem[];
  showScent: boolean;
  showAcoustic: boolean;
  showHazards: boolean;
  selectedVectorId: string | null;
  onSelectVector: (id: string | null) => void;
  soundEnabled: boolean;
}

export const VectorOverlay: React.FC<VectorOverlayProps> = ({
  scentVectors,
  acousticVectors,
  hazards,
  showScent,
  showAcoustic,
  showHazards,
  selectedVectorId,
  onSelectVector,
  soundEnabled,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = selectedVectorId || hoveredId;

  const handleBeaconClick = (id: string, type: 'scent' | 'acoustic' | 'hazard') => {
    onSelectVector(selectedVectorId === id ? null : id);

    if (soundEnabled) {
      if (type === 'acoustic') {
        playCanineAcousticTone('ultrasound_whistle', 0.4);
      } else if (type === 'hazard') {
        playCanineAcousticTone('radar_ping', 0.3);
      } else {
        playCanineAcousticTone('calming_hum', 0.5);
      }
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {/* Scent Dispersion Hotspots */}
      {showScent &&
        scentVectors.map((scent) => {
          const isSelected = activeId === scent.id;
          const colorClass =
            scent.category === 'food'
              ? 'border-amber-400/60 bg-amber-500/20 text-amber-300'
              : scent.category === 'pheromone'
              ? 'border-pink-400/60 bg-pink-500/20 text-pink-300'
              : scent.category === 'human'
              ? 'border-sky-400/60 bg-sky-500/20 text-sky-300'
              : 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300';

          return (
            <div
              key={scent.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group"
              style={{
                left: `${scent.x}%`,
                top: `${scent.y}%`,
              }}
              onClick={() => handleBeaconClick(scent.id, 'scent')}
              onMouseEnter={() => setHoveredId(scent.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Radial Scent Dispersion Zone */}
              <div
                className={`rounded-full border border-dashed transition-all duration-300 animate-pulse ${colorClass} ${
                  isSelected ? 'scale-125 opacity-90' : 'opacity-40 hover:opacity-80'
                }`}
                style={{
                  width: `${scent.radius * 3.2}px`,
                  height: `${scent.radius * 3.2}px`,
                  transform: 'translate(-50%, -50%)',
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                }}
              />

              {/* Center Beacon Icon */}
              <div
                className={`relative flex h-7 w-7 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-transform duration-200 group-hover:scale-110 ${
                  isSelected
                    ? 'border-white bg-amber-400 text-slate-950 scale-110 ring-4 ring-amber-400/30'
                    : 'border-amber-400/70 bg-slate-950/80 text-amber-400 hover:border-amber-300'
                }`}
              >
                <Wind className="h-3.5 w-3.5" />
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
                </span>
              </div>

              {/* Hover/Active Tooltip */}
              {isSelected && (
                <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 w-56 rounded-xl border border-amber-500/40 bg-slate-950/95 p-2.5 shadow-2xl backdrop-blur-md text-xs z-30 pointer-events-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-1.5">
                    <span className="font-bold text-amber-400 flex items-center gap-1">
                      <Wind className="h-3 w-3" /> {scent.label}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase bg-slate-900 px-1 py-0.5 rounded">
                      {scent.intensity}% Int
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-tight">
                    {scent.description}
                  </p>
                </div>
              )}
            </div>
          );
        })}

      {/* Acoustic Stressor Waves */}
      {showAcoustic &&
        acousticVectors.map((acoustic) => {
          const isSelected = activeId === acoustic.id;

          return (
            <div
              key={acoustic.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group"
              style={{
                left: `${acoustic.x}%`,
                top: `${acoustic.y}%`,
              }}
              onClick={() => handleBeaconClick(acoustic.id, 'acoustic')}
              onMouseEnter={() => setHoveredId(acoustic.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Concentric Sound Wave Rings */}
              <div
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full border border-sky-400/40 animate-ping opacity-30 pointer-events-none`}
              />

              <div
                className={`relative flex h-7 w-7 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-transform duration-200 group-hover:scale-110 ${
                  isSelected
                    ? 'border-white bg-sky-400 text-slate-950 scale-110 ring-4 ring-sky-400/30'
                    : 'border-sky-400/70 bg-slate-950/80 text-sky-400 hover:border-sky-300'
                }`}
              >
                <Radio className="h-3.5 w-3.5" />
              </div>

              {isSelected && (
                <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 w-56 rounded-xl border border-sky-500/40 bg-slate-950/95 p-2.5 shadow-2xl backdrop-blur-md text-xs z-30 pointer-events-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-1.5">
                    <span className="font-bold text-sky-400 flex items-center gap-1">
                      <Radio className="h-3 w-3" /> {acoustic.source}
                    </span>
                    <span className="text-[10px] font-mono text-sky-300 bg-sky-950/80 px-1 py-0.5 rounded border border-sky-800/40">
                      {acoustic.frequencyHz} Hz
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-tight">
                    {acoustic.description}
                  </p>
                </div>
              )}
            </div>
          );
        })}

      {/* Hazard Warning Markers */}
      {showHazards &&
        hazards.map((hazard) => {
          const isSelected = activeId === hazard.id;

          return (
            <div
              key={hazard.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group"
              style={{
                left: `${hazard.x}%`,
                top: `${hazard.y}%`,
              }}
              onClick={() => handleBeaconClick(hazard.id, 'hazard')}
              onMouseEnter={() => setHoveredId(hazard.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className={`relative flex h-7 w-7 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-transform duration-200 group-hover:scale-110 ${
                  isSelected
                    ? 'border-white bg-rose-500 text-white scale-110 ring-4 ring-rose-500/30'
                    : 'border-rose-500/70 bg-slate-950/80 text-rose-400 hover:border-rose-400'
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
              </div>

              {isSelected && (
                <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 w-60 rounded-xl border border-rose-500/40 bg-slate-950/95 p-2.5 shadow-2xl backdrop-blur-md text-xs z-30 pointer-events-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-1.5">
                    <span className="font-bold text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" /> {hazard.hazard}
                    </span>
                    <span className="text-[10px] font-mono uppercase bg-rose-950 text-rose-300 px-1 py-0.5 rounded">
                      {hazard.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-tight mb-1">
                    {hazard.recommendation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
};
