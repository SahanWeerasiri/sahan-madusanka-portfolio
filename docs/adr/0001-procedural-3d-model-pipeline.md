# 1. Procedural 3D Biomedical Model Pipeline

Date: 2026-10-21

## Status

Accepted

## Context

The portfolio requires a visually arresting, high-tech 3D visual representing Sahan Madusanka's dual expertise in Biomedical Engineering and Embedded Systems / AI. The asset needs to be lightweight (<2 MB), mathematically precise (accurate double helices, anatomical heart proportions, parametric cylinders, PCB traces), easily modifiable in code, and optimized for real-time WebGL rendering with minimal draw calls.

## Alternatives Considered

1. **Manual 3D Modeling (Blender / Maya):** Hand-modeling all elements, exporting to GLB.
   - *Pros:* High creative freedom.
   - *Cons:* Difficult to script parametric helices, large unoptimized triangle counts, hard to automate synchronization during frontend iterations.
2. **Three.js Runtime Procedural Meshes:** Constructing all cylinders, tori, and nodes inside React / Three.js at runtime.
   - *Pros:* No static file download.
   - *Cons:* Heavy browser CPU initialization lag on page load, complex boilerplate inside React components, difficult to reuse across different viewers.
3. **Python (Trimesh + NumPy) Pipeline with PBR GLTF Export:** Generating geometry parametrically in Python, consolidating meshes into PBR buckets, and exporting a unified binary `.glb`.
   - *Pros:* Mathematical precision, rapid compile time (<2 seconds), PBR standard materials, lightweight output (1.3 MB), single draw-call-per-material optimization, auto-syncs to the web app public assets.

## Decision

We chose **Alternative 3: Python (Trimesh + NumPy) Pipeline** implemented in `model-creation/generate_biomed_core.py`:
- All components are parametrically defined and categorized into 13 PBR material buckets (`Chrome`, `Titanium`, `NeonCyan`, `HeartRed`, etc.).
- Meshes are concatenated prior to export, reducing over 600 individual sub-meshes to **13 WebGL draw calls**.
- Standard glTF `pbrMetallicRoughness` parameters (`metallicFactor`, `roughnessFactor`, `baseColorFactor`) are assigned to achieve realistic metallic sheens and organic matte textures.
- The build script automatically copies the exported GLB directly to `public/models/sahan_madusanka_biomed2.glb`.

## Consequences

* **Positive:** Instantaneous browser load time, silky 60fps rendering, total programmatic control over geometry, colors, and metalness.
* **Negative:** Modifying complex organic topology requires tweaking parametric functions in Python rather than sculpting in a visual DCC tool.
