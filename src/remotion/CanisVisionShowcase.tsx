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

// =========================================================================
// SCENE 1: Hero Opening (0 - 80 frames / 0 - 2.6s)
// =========================================================================
const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const titleOpacity = interpolate(frame, [12, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleY = interpolate(frame, [12, 30], [25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgeOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Dynamic Background Glow */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, rgba(14, 165, 233, 0.08) 50%, transparent 75%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Large Brand Vector Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          width: 120,
          height: 120,
          borderRadius: 32,
          overflow: 'hidden',
          boxShadow: '0 25px 50px -10px rgba(245, 158, 11, 0.5)',
          border: '3px solid rgba(255, 255, 255, 0.25)',
          marginBottom: 28,
        }}
      >
        <Img
          src={staticFile('logo.svg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Huge Title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 68,
            fontWeight: 900,
            letterSpacing: '-2px',
            margin: 0,
            lineHeight: 1,
            color: '#ffffff',
          }}
        >
          Canis<span style={{ color: '#fbbf24' }}>Vision</span>
        </h1>
        <p
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: '#cbd5e1',
            marginTop: 12,
            marginBottom: 28,
            letterSpacing: '-0.5px',
          }}
        >
          Canine Senses Simulation & Behavioral Telemetry
        </p>
      </div>

      {/* Badges */}
      <div
        style={{
          opacity: badgeOpacity,
          display: 'flex',
          gap: 18,
        }}
      >
        <div
          style={{
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(245, 158, 11, 0.15)',
            border: '1.5px solid rgba(245, 158, 11, 0.5)',
            color: '#fcd34d',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          🐾 DEV.to Weekend Challenge (Dog Days)
        </div>
        <div
          style={{
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(14, 165, 233, 0.15)',
            border: '1.5px solid rgba(14, 165, 233, 0.5)',
            color: '#38bdf8',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          ⚡ Build on Google AI (Gemini 3.5 Flash)
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 2: Canine Dichromatic Vision (80 - 170 frames / 2.6 - 5.6s)
// =========================================================================
const VisionScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Split Divider Sweeps across from 25% to 75%
  const splitPct = interpolate(frame, [10, 45, 75], [30, 75, 50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 40px',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        opacity: fadeIn,
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <span
          style={{
            fontSize: 15,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            color: '#fbbf24',
          }}
        >
          Biophysical Optical Engine
        </span>
        <h2 style={{ fontSize: 40, fontWeight: 900, margin: '4px 0 0 0', letterSpacing: '-1px' }}>
          Real-Time Brettel-Neitz Dichromatic Vision
        </h2>
      </div>

      {/* Large In-Video Split Comparison Canvas */}
      <div
        style={{
          position: 'relative',
          width: 960,
          height: 420,
          borderRadius: 24,
          overflow: 'hidden',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.8)',
          backgroundColor: '#0f172a',
        }}
      >
        {/* Full Image (Simulated Trichromacy on left, Dichromacy on right) */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
          {/* Human Trichromacy Left Side */}
          <div
            style={{
              width: `${splitPct}%`,
              height: '100%',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <Img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
              style={{
                width: 960,
                height: 420,
                objectFit: 'cover',
              }}
            />
            {/* Human Tag */}
            <div
              style={{
                position: 'absolute',
                top: 18,
                left: 18,
                padding: '8px 16px',
                borderRadius: 12,
                backgroundColor: 'rgba(2, 6, 23, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                fontSize: 14,
                fontWeight: 800,
                color: '#ffffff',
                backdropFilter: 'blur(8px)',
              }}
            >
              Human Vision (Full Color RGB)
            </div>
          </div>

          {/* Dog Dichromacy Right Side */}
          <div
            style={{
              width: `${100 - splitPct}%`,
              height: '100%',
              overflow: 'hidden',
              position: 'relative',
              filter: 'sepia(0.7) hue-rotate(180deg) saturate(1.8) contrast(1.1) blur(1.5px)',
            }}
          >
            <Img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
              style={{
                width: 960,
                height: 420,
                objectFit: 'cover',
                marginLeft: `-${(splitPct / 100) * 960}px`,
              }}
            />
          </div>
        </div>

        {/* Dog Tag (Right Side) */}
        <div
          style={{
            position: 'absolute',
            top: 18,
            right: 18,
            padding: '8px 16px',
            borderRadius: 12,
            backgroundColor: 'rgba(245, 158, 11, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            fontSize: 14,
            fontWeight: 900,
            color: '#020617',
            backdropFilter: 'blur(8px)',
          }}
        >
          Dog Vision (Blue ~429nm & Yellow ~555nm)
        </div>

        {/* Golden Split Divider Bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${splitPct}%`,
            width: 4,
            backgroundColor: '#fbbf24',
            boxShadow: '0 0 20px #fbbf24',
            transform: 'translateX(-50%)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 38,
              height: 38,
              borderRadius: '50%',
              backgroundColor: '#fbbf24',
              border: '3px solid #020617',
              boxShadow: '0 0 15px rgba(245, 158, 11, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#020617',
              fontWeight: 900,
              fontSize: 18,
            }}
          >
            ↔
          </div>
        </div>
      </div>

      {/* Feature Badges below */}
      <div
        style={{
          display: 'flex',
          gap: 20,
          marginTop: 18,
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 700, color: '#38bdf8' }}>
          🔵 S-Cones (429 nm Blue)
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#fbbf24' }}>
          🟡 M-Cones (555 nm Yellow)
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#cbd5e1' }}>
          👁️ 20/75 Visual Acuity Blur
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#34d399' }}>
          🌙 Tapetum Lucidum Night Booster
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 3: Gemini Multimodal AI Telemetry (170 - 265 frames / 5.6 - 8.8s)
// =========================================================================
const TelemetryScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const quoteScale = spring({
    frame,
    fps: 30,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 40px',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        opacity: fadeIn,
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <span
          style={{
            fontSize: 15,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            color: '#38bdf8',
          }}
        >
          Google Gemini Multimodal AI
        </span>
        <h2 style={{ fontSize: 40, fontWeight: 900, margin: '4px 0 0 0', letterSpacing: '-1px' }}>
          Decoding the Canine Neuro-Sensory Realm
        </h2>
      </div>

      {/* Main Internal Monologue Quote Card */}
      <div
        style={{
          transform: `scale(${quoteScale})`,
          width: 960,
          padding: '24px 32px',
          borderRadius: 20,
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          border: '2px solid rgba(245, 158, 11, 0.4)',
          boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.6)',
          marginBottom: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <span style={{ fontSize: 24 }}>🧠</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase' }}>
            Canine Internal Monologue (Golden Retriever)
          </span>
        </div>
        <p
          style={{
            fontSize: 22,
            fontStyle: 'italic',
            fontWeight: 700,
            color: '#f8fafc',
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          "The noisy gray machine is sleeping, but human smell is strongest on the fluffy throne."
        </p>
      </div>

      {/* 3 Bold Sensory Columns */}
      <div style={{ display: 'flex', gap: 20, width: 960 }}>
        {/* Card 1: Olfactory */}
        <div
          style={{
            flex: 1,
            padding: '20px 22px',
            borderRadius: 18,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1.5px solid rgba(245, 158, 11, 0.4)',
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 6 }}>👃</div>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fbbf24', margin: '0 0 6px 0' }}>
            Invisible Scent Vectors
          </h3>
          <p style={{ fontSize: 14, color: '#94a3b8', margin: 0, lineHeight: 1.4 }}>
            Food volatiles, pack pheromones & scent history mapped spatially in 2D coordinates.
          </p>
        </div>

        {/* Card 2: Acoustics */}
        <div
          style={{
            flex: 1,
            padding: '20px 22px',
            borderRadius: 18,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1.5px solid rgba(14, 165, 233, 0.4)',
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 6 }}>👂</div>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: '#38bdf8', margin: '0 0 6px 0' }}>
            Ultrasonic Hearing (65 kHz)
          </h3>
          <p style={{ fontSize: 14, color: '#94a3b8', margin: 0, lineHeight: 1.4 }}>
            Live tone sweep synthesis (40Hz - 65,000Hz) uncovering appliance motor whine stressors.
          </p>
        </div>

        {/* Card 3: Safety & Hazards */}
        <div
          style={{
            flex: 1,
            padding: '20px 22px',
            borderRadius: 18,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1.5px solid rgba(16, 185, 129, 0.4)',
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 6 }}>🛡️</div>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: '#34d399', margin: '0 0 6px 0' }}>
            Paws & Safety Audit
          </h3>
          <p style={{ fontSize: 14, color: '#94a3b8', margin: 0, lineHeight: 1.4 }}>
            Detects slippery floor joint risks, toxic plants & customized snuffle decompression drills.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 4: Grand Finale Outro (265 - 360 frames / 8.8 - 12s)
// =========================================================================
const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.8 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Background radial highlight */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, rgba(14, 165, 233, 0.08) 60%, transparent 80%)',
          filter: 'blur(70px)',
        }}
      />

      <div
        style={{
          transform: `scale(${scale})`,
          textAlign: 'center',
          zIndex: 2,
        }}
      >
        {/* Logo */}
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 26,
            overflow: 'hidden',
            margin: '0 auto 24px auto',
            boxShadow: '0 20px 45px -5px rgba(245, 158, 11, 0.5)',
            border: '2.5px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <Img
            src={staticFile('logo.svg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Title */}
        <h2
          style={{
            fontSize: 56,
            fontWeight: 900,
            letterSpacing: '-1.5px',
            margin: 0,
            color: '#ffffff',
          }}
        >
          Canis<span style={{ color: '#fbbf24' }}>Vision</span>
        </h2>
        <p
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: '#94a3b8',
            marginTop: 10,
            marginBottom: 32,
          }}
        >
          Bridging Canine Biophysics & Google Gemini AI
        </p>

        {/* Challenge Attribution Cards */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            padding: '12px 28px',
            borderRadius: 16,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          <span style={{ fontSize: 16, fontWeight: 800, color: '#fcd34d' }}>
            🐾 DEV.to Weekend Challenge: Dog Days Edition
          </span>
          <span style={{ color: '#64748b' }}>•</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: '#38bdf8' }}>
            ⚡ Build on Google AI
          </span>
        </div>

        <div
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: '#64748b',
            marginTop: 28,
          }}
        >
          Created by <strong style={{ color: '#cbd5e1' }}>johnnylemonny</strong>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CanisVisionShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#020617' }}>
      <Sequence from={0} durationInFrames={80}>
        <HeroScene />
      </Sequence>
      <Sequence from={80} durationInFrames={90}>
        <VisionScene />
      </Sequence>
      <Sequence from={170} durationInFrames={95}>
        <TelemetryScene />
      </Sequence>
      <Sequence from={265} durationInFrames={95}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
