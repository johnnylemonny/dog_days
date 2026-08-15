// Web Audio API canine frequency and acoustic simulation studio

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Plays a simulated canine high-frequency acoustic beacon or calming soundscape.
 */
export function playCanineAcousticTone(
  type:
    | 'ultrasound_whistle'
    | 'appliance_whine'
    | 'calming_hum'
    | 'radar_ping'
    | 'bark_sonar',
  durationSeconds = 1.2
) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'ultrasound_whistle') {
      // High-pitch frequency sweep (14 kHz - 18 kHz harmonic representation)
      osc.type = 'sine';
      osc.frequency.setValueAtTime(12000, now);
      osc.frequency.exponentialRampToValueAtTime(16500, now + durationSeconds);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + durationSeconds);
    } else if (type === 'appliance_whine') {
      // 8.5 kHz coil buzz with sub-harmonics
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(8500, now);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + durationSeconds);
    } else if (type === 'calming_hum') {
      // Low soothing theta rumble 120Hz
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(128, now);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.15, now + durationSeconds * 0.5);
      gain.gain.exponentialRampToValueAtTime(0.001, now + durationSeconds);
    } else if (type === 'radar_ping') {
      // Sonar ping for vector inspection
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2400, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.35);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    } else if (type === 'bark_sonar') {
      // Low double impulse
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(320, now + 0.15);

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSeconds + 0.1);
  } catch (err) {
    console.warn('Audio synthesis failed or blocked by browser autoplay policy:', err);
  }
}

/**
 * Reads aloud the canine internal monologue using the Web Speech Synthesis API with a natural English accent.
 */
export function speakCanineMonologue(text: string, onEnd?: () => void) {
  if (!('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel(); // Stop any previous speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 1.02;
  utterance.pitch = 1.1; // Slightly playful/curious tone

  // Select natural English voice
  const selectEnglishVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const preferredEnglishVoice =
        voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            (v.name.includes('Natural') ||
              v.name.includes('Google') ||
              v.name.includes('Jenny') ||
              v.name.includes('Samantha') ||
              v.name.includes('US English') ||
              v.name.includes('United States'))
        ) ||
        voices.find((v) => v.lang === 'en-US') ||
        voices.find((v) => v.lang.startsWith('en'));

      if (preferredEnglishVoice) {
        utterance.voice = preferredEnglishVoice;
      }
    }
  };

  selectEnglishVoice();

  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = selectEnglishVoice;
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
}

export function stopCanineSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
