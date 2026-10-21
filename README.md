# Sahan Madusanka — Engineering Portfolio

An interactive, high-performance portfolio for **Sahan Madusanka**, Electronic Engineer specializing in **Biomedical Engineering**, **Embedded Systems**, **RF Engineering**, and **Human-Computer Interaction (HCI)**.

The application features a real-time, interactive WebGL 3D canvas displaying the custom-engineered **AI Biomedical Innovation Core** apparatus alongside showcase sections for research publications, real-world embedded hardware projects, career timeline, university life, and curriculum vitae.

---

## ⚡ Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/) with Turbopack
- **UI Runtime:** [React 19](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/)
- **3D & WebGL Engine:** [Three.js](https://threejs.org/), [@react-three/fiber](https://r3f.docs.pmnd.rs/), [@react-three/drei](https://github.com/pmndrs/drei), and [@liveroom-tech/react-immersive](https://liveroom.tech/)
- **Styling & Design System:** [Tailwind CSS v4](https://tailwindcss.com/) + Custom CSS engineering tokens & thematic color palettes
- **Data Layer:** [Firebase Firestore](https://firebase.google.com/docs/firestore) with resilient offline static seed fallback
- **Icons & UI Utilities:** [Lucide React](https://lucide.dev/), `clsx`, `tailwind-merge`
- **3D Geometry Pipeline:** Python (`trimesh`, `numpy`, `scipy`) exporting PBR glTF/GLB models

---

## 🚀 Quick Start

### Prerequisites
- **Node.js:** `>= 20.0.0` (v22 recommended)
- **Package Manager:** `npm` or `pnpm`
- **Python (Optional, for 3D model regeneration):** `>= 3.10` with `numpy`, `trimesh`, `scipy`

### 1. Installation
```bash
cd engineering-portfolio
npm install
```

### 2. Environment Variables
Create a local `.env.local` file from `.env.example` if connecting to your Firebase backend:
```bash
cp .env.example .env.local
```
*(If Firebase variables are omitted, the application automatically loads the built-in offline seed data seamlessly).*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Production Build
```bash
npm run build
npm run start
```

---

## 📁 Repository Structure

```text
engineering-portfolio/
├── app/
│   ├── globals.css              # Custom CSS design system tokens, themes, & HUD styles
│   ├── layout.tsx               # Root layout with metadata, viewports, & fonts
│   └── page.tsx                 # Main single-page interactive portfolio controller
├── components/
│   └── immersive-viewer.tsx     # Three.js 3D model viewer with orientation & material controls
├── docs/
│   ├── architecture.md          # Full system architecture, 3D pipeline, & data flow
│   └── adr/                     # Architecture Decision Records (ADRs)
│       ├── 0001-procedural-3d-model-pipeline.md
│       └── 0002-hybrid-firestore-data-layer.md
├── model-creation/              # Procedural Python 3D geometry pipeline
│   ├── generate_biomed_core.py  # Primary generator: AI Biomedical Innovation Core GLB
│   ├── generate_dna_helix.py    # Foundational generator: DNA Double Helix GLB
│   ├── requirements.txt         # Python dependencies (numpy, trimesh, scipy)
│   └── README.md                # Mathematical concepts & generation documentation
├── public/
│   ├── models/                  # Binary GLB 3D assets (sahan_madusanka_biomed2.glb, etc.)
│   └── icons & images           # Favicons, project previews, & logos
├── src/
│   ├── data/
│   │   ├── firestoreData.ts     # Firebase Firestore queries & client-side seeding
│   │   └── portfolioData.ts     # Static profile, fallback projects, & 3D configurations
│   └── lib/
│       └── firebase.ts          # Firebase SDK client initialization
├── .agents/                     # AI pairing rules & engineering standards
├── AGENTS.md                    # Universal AI agent guidelines
├── CLAUDE.md                    # Quick command cheatsheet for AI assistants
└── package.json                 # Project dependencies & scripts
```

---

## 🧬 3D Procedural Model Pipeline

The interactive 3D model on the hero section is procedurally generated using Python scripts located directly in `model-creation/`:

- **Primary Generator:** `model-creation/generate_biomed_core.py`
- **Output Asset:** `public/models/sahan_madusanka_biomed2.glb`
- **Convenience Command:** `npm run generate:model`

### Anatomical & Cybernetic Features
1. **Machined Cyber Pedestal Base:** Heavy chrome foot rim, dark titanium housing, glowing front arc-reactor core, radiating PCB traces, and flanking hydraulic support columns.
2. **Central Spine & Perimeter Cage:** Vertical chrome spine with 4 outer cylindrical stabilization pillars.
3. **Dual Stabilizer Gimbal Rings:** Mid (Z=3.30) and Upper (Z=6.25) gimbal rings with multi-directional optical sensor pods.
4. **Bioluminescent DNA Double Helix:** Dual intertwining cyan and magenta helices with base-pair rungs and molecular node beads.
5. **Central Anatomical Cyber-Heart:** Centered ventricles and atria with aortic arch (magenta), pulmonary trunk (cyan), superior vena cava, and coronary micro-vessels.
6. **Lateral Vascular Trees:** Fractal arterial branches extending horizontally into chrome and colored ball-and-stick molecular clusters.
7. **Front AI Neural Microchip:** Anterior-mounted microchip with beveled chrome chassis, glowing holographic starburst core, and vertical cyber bus ribbons.
8. **Floating Crown Halo:** Concentric floating cyan holographic halo with peripheral digital glyph beads.

### Regenerating the 3D Model
To modify and rebuild the 3D asset:
```bash
# Option A: Via npm script
npm run generate:model

# Option B: Directly via Python
pip install -r model-creation/requirements.txt
python model-creation/generate_biomed_core.py
```
*The script automatically synchronizes the new GLB directly to `public/models/sahan_madusanka_biomed2.glb`.*

---

## 🎨 Theme & Styling System

The portfolio includes an engineering HUD aesthetic with multiple themes configured in `app/globals.css`:

- **Active Themes:** `terracotta` (default earthy engineering tone), `blue` (cyber-physical instrumentation)
- **HUD Elements:** Grid perspective planes (`.immersive-grid`), technical borders (`var(--line)`), chip silkscreen fonts, and interactive model orbits.
- **Orientation & Camera Controls:** Adjustable model rotation, exposure, and lighting parameters configured in `components/immersive-viewer.tsx`.

---

## 🔒 Security & Code Standards

- **Pre-commit Hooks:** Gitleaks scans via `.githooks/pre-commit` to prevent secret leaks.
- **Input Sanitization:** Rich text rendering sanitized with HTML entity filtering.
- **Immutability:** Functional state updates and defensive data transformation.
