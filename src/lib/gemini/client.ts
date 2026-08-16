import { GoogleGenAI } from '@google/genai';
import { BreedProfile, EnvironmentalAnalysis } from '../../types';
import { getStoredApiKey, getStoredModel } from './keyVault';

/**
 * Converts any image source (Data URL, HTTP/HTTPS URL, relative path, or Blob) into base64 bytes and mimeType.
 */
async function resolveImageBase64(urlOrData: string, fallbackMime = 'image/jpeg'): Promise<{ base64: string; mimeType: string }> {
  // Case 1: Already a data URL
  if (urlOrData.startsWith('data:')) {
    const [header, base64] = urlOrData.split(',');
    const mimeMatch = header.match(/data:([^;]+)/);
    const mimeType = mimeMatch ? mimeMatch[1] : fallbackMime;
    return { base64, mimeType };
  }

  // Case 2: Fetch via network blob
  try {
    const res = await fetch(urlOrData);
    const blob = await res.blob();
    const mimeType = blob.type || fallbackMime;

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const base64 = result.includes(',') ? result.split(',')[1] : result;
        resolve({ base64, mimeType });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    // Case 3: Canvas fallback if fetch encounters CORS restrictions
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width || 800;
        canvas.height = img.naturalHeight || img.height || 600;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to create canvas context'));
          return;
        }
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        const base64 = dataUrl.split(',')[1];
        resolve({ base64, mimeType: 'image/jpeg' });
      };
      img.onerror = () => reject(new Error('Failed to load image for Gemini analysis.'));
      img.src = urlOrData;
    });
  }
}

export async function testGeminiApiKey(apiKey: string, modelName = 'gemini-3.5-flash-lite'): Promise<{ success: boolean; message: string }> {
  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: modelName,
      contents: 'Respond with exactly the word "CONNECTED".',
    });

    if (response.text?.includes('CONNECTED') || response.text) {
      return { success: true, message: `Successfully connected to ${modelName} via Google AI!` };
    }
    return { success: false, message: 'Unexpected response from Google AI API.' };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error during connection test';
    return { success: false, message: errorMsg };
  }
}

export async function analyzeEnvironmentWithGemini(
  imageSource: string,
  _mimeType: string,
  breed: BreedProfile,
  customApiKey?: string
): Promise<EnvironmentalAnalysis> {
  const apiKey = customApiKey || getStoredApiKey();
  if (!apiKey) {
    throw new Error('Google AI Gemini API key is missing. Please provide your key in settings.');
  }

  const model = getStoredModel();
  const ai = new GoogleGenAI({ apiKey });

  // Ensure image is cleanly resolved to base64 bytes
  const { base64, mimeType } = await resolveImageBase64(imageSource, _mimeType || 'image/jpeg');

  const systemInstruction = `You are CanisVision, a world-class veterinary ethologist, canine sensory biophysicist, and AI behaviorist.
Your mission is to analyze visual environments from a canine neuro-sensory perspective.
Remember that dogs experience the world through:
1. Olfactory dominance (vomeronasal organ, scent trails, decaying organic traces, human skin cell plumes, territorial marks).
2. Dichromatic vision (blue ~429nm and yellow ~555nm, 20/75 visual acuity, sensitive to peripheral motion and tapetum lucidum low-light reflection).
3. Acoustic sensitivity (hearing up to 65,000 Hz, detecting appliance coils, ultrasonic vibrations, pipe friction).
4. Biomechanical & environmental safety (slippery surfaces triggering hip/joint tension, toxic plants, choking hazards, sensory overstimulation).

Always output VALID JSON matching the required structure.`;

  const prompt = `Analyze this physical scene specifically for a dog with the following breed profile:
- Breed Name: ${breed.name} (${breed.archetype})
- Description: ${breed.description}
- Prey Drive: ${breed.preyDrive}/10
- Scent Focus: ${breed.scentFocus}/10
- Noise Sensitivity: ${breed.noiseSensitivity}/10
- Territorial Alertness: ${breed.territorialDrive}/10
- Primary Instinct: ${breed.primaryInstinct}

Deconstruct the scene and output a single JSON object with EXACTLY this structure:
{
  "canineInterestIndex": number (0-100),
  "arousalLevel": number (0-100),
  "arousalCategory": "calm" | "engaged" | "overstimulated" | "anxious" | "reactive",
  "estimatedHeartRateBpm": number (60-180),
  "rawSceneSummary": "Brief overview of what makes this space interesting or challenging for a dog",
  "scentVectors": [
    {
      "id": "scent-1",
      "label": "Short label (e.g., Food Crumb Residue, Window Draft Pheromone, Scent Trail)",
      "category": "food" | "pheromone" | "human" | "nature" | "decay",
      "description": "Specific biological explanation of what the dog smells here and why",
      "x": number (percentage 0 to 100 of image width where this scent originates),
      "y": number (percentage 0 to 100 of image height where this scent originates),
      "radius": number (dispersion zone radius 5 to 25),
      "intensity": number (1 to 100),
      "freshness": "fresh" | "lingering" | "faint"
    }
  ],
  "acousticVectors": [
    {
      "id": "acoustic-1",
      "source": "Source name (e.g., Refrigerator Inverter Coil, Window Traffic, Fluorescent Hum)",
      "frequencyHz": number (estimated frequency e.g. 14500),
      "frequencyType": "infrasound" | "audible_human" | "canine_high_pitch" | "ultrasound",
      "intensityDb": number (estimated dB),
      "stressFactor": "calming" | "neutral" | "distracting" | "alarm",
      "description": "How this sound frequency impacts a dog's auditory cortex",
      "x": number (percentage 0 to 100 of image width),
      "y": number (percentage 0 to 100 of image height)
    }
  ],
  "hazards": [
    {
      "id": "hazard-1",
      "hazard": "Hazard name (e.g., Polished Hardwood Slip Zone, Toxic Ficus Plant, Exposed Electrical Cord)",
      "category": "slip_surface" | "toxic_ingestion" | "choking_hazard" | "sharp_biomechanical" | "sensory_overload",
      "severity": "low" | "medium" | "high" | "critical",
      "recommendation": "Actionable adjustment to make this environment safer for the dog",
      "x": number (percentage 0 to 100 of image width),
      "y": number (percentage 0 to 100 of image height)
    }
  ],
  "monologue": {
    "headline": "A short, characterful 1-sentence exclamation from the dog's internal perspective",
    "thoughtStream": [
      "Stream of consciousness line 1 (what their nose registers first)",
      "Stream of consciousness line 2 (what their ears/eyes pick up)",
      "Stream of consciousness line 3 (their instinctual urge / desire)"
    ],
    "primaryFocus": "The single most magnetic object or zone in this room for this dog",
    "emotionalState": "e.g., Alert curiosity with mild scent distraction",
    "tailWagPrediction": "e.g., Slow relaxed horizontal sweeping (Curious & Content)"
  },
  "enrichmentPlan": [
    {
      "title": "Title of tailored enrichment activity",
      "category": "olfactory_search" | "mental_decompression" | "physical_ergonomics" | "sound_desensitization",
      "difficulty": "easy" | "moderate" | "advanced",
      "instructions": "Step-by-step guidance for the pet parent in this specific environment",
      "durationMinutes": number (5 to 30)
    }
  ]
}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: base64,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: 'application/json',
        systemInstruction,
        temperature: 0.25,
      },
    });

    const responseText = response.text || '';
    
    // Parse JSON safely
    let parsed: EnvironmentalAnalysis;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      // If wrapped in markdown code fence
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse Gemini response as structured JSON.');
      }
    }

    parsed.timestamp = new Date().toISOString();
    parsed.modelUsed = model;

    return parsed;
  } catch (err: unknown) {
    console.error('Gemini Multimodal Analysis Error:', err);
    throw err;
  }
}
