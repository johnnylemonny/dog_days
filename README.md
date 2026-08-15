# 🐾 CanisVision™
### Canine Neuro-Behavioral & Sensory Perception Studio
*Built on Google AI for the [DEV.to Weekend Challenge: Dog Days Edition](https://dev.to/challenges/weekend-2026-08-13)*

[![DEV.to Challenge](https://img.shields.io/badge/DEV.to-Weekend%20Challenge%20(Dog%20Days)-0A0A0A?style=for-the-badge&logo=devdotto&logoColor=white)](https://dev.to/challenges/weekend-2026-08-13)
[![Google AI](https://img.shields.io/badge/Built%20on-Google%20AI%20(Gemini%20Flash)-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS%20v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: PolyForm Noncommercial](https://img.shields.io/badge/License-PolyForm%20Noncommercial-amber?style=for-the-badge)](./LICENSE)

---

## 🌟 What is CanisVision?

Have you ever wondered what your dog actually sees when looking out the living room window, or why they suddenly freeze and sniff an empty corner of the kitchen floor?

**CanisVision** is a web-based canine sensory simulation and neuro-behavioral telemetry studio. It unites **authentic biophysical optical algorithms** (dichromatic color conversion, 20/75 visual acuity blur, *tapetum lucidum* retro-reflection, and 80Hz motion sensitivity) with the multimodal reasoning of **Google Gemini 3.1 Flash-Lite AI** to deconstruct any physical space from a dog’s perspective.

Unlike simple photo filters or toy generators, CanisVision operates as a **desktop-first interactive laboratory** for pet parents, veterinary behaviorists, and trainers.

---

## 🔬 The Biophysical Science Behind CanisVision

### 1. Dichromatic Photoreceptors (~429 nm & ~555 nm)
Dogs possess **two cone photoreceptor classes** rather than three:
- **S-Cones (~429 nm):** Sensitive to short blue/violet wavelengths. Blues and purples appear rich and distinct.
- **M-Cones (~555 nm):** Sensitive to yellow-green wavelengths.
- **Red-Green Invisibility:** Dogs lack red-sensitive L-cones. Reds (650–700 nm), oranges, and grass greens collapse into muted yellows, tans, and neutral grays. CanisVision implements a calibrated Brettel-Neitz transformation matrix in real-time.

### 2. Panoramic Visual Acuity (~20/75) & Motion Tracking
Dogs have a horizontal *visual streak* rather than a fovea, yielding static visual acuity of ~20/75. However, their **Critical Flicker Fusion rate is 70–85 Hz** (vs. ~55–60 Hz in humans), making them exceptionally sensitive to subtle peripheral movements.

### 3. Tapetum Lucidum (Night Vision Retro-Reflection)
A cellular retro-reflector behind the canine retina bounces unabsorbed photons back through photoreceptors, multiplying low-light sensitivity by ~4x with a distinctive cyan-golden glow.

### 4. Olfactory Dominance & Vomeronasal Mapping
With over 300 million scent receptors, dogs perceive physical spaces primarily as volatile molecular maps. Google Gemini Multimodal is prompted with veterinary ethology schemas to deduce invisible scent vectors, high-frequency coil whines, and ergonomic hazards from environmental imagery.

---

## 🚀 Key Features

### 🎛️ 1. Dual-Spectrum Sensory Canvas with Split Slider
- **Interactive Split Slider:** Seamlessly swipe between Human Trichromacy (20/20 full spectrum) and Canine Dichromacy (~20/75 yellow-blue spectrum).
- **Biophysical Spectrum Loupe:** Real-time color probe inspecting local RGB values, dominant nanometer wavelengths, and canine perception notes.
- **Interactive Vector Beacons:** Pulsing SVG beacons for Scent Dispersion, Ultrasound Waves, and Biomechanical Hazards.

### 🧠 2. Google Gemini Multimodal Deconstructor
- Powered by `@google/genai` and **`gemini-3.1-flash-lite`** (with in-app switching to `gemini-3.5-flash`).
- Returns structured biological telemetry:
  - **Canine Interest Index (0–100)** and **Neuro-Arousal Category** (`calm`, `engaged`, `overstimulated`, `anxious`, `reactive`).
  - **Canine Internal Monologue:** Characterful first-person stream of consciousness with Web Speech API audio playback.
  - **Scent Vectors:** Olfactory categories (food, pheromone, human, nature, decay) with intensity and freshness metrics.
  - **Acoustic Vectors:** Appliance coil hums, ultrasound deterrents, and traffic noise.
  - **Hazards & Ergonomics:** Slick tile slip zones, toxic ornamental plants, and choking risks with corrective recommendations.
  - **Enrichment Protocols:** Tailored training drills with celebratory micro-interactions.

### 🔊 3. Interactive Canine Acoustic Synthesizer (Web Audio API)
- Real-time synthesizer simulating canine frequency ranges (40 Hz to 65,000 Hz ultrasound whistles, appliance inverter whines, and calming theta hums).

### ⚡ 4. Zero-Friction Pre-Baked Scenarios & Safe BYOK Vault
- **5 Pre-analyzed Scenarios:** Living Room, Kitchen Counter, Suburban Backyard, Urban Sidewalk, and Agility Park. Evaluators and judges can test 100% of the studio with **1 click without an API key**.
- **Bring Your Own Key (BYOK):** Safe client-side `localStorage` storage for Google AI Studio free tier keys to analyze custom dog photos or camera snapshots.

---

## ⌨️ Desktop Workstation Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Space</kbd> | Snap split divider to center (50%) or toggle views |
| <kbd>1</kbd> – <kbd>5</kbd> | Switch instantly between pre-analyzed demo scenes |
| <kbd>H</kbd> | Toggle Olfactory Scent Heatmap overlay |
| <kbd>S</kbd> | Toggle Acoustic Ultrasound Waves overlay |
| <kbd>Z</kbd> | Toggle Biomechanical Hazards overlay |
| <kbd>L</kbd> | Toggle Biophysical Spectrum Loupe inspector |
| <kbd>F</kbd> | Toggle Fullscreen Sensory Canvas mode |
| <kbd>M</kbd> | Read aloud Canine Internal Monologue (Speech API) |
| <kbd>Esc</kbd> | Close active modals / Exit fullscreen |

---

## 🛠️ Tech Stack & Architecture

```
+-----------------------------------------------------------------------+
|                              CanisVision                              |
|                   (React 19 / TypeScript / Vite 6)                    |
+-----------------------------------------------------------------------+
        |                                       |
+-----------------------+               +-------------------------------+
| Biophysical Engine    |               | Google AI Multimodal Engine   |
| - Dichromacy Matrix   |               | - @google/genai SDK (v2.17)   |
| - Canvas 2D / Shaders |               | - gemini-3.1-flash-lite       |
| - Web Audio FFT Synth |               | - Structured JSON Schema      |
+-----------------------+               +-------------------------------+
        |                                       |
+-----------------------------------------------------------------------+
| User Interface & Interaction Layer                                    |
| - Tailwind CSS v4 (Canine-spectrum themed: Yellow/Blue high contrast)  |
| - Lucide React Icons & Smooth Micro-interactions                      |
| - Interactive Split Sliders & Magnifier Loupe                         |
| - Local Storage Safe Key Vault (Zero server dependency)               |
+-----------------------------------------------------------------------+
```

---

## 🏃 Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) v20+ or v24+
- [pnpm](https://pnpm.io/) (or npm / yarn)

### Quick Start
```bash
# 1. Clone the repository
git clone https://github.com/johnnylemonny/dog_days.git
cd dog_days

# 2. Install dependencies
pnpm install

# 3. Start local development server
pnpm run dev

# 4. Open in your browser
# http://localhost:3000
```

### Production Build
```bash
pnpm run build
pnpm run preview
```

---

## 📄 License & Attribution

- **Author:** `johnnylemonny` (`Webilo`)
- **License:** [PolyForm Noncommercial License 1.0.0](./LICENSE)
- **DEV.to Submission:** Created for the [DEV.to Weekend Challenge: Dog Days Edition](https://dev.to/challenges/weekend-2026-08-13) (*Build on Google AI*).
