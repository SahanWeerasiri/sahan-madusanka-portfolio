# Architecture & Technical Design

This document details the architectural design, 3D WebGL rendering pipeline, data flow, and styling system for the **Sahan Madusanka Engineering Portfolio**.

---

## 1. System Overview

The system is organized into two primary subsystems:
1. **Procedural 3D Modeling Pipeline (Python / Trimesh):** Generates high-fidelity, mathematically precise biomedical engineering 3D models with glTF PBR materials.
2. **Interactive Web Application (Next.js 16 / React 19 / Three.js):** Renders the portfolio interface, reactive tab navigation, interactive WebGL 3D viewer, and project inspection modals.

```mermaid
graph TD
    subgraph "Procedural 3D Pipeline (Python)"
        T2["model-creation/generate_biomed_core.py"] -->|Parametric Math & Trimesh| MESH[67k Triangle Mesh]
        MESH -->|PBR Bucket Consolidation| GLB[sahan_madusanka_biomed2.glb]
        GLB -->|Auto-Sync Copy| PUBLIC[public/models/]
    end

    subgraph "Web Application (Next.js 16 + React 19)"
        PUBLIC -->|HTTP Stream| LOADER[Three.js GLTFLoader]
        LOADER --> VIEWER[ImmersiveViewer Component]
        VIEWER --> THREE[Three.js WebGL Canvas]

        FS[(Firebase Firestore)] -.->|Async Fetch| DATA[firestoreData.ts]
        FALLBACK[portfolioData.ts Seed] -->|Default Fallback| DATA
        DATA --> PAGE[app/page.tsx Controller]
        PAGE --> TABS[Tabs: Home, Work, Research, CV, Experience, Campus]
        PAGE --> MODAL[Project Detail Modal]
    end
```

---

## 2. 3D WebGL Rendering Pipeline

### Model Loading & Transformation (`components/immersive-viewer.tsx`)
The hero visual embeds `@liveroom-tech/react-immersive` which wraps Three.js and `@react-three/fiber`:

- **Asset Path:** `/models/sahan_madusanka_biomed2.glb`
- **Model Loader:** `GLTFLoader` asynchronously parses the binary container into a Three.js `Scene` / `Object3D`.
- **Orientation & Transform Hook (`onModelLoaded`):**
  - Allows direct programmatic rotation (`scene.rotation.set(...)`) and position offsets (`scene.position.set(...)`).
  - Traverses all child meshes to enforce correct sRGB color spaces on texture maps and optimize materials.
- **Lighting & Camera:**
  - Directional light (intensity 1.5) + Ambient fill (intensity 0.8 to 1.0).
  - OrbitControls / CameraControls support smooth auto-rotation and interactive drag-to-inspect.

### Frame Border & Layout HUD
The 3D container is styled via `.immersive-shell` and `.immersive-hero` in `app/globals.css`:
- Border styling (`border: 1px solid var(--line)`) binds the canvas directly to the active portfolio theme.
- Perspective engineering background grid (`.immersive-grid`) provides depth below the 3D apparatus.

---

## 3. Geometry Generation Architecture (`model-creation/`)

### Draw Call & Geometry Consolidation
Directly exporting hundreds of individual meshes creates severe draw call overhead in WebGL. `model-creation/generate_biomed_core.py` solves this via **PBR Bucket Consolidation**:

1. Sub-meshes (cylinders, tori, spheres, boxes) are tagged with a specific material category (e.g., `Chrome`, `Titanium`, `NeonCyan`, `HeartRed`).
2. All sub-meshes in a bucket are unified via `trimesh.util.concatenate()`.
3. Each unified mesh receives a dedicated `PBRMaterial` (`metallicFactor`, `roughnessFactor`, `baseColorFactor`) and fallback RGBA vertex colors.
4. **Result:** The 67,256 triangles across 600+ physical parts are collapsed into just **13 WebGL draw calls**, enabling silky 60fps rendering on desktop and mobile devices.

---

## 4. Data Layer & Resilience

### Hybrid Firestore + Static Seed Architecture
Data is managed through `src/data/firestoreData.ts` and `src/data/portfolioData.ts`:

- **Primary Source:** If Firebase credentials are configured in `.env.local`, `fetchPortfolioData()` queries collections for `projects`, `publications`, `experience`, and `universityLife`.
- **Zero-Config Fallback:** If Firebase is uninitialized or unreachable, the application automatically falls back to `emptyPortfolioData` or the built-in seed definitions in `portfolioData.ts`.
- **Client-Side Seeding:** The `seedPortfolioData()` utility can populate a fresh Firestore database directly from code without manual console entry.

---

## 5. Styling & Design System

The application uses Tailwind CSS v4 combined with CSS Custom Properties in `app/globals.css`:

| Token | Terracotta Theme | Blue Theme | Purpose |
| :--- | :--- | :--- | :--- |
| `--background` | `#e7e5df` | `#e6ebf0` | Main application backdrop |
| `--paper` | `#f2f0ea` | `#f4f7fa` | Card and panel background |
| `--line` | `#c5c5bc` | `#c3ccd5` | Structural borders & HUD outlines |
| `--signal` | `#d84b32` | `#2878b8` | Primary accent color |
| `--dark-bg` | `#151a17` | `#101a24` | 3D canvas and dark section background |

Theme switching is achieved by updating the `data-theme` attribute on the `<html>` root element.
