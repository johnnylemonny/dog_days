# AGENTS.md — CanisVision Developer & AI Agent Context

## 1. Project Overview
**CanisVision** is a canine senses simulation and environmental telemetry studio created for the **DEV.to Weekend Challenge (Dog Days Edition)** in the **Build on Google AI** category.

- **Author & Copyright:** `johnnylemonny`
- **Primary Technology Stack:** React 19, TypeScript 7, Vite 8 (Rolldown), Tailwind CSS v4, Lucide React, HTML5 Canvas API, Web Audio API, Web Speech API (English TTS), `@google/genai` (Google Gen AI SDK).
- **Target Category:** *Build on Google AI* (using `gemini-3.5-flash-lite` and `gemini-3.7-flash` with structured JSON schema outputs).
- **Hosting:** GitHub Pages via automated workflow (`.github/workflows/deploy.yml`).

---

## 2. Architectural Guidelines & Directory Structure

```
src/
├── types/                # Strict TypeScript interfaces
├── lib/
│   ├── vision/          # Biophysical optical algorithms (Brettel-Neitz canine dichromacy, tapetum lucidum, 20/75 acuity blur)
│   ├── audio/           # Web Audio API frequency sweep & ultrasound simulator (40Hz - 65kHz) + English TTS
│   ├── gemini/          # GoogleGenAI API wrapper, model registry, keyVault, prompt & structured schema
│   ├── fixtures/        # Pre-analyzed demo scene fixtures & canine breed profiles
│   └── utils.ts         # Formatting, Markdown report export, downloads
└── components/
    ├── layout/          # Header, Footer
    ├── vision/          # SplitSensoryCanvas, SpectrumLoupe, VectorOverlay, VisionControls
    ├── telemetry/       # TelemetryDashboard, CanineMonologueCard, ArousalRadar, ScentRadarCard, AcousticCard, HazardSafetyCard, EnrichmentPlan
    ├── controls/        # SceneSelector, BreedSelector
    ├── modals/          # ApiKeyModal, BiophysicsGuideModal, KeyboardShortcutsModal, ExportReportModal
    └── DesktopStudio.tsx# Workstation orchestrator
```

---

## 3. Core Design & Usability Principles

1. **Biophysical Rigor with Accessible Copywriting:** Canine vision is **dichromatic** (S-cones ~429nm blue, M-cones ~555nm yellow). Reds/greens collapse into yellows/tans/grays. Visual acuity is ~20/75. The UI presents this science in engaging, accessible language for dog owners and judges.
2. **Zero Friction for Evaluators:** The app includes 5 pre-computed scenario fixtures (`src/lib/fixtures/demoScenes.ts`). Evaluators can test 100% of the UI, animations, audio synthesis, and telemetry with 1 click without needing an API key.
3. **Safe Client-Side BYOK:** All API keys are stored in `localStorage` (`canisvision_gemini_api_key`), never transmitted to third-party endpoints or logged.
4. **Desktop & Mobile Responsive Workstation with Theme Engine:** Optimized for desktop screens with a 3-column panoramic layout and fluid single-column mobile viewports, keyboard shortcuts (`Space`, `1-5`, `H`, `S`, `Z`, `L`, `F`, `M`), interactive magnifier loupe, and crisp Light/Dark mode switcher.

---

## 4. Development & Build Commands

- **Install dependencies:** `pnpm install`
- **Development server:** `pnpm run dev`
- **Typecheck & Production build:** `pnpm run build`
- **Preview production build:** `pnpm run preview`
