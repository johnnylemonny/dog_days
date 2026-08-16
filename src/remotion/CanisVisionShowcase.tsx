import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
  Img,
} from 'remotion';

// ==========================================
// SCENE 1: Intro (0 - 90 frames / 0 - 3s)
// ==========================================
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  const titleOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleY = interpolate(frame, [15, 35], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Glow Background */}
      <div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, rgba(14, 165, 233, 0.05) 60%, transparent 80%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          width: 110,
          height: 110,
          borderRadius: 28,
          overflow: 'hidden',
          boxShadow: '0 20px 40px -10px rgba(245, 158, 11, 0.4)',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          marginBottom: 24,
        }}
      >
        <Img
          src={staticFile('logo.svg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: '-1.5px',
            margin: 0,
            color: '#ffffff',
          }}
        >
          Canis<span style={{ color: '#fbbf24' }}>Vision</span>
        </h1>
        <p
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: '#94a3b8',
            marginTop: 8,
            marginBottom: 24,
          }}
        >
          Canine Senses Simulation & Behavioral Telemetry Studio
        </p>
      </div>

      {/* Badges */}
      <div
        style={{
          opacity: badgeOpacity,
          display: 'flex',
          gap: 16,
        }}
      >
        <div
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            color: '#fcd34d',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          ✨ DEV.to Weekend Challenge (Dog Days)
        </div>
        <div
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(14, 165, 233, 0.12)',
            border: '1px solid rgba(14, 165, 233, 0.4)',
            color: '#38bdf8',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          ⚡ Build on Google AI (Gemini Multimodal)
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 2: Vision Biophysics (90 - 180 / 3 - 6s)
// ==========================================
const VisionScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        opacity: fadeIn,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <span
          style={{
            fontSize: 13,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#fbbf24',
          }}
        >
          Biophysical Optical Engine
        </span>
        <h2 style={{ fontSize: 36, fontWeight: 900, margin: '4px 0 0 0' }}>
          Brettel-Neitz Canine Dichromacy & Acuity Blur
        </h2>
      </div>

      {/* Split Sensory Canvas Mockup */}
      <div
        style={{
          position: 'relative',
          width: 820,
          height: 440,
          borderRadius: 20,
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        }}
      >
        <Img
          src={staticFile('screenshots/cockpit-dark.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Highlight Overlay Card */}
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: 24,
            padding: '12px 20px',
            backgroundColor: 'rgba(2, 6, 23, 0.9)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            borderRadius: 14,
            backdropFilter: 'blur(8px)',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fbbf24' }}>
            🔬 Dichromatic Spectrum Simulation
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
            S-Cones (~429nm Blue) + M-Cones (~555nm Yellow) • 20/75 Visual Acuity
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 3: Gemini Telemetry (180 - 270 / 6 - 9s)
// ==========================================
const TelemetryScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const card1Y = interpolate(frame, [10, 30], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card2Y = interpolate(frame, [20, 40], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const card3Y = interpolate(frame, [30, 50], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        opacity: fadeIn,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <span
          style={{
            fontSize: 13,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#38bdf8',
          }}
        >
          Google Gemini Multimodal AI
        </span>
        <h2 style={{ fontSize: 36, fontWeight: 900, margin: '4px 0 0 0' }}>
          Deconstructing the Canine Sensory Realm
        </h2>
      </div>

      {/* 3 Telemetry Feature Cards */}
      <div style={{ display: 'flex', gap: 20, width: 900 }}>
        {/* Card 1: Monologue */}
        <div
          style={{
            flex: 1,
            padding: 24,
            borderRadius: 18,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            transform: `translateY(${card1Y}px)`,
          }}
        >
          <div style={{ fontSize: 24, marginBottom: 8 }}>🧠</div>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: '#fbbf24', margin: '0 0 8px 0' }}>
            Dog Mind Stream
          </h3>
          <p style={{ fontSize: 12.5, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>
            First-dog cognitive stream of consciousness with English Web Speech TTS voice synthesis.
          </p>
        </div>

        {/* Card 2: Scents & Sounds */}
        <div
          style={{
            flex: 1,
            padding: 24,
            borderRadius: 18,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid rgba(14, 165, 233, 0.3)',
            transform: `translateY(${card2Y}px)`,
          }}
        >
          <div style={{ fontSize: 24, marginBottom: 8 }}>👃</div>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: '#38bdf8', margin: '0 0 8px 0' }}>
            Invisible Scent Trails
          </h3>
          <p style={{ fontSize: 12.5, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>
            Spatial coordinates of food volatiles, human pack scents & ultrasonic stress frequencies (40Hz - 65kHz).
          </p>
        </div>

        {/* Card 3: Safety & Enrichment */}
        <div
          style={{
            flex: 1,
            padding: 24,
            borderRadius: 18,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            transform: `translateY(${card3Y}px)`,
          }}
        >
          <div style={{ fontSize: 24, marginBottom: 8 }}>🛡️</div>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: '#34d399', margin: '0 0 8px 0' }}>
            Paws & Safety Audit
          </h3>
          <p style={{ fontSize: 12.5, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>
            Pinpoints slippery joint risks, toxic plants, choking hazards & tailored snuffle brain games.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 4: Outro (270 - 360 / 9 - 12s)
// ==========================================
const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 22,
            overflow: 'hidden',
            margin: '0 auto 20px auto',
            boxShadow: '0 15px 35px -5px rgba(245, 158, 11, 0.4)',
            border: '2px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <Img
            src={staticFile('logo.svg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <h2 style={{ fontSize: 44, fontWeight: 900, margin: 0 }}>
          Experience <span style={{ color: '#fbbf24' }}>CanisVision</span>
        </h2>
        <p style={{ fontSize: 18, color: '#94a3b8', marginTop: 8, marginBottom: 28 }}>
          Live Demo Available • Zero-Key Evaluator Presets • 100% Client-Side BYOK
        </p>

        <div
          style={{
            display: 'inline-block',
            padding: '14px 28px',
            borderRadius: 14,
            backgroundColor: '#fbbf24',
            color: '#020617',
            fontSize: 16,
            fontWeight: 800,
            fontFamily: 'monospace',
            boxShadow: '0 10px 25px -5px rgba(245, 158, 11, 0.4)',
          }}
        >
          johnnylemonny.github.io/dog_days
        </div>

        <div style={{ fontSize: 13, color: '#64748b', marginTop: 24 }}>
          Created by <strong>johnnylemonny</strong> for DEV.to Weekend Challenge (Dog Days)
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CanisVisionShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#020617' }}>
      <Sequence from={0} durationInFrames={90}>
        <IntroScene />
      </Sequence>
      <Sequence from={90} durationInFrames={90}>
        <VisionScene />
      </Sequence>
      <Sequence from={180} durationInFrames={90}>
        <TelemetryScene />
      </Sequence>
      <Sequence from={270} durationInFrames={90}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
