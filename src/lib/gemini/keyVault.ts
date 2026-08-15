const STORAGE_KEY = 'canisvision_gemini_api_key';
const MODEL_STORAGE_KEY = 'canisvision_selected_model';

export const DEFAULT_GEMINI_MODEL = 'gemini-3.1-flash-lite';

export const AVAILABLE_MODELS = [
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash-Lite',
    tag: 'Ultra Low Cost / Fastest',
    description: 'Optimized for high-speed multimodal vision and low token cost (~$0.25/1M tokens).',
    isFreeTier: true,
  },
  {
    id: 'gemini-3.5-flash',
    name: 'Gemini 3.5 Flash',
    tag: 'Balanced Flash',
    description: 'High-accuracy reasoning and fine visual detail deconstruction.',
    isFreeTier: true,
  },
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    tag: 'Legacy Flash',
    description: 'Previous-generation flash model for backwards compatibility.',
    isFreeTier: true,
  },
];

export function getStoredApiKey(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(STORAGE_KEY) || '';
}

export function setStoredApiKey(key: string): void {
  if (typeof window === 'undefined') return;
  if (!key.trim()) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, key.trim());
  }
}

export function getStoredModel(): string {
  if (typeof window === 'undefined') return DEFAULT_GEMINI_MODEL;
  return localStorage.getItem(MODEL_STORAGE_KEY) || DEFAULT_GEMINI_MODEL;
}

export function setStoredModel(modelId: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MODEL_STORAGE_KEY, modelId);
}

export function hasApiKey(): boolean {
  return !!getStoredApiKey();
}
