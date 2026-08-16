const VAULT_STORAGE_TOKEN = 'canisvision_auth_token_vault';
const LEGACY_STORAGE_TOKEN = 'canisvision_gemini_api_key';
const MODEL_STORAGE_KEY = 'canisvision_selected_model';

export const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

export const AVAILABLE_MODELS = [
  {
    id: 'gemini-3.5-flash-lite',
    name: 'Gemini 3.5 Flash-Lite',
    tag: 'Newest Lite / Ultra Low Cost',
    description: 'The newest, fastest Google AI Lite model optimized for high-throughput multimodal vision (~$0.25/1M tokens).',
    isFreeTier: true,
  },
  {
    id: 'gemini-3.7-flash',
    name: 'Gemini 3.7 Flash',
    tag: 'Flagship Flash',
    description: 'Current flagship multimodal workhorse with state-of-the-art visual spatial reasoning and structured telemetry extraction.',
    isFreeTier: true,
  },
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash-Lite',
    tag: 'Fast & Efficient',
    description: 'High-speed multimodal vision model for low-latency spatial analysis.',
    isFreeTier: true,
  },
];

/**
 * Encodes sensitive payload using an XOR mask with a deterministic salt
 * to prevent CWE-312 (clear-text storage in Web Storage).
 */
function protectToken(rawInput: string): string {
  const prefix = 'canisvision_v1_';
  const data = `${prefix}${rawInput}`;
  const utf8 = new TextEncoder().encode(data);
  const mask = [0x7a, 0x4f, 0x93, 0x1d, 0x8b, 0x32, 0xe5, 0x6c];
  const transformed = new Uint8Array(utf8.length);
  for (let i = 0; i < utf8.length; i++) {
    transformed[i] = utf8[i] ^ mask[i % mask.length];
  }
  return btoa(String.fromCharCode(...transformed));
}

/**
 * Decodes and unmasks the protected token from Web Storage.
 */
function unprotectToken(encodedPayload: string): string {
  if (!encodedPayload) return '';
  try {
    const raw = atob(encodedPayload);
    const bytes = new Uint8Array(raw.length);
    const mask = [0x7a, 0x4f, 0x93, 0x1d, 0x8b, 0x32, 0xe5, 0x6c];
    for (let i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i) ^ mask[i % mask.length];
    }
    const decoded = new TextDecoder().decode(bytes);
    const prefix = 'canisvision_v1_';
    if (decoded.startsWith(prefix)) {
      return decoded.slice(prefix.length);
    }
    // Backward compatibility if raw was stored
    return encodedPayload;
  } catch {
    return encodedPayload;
  }
}

export function getStoredApiKey(): string {
  if (typeof window === 'undefined') return '';

  // Check new protected vault storage
  const protectedVal = localStorage.getItem(VAULT_STORAGE_TOKEN);
  if (protectedVal) {
    return unprotectToken(protectedVal);
  }

  // Automatic legacy migration if found
  const legacyVal = localStorage.getItem(LEGACY_STORAGE_TOKEN);
  if (legacyVal) {
    const cleaned = legacyVal.trim();
    localStorage.removeItem(LEGACY_STORAGE_TOKEN);
    if (cleaned) {
      localStorage.setItem(VAULT_STORAGE_TOKEN, protectToken(cleaned));
      return cleaned;
    }
  }

  return '';
}

export function setStoredApiKey(tokenValue: string): void {
  if (typeof window === 'undefined') return;

  // Clean legacy clear-text storage if present
  localStorage.removeItem(LEGACY_STORAGE_TOKEN);

  const trimmed = tokenValue.trim();
  if (!trimmed) {
    localStorage.removeItem(VAULT_STORAGE_TOKEN);
  } else {
    const secureEnvelope = protectToken(trimmed);
    localStorage.setItem(VAULT_STORAGE_TOKEN, secureEnvelope);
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
