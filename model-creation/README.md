# Procedural 3D Model Creation

This directory contains the Python-based mathematical and procedural modeling pipeline that generates the interactive 3D WebGL assets displayed on Sahan Madusanka's engineering portfolio.

---

## 📁 Contents

```text
model-creation/
├── generate_biomed_core.py  # Primary generator: AI Biomedical Innovation Core 3D model
├── generate_dna_helix.py    # Foundational generator: DNA Double Helix model
├── requirements.txt         # Python dependencies (numpy, trimesh, scipy)
└── README.md                # Mathematical concepts & generation documentation
```

---

## 🧬 Architectural & Mathematical Concepts

### 1. Dual Bioluminescent DNA Helices
- Generated via parametric space curves:
  $$\vec{r}_1(t) = \begin{bmatrix} R \cos(t) \\ R \sin(t) \\ z(t) \end{bmatrix}, \quad \vec{r}_2(t) = \begin{bmatrix} R \cos(t + \pi) \\ R \sin(t + \pi) \\ z(t) \end{bmatrix}$$
- Continuous cylindrical sweeps with spherical joint buffers in vibrant Cyan and Magenta.
- Periodic base-pair cross-bridges with central glowing white molecular beads.

### 2. Anatomical Cyber-Heart
- Muscular conical Left Ventricle with downward-pointing apex, Right Ventricle, and Atria modeled with scaled ellipsoids.
- Aortic arch constructed as a multi-point continuous 3D loft sweeping upward and branching into three cranial vessels.
- Interventricular groove traced by red coronary arteries and cyan cardiac veins.

### 3. Lateral Vascular & Molecular Ligand Trees
- Fractal bifurcation extending horizontally to the left and right.
- Branch tips terminate in ball-and-stick atomic clusters (chrome central atoms linked by bonds to cyan and magenta satellite ligands).

### 4. Front-Mounted AI Neural Microchip
- Mounted anteriorly at `[0, -0.63, 4.25]`.
- Beveled chrome frame with 4 corner mounting bolts, dark silicon substrate, and glowing blue holographic core with white/cyan neural starburst lattice.
- Downward and upward vertical cyber bus lines integrating directly into the biological tissue.

### 5. WebGL Draw Call Optimization
- More than 600 individual geometric components are grouped into **13 PBR material buckets** (`Chrome`, `Titanium`, `NeonCyan`, `HeartRed`, etc.).
- Meshes in each bucket are concatenated prior to export, reducing draw calls to 13 and ensuring 60fps performance in Three.js.

---

## 🚀 How to Run

### 1. Install Dependencies
```bash
# Using virtual environment (recommended)
pip install -r requirements.txt
```

### 2. Generate Models
```bash
# Generate the full hero model:
python generate_biomed_core.py

# Generate the foundational DNA model:
python generate_dna_helix.py
```

### 3. Auto-Synchronization
Both scripts automatically write output files to:
1. Local directory: `./sahan_madusanka_biomed2.glb`
2. Portfolio public assets: `../public/models/sahan_madusanka_biomed2.glb`
