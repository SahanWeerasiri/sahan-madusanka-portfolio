# Assistant & Pairing Guide — Sahan Madusanka Engineering Portfolio

Guidance and fast-reference commands for AI pair programming assistants (Antigravity, Claude Code, Cursor, Codex).

Refer to [@AGENTS.md](AGENTS.md) for full engineering standards and core rules.

---

## ⚡ Essential Commands

### Web Application (`engineering-portfolio/`)
```bash
# Run local dev server (Turbopack)
npm run dev

# Production build & start
npm run build
npm start

# Type check
npx tsc --noEmit
```

### Procedural 3D Modeling Pipeline (`model-creation/`)
```bash
# Option A: Via npm script
npm run generate:model

# Option B: Directly via Python
pip install -r model-creation/requirements.txt
python model-creation/generate_biomed_core.py
# Output: public/models/sahan_madusanka_biomed2.glb
```

---

## 🗺️ Key Source Code Map

| File | Purpose |
| :--- | :--- |
| `app/page.tsx` | Main application view controller; handles tab navigation and project detail modals |
| `components/immersive-viewer.tsx` | WebGL 3D model viewer; controls orientation, position, scaling, and materials |
| `app/globals.css` | Design system tokens, color palettes (`terracotta`, `blue`), HUD frame borders |
| `src/data/portfolioData.ts` | Static profile info, 3D model configs, and fallback project datasets |
| `src/data/firestoreData.ts` | Firebase Firestore data queries and client-side database seeder |
| `model-creation/generate_biomed_core.py` | Python script generating the AI Biomedical Innovation Core 3D model |
| `model-creation/generate_dna_helix.py` | Python script generating the foundational DNA Double Helix 3D model |

---

## 🧬 3D Model Tweaks Quick Reference

### Adjusting Model Orientation in `components/immersive-viewer.tsx`:
```tsx
onModelLoaded={(scene) => {
  // Rotate model (radians: X=pitch, Y=yaw/turn, Z=roll)
  scene.rotation.set(0, Math.PI / 4, 0)
  
  // Lower or center inside frame
  scene.position.set(0, -0.5, 0)
  
  // Scale
  scene.scale.setScalar(1.0)
}}
```

### Adjusting Metalness & PBR Materials in `../test2.py`:
- `metallicFactor`: `0.0` (matte/organic) to `1.0` (pure reflective metal). Recommended `0.75 - 0.82` for chrome.
- `roughnessFactor`: `0.1` (glossy mirror) to `0.8` (diffuse). Recommended `0.22 - 0.30` for smooth metal sheen.

---

## 🛡️ Pre-Commit & Security Rules
- **No Secrets:** Never commit `.env` or hardcode API keys. Gitleaks runs on pre-commit (`.githooks/pre-commit`).
- **Sanitization:** Always sanitize HTML input before using `dangerouslySetInnerHTML`.
- **Immutability:** Do not mutate React state directly; return fresh objects and arrays.
