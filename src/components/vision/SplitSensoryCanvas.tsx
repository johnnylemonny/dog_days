import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  VisionFilterState,
  EnvironmentalAnalysis,
  SpectrumColorSample,
} from '../../types';
import { processCanvasCanineVision, sampleSpectrumColor } from '../../lib/vision/dichromacy';
import { SpectrumLoupe } from './SpectrumLoupe';
import { VectorOverlay } from './VectorOverlay';
import { Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface SplitSensoryCanvasProps {
  imageUrl: string;
  filterState: VisionFilterState;
  analysis: EnvironmentalAnalysis;
  selectedVectorId: string | null;
  onSelectVector: (id: string | null) => void;
  onUpdateSplitPosition: (pos: number) => void;
  soundEnabled: boolean;
}

export const SplitSensoryCanvas: React.FC<SplitSensoryCanvasProps> = ({
  imageUrl,
  filterState,
  analysis,
  selectedVectorId,
  onSelectVector,
  onUpdateSplitPosition,
  soundEnabled,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const humanCanvasRef = useRef<HTMLCanvasElement>(null);
  const canineCanvasRef = useRef<HTMLCanvasElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [loupePos, setLoupePos] = useState<{ x: number; y: number } | null>(null);
  const [loupeSample, setLoupeSample] = useState<SpectrumColorSample | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Load and render images onto canvases
  useEffect(() => {
    setImageLoaded(false);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    img.onload = () => {
      const humanCanvas = humanCanvasRef.current;
      const canineCanvas = canineCanvasRef.current;

      if (!humanCanvas || !canineCanvas) return;

      const maxWidth = 1280;
      const scale = Math.min(1, maxWidth / img.naturalWidth);
      const width = Math.round(img.naturalWidth * scale);
      const height = Math.round(img.naturalHeight * scale);

      humanCanvas.width = width;
      humanCanvas.height = height;

      const hCtx = humanCanvas.getContext('2d', { willReadFrequently: true });
      if (hCtx) {
        hCtx.drawImage(img, 0, 0, width, height);
      }

      // Process canine biophysical vision
      processCanvasCanineVision(humanCanvas, canineCanvas, {
        mode: filterState.dichromacyMode,
        acuityBlur: filterState.acuityBlur,
        tapetumLucidum: filterState.tapetumLucidum,
        tapetumIntensity: filterState.tapetumIntensity,
        motionBoost: filterState.motionSensitivityBoost,
      });

      setImageLoaded(true);
    };

    img.onerror = () => {
      console.error('Failed to load image from source:', imageUrl);
      setImageLoaded(true); // Don't hang forever
    };
  }, [
    imageUrl,
    filterState.dichromacyMode,
    filterState.acuityBlur,
    filterState.tapetumLucidum,
    filterState.tapetumIntensity,
    filterState.motionSensitivityBoost,
  ]);

  // Handle Dragging Split Divider
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (isDragging) {
        const clampedX = Math.max(0, Math.min(rect.width, x));
        const percentage = Math.round((clampedX / rect.width) * 100);
        onUpdateSplitPosition(percentage);
      }

      // Handle Loupe Sampling
      if (filterState.loupeEnabled && humanCanvasRef.current) {
        setLoupePos({ x, y });
        const canvas = humanCanvasRef.current;
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (ctx) {
          try {
            const pixelX = Math.floor(x * scaleX);
            const pixelY = Math.floor(y * scaleY);
            const pixel = ctx.getImageData(pixelX, pixelY, 1, 1).data;
            const sample = sampleSpectrumColor(
              pixel[0],
              pixel[1],
              pixel[2],
              filterState.dichromacyMode
            );
            setLoupeSample(sample);
          } catch {
            // Silently catch tainted canvas in rare CORS edge cases
          }
        }
      }
    },
    [isDragging, onUpdateSplitPosition, filterState.loupeEnabled, filterState.dichromacyMode]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-2xl border dark:border-slate-800 border-slate-300 dark:bg-slate-950 bg-slate-900 overflow-hidden select-none shadow-2xl group ${
        isFullscreen ? 'h-screen' : 'aspect-[16/10] max-h-[46vh] sm:max-h-[640px]'
      }`}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        setIsDragging(false);
        setLoupePos(null);
      }}
    >
      {/* Zoom & Fullscreen Action Bar */}
      <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5 rounded-xl border dark:border-slate-800 border-slate-700 bg-slate-950/80 p-1 backdrop-blur-md shadow-lg">
        <button
          onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
          title="Zoom In"
          aria-label="Zoom In"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(1, z - 0.25))}
          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        {zoom !== 1 && (
          <button
            onClick={() => setZoom(1)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Reset Zoom"
            aria-label="Reset Zoom"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={toggleFullscreen}
          className="p-1.5 rounded-lg text-slate-400 hover:text-sky-400 hover:bg-slate-800 transition-colors"
          title="Toggle Fullscreen Canvas (F)"
          aria-label="Toggle Fullscreen"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Mode Badge - Left Top (Human Trichromacy) */}
      <div className="absolute top-3 left-3 z-20 pointer-events-none flex items-center gap-2">
        <span className="rounded-lg border border-white/20 bg-slate-950/85 px-2.5 py-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
          Human Vision (Full Color)
        </span>
      </div>

      {/* Mode Badge - Right Top (Canine Dichromacy) */}
      <div className="absolute top-3 right-32 z-20 pointer-events-none hidden sm:flex items-center gap-2">
        <span className="rounded-lg border border-amber-400/50 bg-amber-950/85 px-2.5 py-1 text-[11px] font-bold text-amber-300 shadow-lg backdrop-blur-md flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          Dog Vision (Blue & Yellow)
        </span>
      </div>

      {/* Layer 1: Base Human Trichromatic Canvas */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-transform duration-100"
        style={{ transform: `scale(${zoom})` }}
      >
        <canvas
          ref={humanCanvasRef}
          aria-label="Human full-color visual spectrum canvas"
          role="img"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Layer 2: Canine Dichromatic Canvas (Clipped by Split Position) */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden transition-transform duration-100"
        style={{
          clipPath: `polygon(${filterState.splitPosition}% 0, 100% 0, 100% 100%, ${filterState.splitPosition}% 100%)`,
          transform: `scale(${zoom})`,
        }}
      >
        <canvas
          ref={canineCanvasRef}
          aria-label="Canine dichromatic visual spectrum canvas"
          role="img"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Layer 3: Interactive Vector Overlay (Scent, Acoustic, Hazards) */}
      <VectorOverlay
        scentVectors={analysis.scentVectors}
        acousticVectors={analysis.acousticVectors}
        hazards={analysis.hazards}
        showScent={filterState.showScentHeatmap}
        showAcoustic={filterState.showAcousticWaves}
        showHazards={filterState.showHazards}
        selectedVectorId={selectedVectorId}
        onSelectVector={onSelectVector}
        soundEnabled={soundEnabled}
      />

      {/* Splitter Draggable Handle */}
      <div
        className="absolute top-0 bottom-0 z-20 -translate-x-1/2 cursor-ew-resize group/handle"
        style={{ left: `${filterState.splitPosition}%` }}
        onPointerDown={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
      >
        {/* Glowing Divider Line */}
        <div className="h-full w-0.5 bg-gradient-to-b from-amber-400 via-white to-sky-400 shadow-[0_0_12px_rgba(255,209,102,0.8)]" />

        {/* Center Grab Handle Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-950 text-amber-400 shadow-xl ring-4 ring-amber-400/30 transition-transform group-hover/handle:scale-110">
          <div className="flex items-center gap-0.5">
            <span className="h-3 w-0.5 rounded-full bg-white/70" />
            <span className="h-4 w-0.5 rounded-full bg-amber-400" />
            <span className="h-3 w-0.5 rounded-full bg-white/70" />
          </div>
        </div>
      </div>

      {/* Interactive Loupe */}
      {loupePos && (
        <SpectrumLoupe
          x={loupePos.x}
          y={loupePos.y}
          sample={loupeSample}
          visible={filterState.loupeEnabled}
        />
      )}

      {/* Loading Skeleton */}
      {!imageLoaded && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-950/90 text-slate-400 gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-3 border-amber-400 border-t-transparent" />
          <span className="text-xs font-semibold tracking-wide text-slate-300">
            Rendering Canine Optics...
          </span>
        </div>
      )}
    </div>
  );
};
