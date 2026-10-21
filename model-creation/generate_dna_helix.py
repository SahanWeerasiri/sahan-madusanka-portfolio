#!/usr/bin/env python3
"""
Procedural DNA Double Helix 3D Model Generator
Foundational 3D model for Sahan Madusanka's Portfolio.

Dependencies:
    pip install -r requirements.txt

Outputs:
    - sahan_madusanka_biomed.glb (Local and in ../public/models/)
"""

import os
import shutil
import numpy as np
import trimesh

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LOCAL_OUTPUT = os.path.join(SCRIPT_DIR, "sahan_madusanka_biomed.glb")
PUBLIC_MODELS_DIR = os.path.join(SCRIPT_DIR, "..", "public", "models")
PUBLIC_OUTPUT = os.path.join(PUBLIC_MODELS_DIR, "sahan_madusanka_biomed.glb")

print("Generating DNA Double Helix 3D model...")

scene = trimesh.Scene()

# DNA Double Helix parameters
num_points = 60
t = np.linspace(0, 5 * np.pi, num_points)
radius = 1.2
height = 6.0

x1 = radius * np.cos(t)
y1 = radius * np.sin(t)
z1 = np.linspace(-height / 2, height / 2, num_points)

x2 = radius * np.cos(t + np.pi)
y2 = radius * np.sin(t + np.pi)
z2 = z1

# Generate the double helix spheres and connecting base pairs
for i in range(num_points):
    # Strand 1 (Cyan - Biomedical Tech vibe)
    s1 = trimesh.creation.icosphere(subdivisions=2, radius=0.08)
    s1.apply_translation([x1[i], y1[i], z1[i]])
    s1.visual.face_colors = [0, 210, 255, 255]
    scene.add_geometry(s1)

    # Strand 2 (Coral/Magenta - Clinical/Biological vibe)
    s2 = trimesh.creation.icosphere(subdivisions=2, radius=0.08)
    s2.apply_translation([x2[i], y2[i], z2[i]])
    s2.visual.face_colors = [255, 75, 110, 255]
    scene.add_geometry(s2)

    # Add central base-pair nodes periodically
    if i % 4 == 0:
        mid_point = np.array([(x1[i] + x2[i]) / 2, (y1[i] + y2[i]) / 2, (z1[i] + z2[i]) / 2])
        connector = trimesh.creation.icosphere(subdivisions=1, radius=0.06)
        connector.apply_translation(mid_point)
        connector.visual.face_colors = [240, 240, 255, 255]
        scene.add_geometry(connector)

# Export as GLB
scene.export(LOCAL_OUTPUT)
print(f"Exported local: {LOCAL_OUTPUT}")

if os.path.isdir(PUBLIC_MODELS_DIR):
    shutil.copyfile(LOCAL_OUTPUT, PUBLIC_OUTPUT)
    print(f"Auto-synced to Portfolio: {PUBLIC_OUTPUT}")

print("DNA Double Helix Model Ready!")
