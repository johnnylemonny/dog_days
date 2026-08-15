export type DichromacyMode = 'canine_dichromacy' | 'protanopia' | 'deuteranopia' | 'full_spectrum';

export interface VisionFilterState {
  dichromacyEnabled: boolean;
  dichromacyMode: DichromacyMode;
  splitPosition: number; // 0 to 100 percentage
  acuityBlur: number; // 0 to 10 (simulating 20/75 dog vision)
  tapetumLucidum: boolean; // Night-vision retro-reflection enhancer
  tapetumIntensity: number; // 0 to 1
  motionSensitivityBoost: boolean; // Highlights high-contrast moving edges
  showScentHeatmap: boolean;
  showAcousticWaves: boolean;
  showHazards: boolean;
  loupeEnabled: boolean;
  zoomLevel: number; // 1 to 3
}

export type ScentCategory = 'food' | 'pheromone' | 'human' | 'nature' | 'decay';

export interface ScentVector {
  id: string;
  label: string;
  category: ScentCategory;
  description: string;
  x: number; // 0 to 100% of image width
  y: number; // 0 to 100% of image height
  radius: number; // Scent dispersion radius in percentage
  intensity: number; // 1 to 100
  freshness: 'fresh' | 'lingering' | 'faint';
}

export interface AcousticVector {
  id: string;
  source: string;
  frequencyHz: number;
  frequencyType: 'infrasound' | 'audible_human' | 'canine_high_pitch' | 'ultrasound';
  intensityDb: number;
  stressFactor: 'calming' | 'neutral' | 'distracting' | 'alarm';
  description: string;
  x: number;
  y: number;
}

export interface HazardItem {
  id: string;
  hazard: string;
  category: 'slip_surface' | 'toxic_ingestion' | 'choking_hazard' | 'sharp_biomechanical' | 'sensory_overload';
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendation: string;
  x: number;
  y: number;
}

export type ArousalCategory = 'calm' | 'engaged' | 'overstimulated' | 'anxious' | 'reactive';

export interface CanineMonologue {
  headline: string;
  thoughtStream: string[];
  primaryFocus: string;
  emotionalState: string;
  tailWagPrediction: string;
}

export interface EnrichmentProtocol {
  title: string;
  category: 'olfactory_search' | 'mental_decompression' | 'physical_ergonomics' | 'sound_desensitization';
  difficulty: 'easy' | 'moderate' | 'advanced';
  instructions: string;
  durationMinutes: number;
}

export interface EnvironmentalAnalysis {
  timestamp: string;
  modelUsed: string;
  canineInterestIndex: number; // 0 to 100
  arousalLevel: number; // 0 to 100
  arousalCategory: ArousalCategory;
  estimatedHeartRateBpm: number;
  scentVectors: ScentVector[];
  acousticVectors: AcousticVector[];
  hazards: HazardItem[];
  monologue: CanineMonologue;
  enrichmentPlan: EnrichmentProtocol[];
  rawSceneSummary: string;
}

export interface BreedProfile {
  id: string;
  name: string;
  archetype: string;
  description: string;
  preyDrive: number; // 1-10
  scentFocus: number; // 1-10
  noiseSensitivity: number; // 1-10
  territorialDrive: number; // 1-10
  visualAcuityModifier: number; // 0.8 - 1.2
  flickerThresholdHz: number; // 70-85 Hz
  primaryInstinct: string;
}

export interface ScenePreset {
  id: string;
  title: string;
  category: 'indoor' | 'outdoor' | 'urban' | 'nature';
  description: string;
  imageUrl: string;
  analysis: EnvironmentalAnalysis;
}

export interface SpectrumColorSample {
  humanRgb: { r: number; g: number; b: number };
  canineRgb: { r: number; g: number; b: number };
  dominantWavelengthNm: number;
  caninePerceptionNote: string;
}
