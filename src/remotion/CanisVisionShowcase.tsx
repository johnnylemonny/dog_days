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
// SCENE 1: Title Card (0 - 65 frames / 0 - 2.1s)
// =========================================================================
const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 11, mass: 0.6 },
  });

  const textOpacity = interpolate(frame, [10, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textY = interpolate(frame, [10, 24], [25, 0], {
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
      {/* Background Amber Glow */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Big Vector Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          width: 140,
          height: 140,
          borderRadius: 36,
          overflow: 'hidden',
          boxShadow: '0 25px 60px -10px rgba(245, 158, 11, 0.6)',
          border: '3px solid rgba(255, 255, 255, 0.3)',
          marginBottom: 30,
        }}
      >
        <Img
          src={staticFile('logo.svg')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Huge Bold Title */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 82,
            fontWeight: 900,
            letterSpacing: '-3px',
            margin: 0,
            lineHeight: 1,
            color: '#ffffff',
          }}
        >
          Canis<span style={{ color: '#fbbf24' }}>Vision</span>
        </h1>
        <p
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: '#fbbf24',
            marginTop: 18,
            marginBottom: 0,
            letterSpacing: '-0.5px',
          }}
        >
          How Dogs Truly Sense The World
        </p>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 2: Vision Comparison (65 - 135 frames / 2.1 - 4.5s)
// =========================================================================
const VisionScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dynamic split scanning
  const splitPct = interpolate(frame, [10, 38, 65], [30, 70, 50], {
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
        padding: '24px 40px',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        opacity: fadeIn,
      }}
    >
      {/* Big Title */}
      <h2
        style={{
          fontSize: 48,
          fontWeight: 900,
          margin: '0 0 20px 0',
          letterSpacing: '-1.5px',
          textAlign: 'center',
        }}
      >
        Dichromatic Canine Vision
      </h2>

      {/* Large In-Camera Split Viewport */}
      <div
        style={{
          position: 'relative',
          width: 980,
          height: 440,
          borderRadius: 24,
          overflow: 'hidden',
          border: '3px solid rgba(255, 255, 255, 0.25)',
          boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.8)',
          backgroundColor: '#0f172a',
        }}
      >
        {/* Left Side: Human Color */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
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
                width: 980,
                height: 440,
                objectFit: 'cover',
              }}
            />
            {/* Huge Human Label */}
            <div
              style={{
                position: 'absolute',
                top: 24,
                left: 24,
                padding: '12px 28px',
                borderRadius: 16,
                backgroundColor: 'rgba(2, 6, 23, 0.9)',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                fontSize: 22,
                fontWeight: 900,
                color: '#ffffff',
                backdropFilter: 'blur(8px)',
              }}
            >
              HUMAN (Full Color)
            </div>
          </div>

          {/* Right Side: Dog Color */}
          <div
            style={{
              width: `${100 - splitPct}%`,
              height: '100%',
              overflow: 'hidden',
              position: 'relative',
              filter: 'sepia(0.75) hue-rotate(180deg) saturate(2) contrast(1.1) blur(1.5px)',
            }}
          >
            <Img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
              style={{
                width: 980,
                height: 440,
                objectFit: 'cover',
                marginLeft: `-${(splitPct / 100) * 980}px`,
              }}
            />
          </div>
        </div>

        {/* Huge Dog Label */}
        <div
          style={{
            position: 'absolute',
            top: 24,
            right: 24,
            padding: '12px 28px',
            borderRadius: 16,
            backgroundColor: '#fbbf24',
            border: '2px solid #020617',
            fontSize: 22,
            fontWeight: 900,
            color: '#020617',
            boxShadow: '0 10px 25px rgba(245, 158, 11, 0.6)',
          }}
        >
          DOG (Blue & Yellow)
        </div>

        {/* Golden Split Slider Bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${splitPct}%`,
            width: 5,
            backgroundColor: '#fbbf24',
            boxShadow: '0 0 25px #fbbf24',
            transform: 'translateX(-50%)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 44,
              height: 44,
              borderRadius: '50%',
              backgroundColor: '#fbbf24',
              border: '3px solid #020617',
              boxShadow: '0 0 20px rgba(245, 158, 11, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#020617',
              fontWeight: 900,
              fontSize: 22,
            }}
          >
            ↔
          </div>
        </div>
      </div>

      {/* Two Big Pills */}
      <div
        style={{
          display: 'flex',
          gap: 24,
          marginTop: 20,
        }}
      >
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(14, 165, 233, 0.2)',
            border: '1.5px solid rgba(14, 165, 233, 0.5)',
            fontSize: 18,
            fontWeight: 800,
            color: '#38bdf8',
          }}
        >
          🔵 S-Cones (429nm Blue)
        </div>
        <div
          style={{
            padding: '10px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(245, 158, 11, 0.2)',
            border: '1.5px solid rgba(245, 158, 11, 0.5)',
            fontSize: 18,
            fontWeight: 800,
            color: '#fbbf24',
          }}
        >
          🟡 M-Cones (555nm Yellow)
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 3: Multimodal Gemini AI (135 - 205 frames / 4.5 - 6.8s)
// =========================================================================
const TelemetryScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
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
        padding: '24px 40px',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        opacity: fadeIn,
      }}
    >
      {/* Big Title */}
      <h2
        style={{
          fontSize: 48,
          fontWeight: 900,
          margin: '0 0 8px 0',
          letterSpacing: '-1.5px',
          textAlign: 'center',
        }}
      >
        Google Gemini AI Telemetry
      </h2>
      <p style={{ fontSize: 22, color: '#94a3b8', margin: '0 0 36px 0', fontWeight: 600 }}>
        Decoding invisible sensory dimensions
      </p>

      {/* 3 Giant Sensory Cards */}
      <div style={{ display: 'flex', gap: 28, width: 1000 }}>
        {/* Card 1: Scents */}
        <div
          style={{
            flex: 1,
            padding: '36px 28px',
            borderRadius: 24,
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            border: '2px solid rgba(245, 158, 11, 0.5)',
            textAlign: 'center',
            boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 12 }}>👃</div>
          <h3 style={{ fontSize: 26, fontWeight: 900, color: '#fbbf24', margin: '0 0 8px 0' }}>
            SCENTS
          </h3>
          <p style={{ fontSize: 18, color: '#cbd5e1', fontWeight: 700, margin: 0 }}>
            Invisible Trails
          </p>
        </div>

        {/* Card 2: Hearing */}
        <div
          style={{
            flex: 1,
            padding: '36px 28px',
            borderRadius: 24,
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            border: '2px solid rgba(14, 165, 233, 0.5)',
            textAlign: 'center',
            boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 12 }}>👂</div>
          <h3 style={{ fontSize: 26, fontWeight: 900, color: '#38bdf8', margin: '0 0 8px 0' }}>
            HEARING
          </h3>
          <p style={{ fontSize: 18, color: '#cbd5e1', fontWeight: 700, margin: 0 }}>
            65 kHz Ultrasound
          </p>
        </div>

        {/* Card 3: Thoughts */}
        <div
          style={{
            flex: 1,
            padding: '36px 28px',
            borderRadius: 24,
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            border: '2px solid rgba(16, 185, 129, 0.5)',
            textAlign: 'center',
            boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 12 }}>🧠</div>
          <h3 style={{ fontSize: 26, fontWeight: 900, color: '#34d399', margin: '0 0 8px 0' }}>
            THOUGHTS
          </h3>
          <p style={{ fontSize: 18, color: '#cbd5e1', fontWeight: 700, margin: 0 }}>
            Inner Monologue
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =========================================================================
// SCENE 4: Outro (205 - 270 frames / 6.8 - 9.0s)
// =========================================================================
const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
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
      {/* Background Glow */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, transparent 70%)',
          filter: 'blur(60px)',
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
            width: 100,
            height: 100,
            borderRadius: 28,
            overflow: 'hidden',
            margin: '0 auto 24px auto',
            boxShadow: '0 20px 50px -5px rgba(245, 158, 11, 0.6)',
            border: '3px solid rgba(255, 255, 255, 0.3)',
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
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: '-2px',
            margin: 0,
            color: '#ffffff',
          }}
        >
          Canis<span style={{ color: '#fbbf24' }}>Vision</span>
        </h2>

        {/* Big Bold Tags */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            marginTop: 24,
          }}
        >
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(245, 158, 11, 0.15)',
              border: '2px solid rgba(245, 158, 11, 0.5)',
              color: '#fcd34d',
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            🐾 DEV.to Challenge
          </div>
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(14, 165, 233, 0.15)',
              border: '2px solid rgba(14, 165, 233, 0.5)',
              color: '#38bdf8',
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            ⚡ Google AI
          </div>
        </div>

        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: '#94a3b8',
            marginTop: 28,
          }}
        >
          by <strong>johnnylemonny</strong>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CanisVisionShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#020617' }}>
      <Sequence from={0} durationInFrames={65}>
        <HeroScene />
      </Sequence>
      <Sequence from={65} durationInFrames={70}>
        <VisionScene />
      </Sequence>
      <Sequence from={135} durationInFrames={70}>
        <TelemetryScene />
      </Sequence>
      <Sequence from={205} durationInFrames={65}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
