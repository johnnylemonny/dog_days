import { DichromacyMode, SpectrumColorSample } from '../../types';

/**
 * Converts a standard 24-bit sRGB color to canine dichromatic color.
 * Dogs possess two cone types: S-cones (~429 nm, blue) and M-cones (~555 nm, yellow).
 * Reds and greens collapse into shades of yellow/tan and gray, while blues remain distinct.
 */
export function convertRgbToCanine(
  r: number,
  g: number,
  b: number,
  mode: DichromacyMode = 'canine_dichromacy',
  tapetumLucidum = false,
  tapetumIntensity = 0.35,
  motionBoost = false
): [number, number, number] {
  if (mode === 'full_spectrum') {
    return [r, g, b];
  }

  // Normalize sRGB to linear RGB [0, 1]
  const lr = r / 255;
  const lg = g / 255;
  const lb = b / 255;

  let cr = 0;
  let cg = 0;
  let cb = 0;

  if (mode === 'canine_dichromacy') {
    // Calibrated Brettel-Neitz Canine Color Transformation
    // Dogs perceive wavelengths around 429nm (blue) and 555nm (yellow)
    cr = 0.35 * lr + 0.65 * lg;
    cg = 0.35 * lr + 0.65 * lg;
    cb = -0.05 * lr - 0.05 * lg + 1.1 * lb;
  } else if (mode === 'protanopia') {
    cr = 0.56667 * lr + 0.43333 * lg;
    cg = 0.55833 * lr + 0.44167 * lg;
    cb = 0.24167 * lg + 0.75833 * lb;
  } else if (mode === 'deuteranopia') {
    cr = 0.625 * lr + 0.375 * lg;
    cg = 0.7 * lr + 0.3 * lg;
    cb = 0.3 * lg + 0.7 * lb;
  }

  // Tapetum Lucidum enhancement (retro-reflective night amplification in dark tones)
  if (tapetumLucidum) {
    const luminance = 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
    if (luminance < 0.45) {
      // Amplify shadow visibility and add subtle cyan-golden tapetal glow
      const boost = (0.45 - luminance) * tapetumIntensity;
      cr = Math.min(1, cr + boost * 0.4);
      cg = Math.min(1, cg + boost * 0.7);
      cb = Math.min(1, cb + boost * 0.9);
    }
  }

  // Motion Boost / Edge flicker highlight
  if (motionBoost) {
    const highContrast = Math.abs(cr - cb);
    if (highContrast > 0.3) {
      cr = Math.min(1, cr * 1.15);
      cb = Math.min(1, cb * 1.2);
    }
  }

  // Clamp and return 0-255 sRGB
  const finalR = Math.max(0, Math.min(255, Math.round(cr * 255)));
  const finalG = Math.max(0, Math.min(255, Math.round(cg * 255)));
  const finalB = Math.max(0, Math.min(255, Math.round(cb * 255)));

  return [finalR, finalG, finalB];
}

/**
 * Renders the canine dichromatic image onto a canvas with acuity blur and tapetal glow.
 */
export function processCanvasCanineVision(
  sourceCanvas: HTMLCanvasElement,
  targetCanvas: HTMLCanvasElement,
  options: {
    mode: DichromacyMode;
    acuityBlur: number; // 0 to 10
    tapetumLucidum: boolean;
    tapetumIntensity: number;
    motionBoost: boolean;
  }
) {
  const width = sourceCanvas.width;
  const height = sourceCanvas.height;

  if (width === 0 || height === 0) return;

  targetCanvas.width = width;
  targetCanvas.height = height;

  const targetCtx = targetCanvas.getContext('2d', { willReadFrequently: true });
  const sourceCtx = sourceCanvas.getContext('2d', { willReadFrequently: true });

  if (!targetCtx || !sourceCtx) return;

  // Apply visual acuity blur filter if set (simulating 20/75 dog vision)
  if (options.acuityBlur > 0) {
    targetCtx.filter = `blur(${options.acuityBlur * 0.75}px)`;
  } else {
    targetCtx.filter = 'none';
  }

  targetCtx.drawImage(sourceCanvas, 0, 0, width, height);

  // If full spectrum, no pixel manipulation needed
  if (options.mode === 'full_spectrum' && !options.tapetumLucidum && !options.motionBoost) {
    return;
  }

  const imageData = targetCtx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const len = data.length;

  for (let i = 0; i < len; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const [cr, cg, cb] = convertRgbToCanine(
      r,
      g,
      b,
      options.mode,
      options.tapetumLucidum,
      options.tapetumIntensity,
      options.motionBoost
    );

    data[i] = cr;
    data[i + 1] = cg;
    data[i + 2] = cb;
  }

  targetCtx.putImageData(imageData, 0, 0);
}

/**
 * Samples a pixel from an image and returns both human and canine perception breakdown.
 */
export function sampleSpectrumColor(
  r: number,
  g: number,
  b: number,
  mode: DichromacyMode = 'canine_dichromacy'
): SpectrumColorSample {
  const [cr, cg, cb] = convertRgbToCanine(r, g, b, mode);

  // Approximate dominant wavelength in nanometers
  let dominantWavelengthNm = 555;
  let note = 'Perceived as warm amber/yellow by canine M-cones (~555nm).';

  if (b > r + 30 && b > g + 20) {
    dominantWavelengthNm = 429;
    note = 'Strongly detected by canine S-cones (~429nm blue wavelength). Highly vivid to dogs.';
  } else if (r > 160 && g < 90 && b < 90) {
    dominantWavelengthNm = 650;
    note = 'Red is outside the canine cone sensitivity; perceived as dull brownish-gray.';
  } else if (g > 140 && r < 120 && b < 120) {
    dominantWavelengthNm = 520;
    note = 'Grass/green foliage falls in the neutral zone; seen as pale yellowish-tan.';
  } else if (Math.abs(r - g) < 15 && Math.abs(g - b) < 15) {
    dominantWavelengthNm = 500;
    note = 'Neutral achromatic tone, perceived identically as grayscale.';
  }

  return {
    humanRgb: { r, g, b },
    canineRgb: { r: cr, g: cg, b: cb },
    dominantWavelengthNm,
    caninePerceptionNote: note,
  };
}
