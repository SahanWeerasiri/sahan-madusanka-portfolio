#!/usr/bin/env python3
"""
AI Biomedical Innovation Core
Procedural 3D Model Generator for Sahan Madusanka's Portfolio.

Generates the futuristic Biomedical Engineering & AI Apparatus 3D asset:
1. Cybernetic base pedestal with illuminated arc-reactor eye & PCB traces
2. Central chrome spine & 4-pillar perimeter stabilization cage
3. Dual stabilizer gimbal rings & optical sensor pods
4. Bioluminescent DNA double helices (Cyan & Magenta) with base-pair rungs
5. Central anatomical cyber-heart with aortic arch, pulmonary trunk, & coronary vessels
6. Lateral vascular capillary trees with terminal molecular ligand clusters
7. Front-mounted AI Neural Microchip with illuminated starburst lattice & bus traces
8. Floating cyan holographic crown halo

Dependencies:
    pip install -r requirements.txt

Outputs:
    - sahan_madusanka_biomed2.glb (Local in model-creation/)
    - ../public/models/sahan_madusanka_biomed2.glb (Auto-synced to Next.js portfolio)
"""

import math
import os
import shutil
import numpy as np
import trimesh

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LOCAL_OUTPUT = os.path.join(SCRIPT_DIR, "sahan_madusanka_biomed2.glb")
PUBLIC_MODELS_DIR = os.path.join(SCRIPT_DIR, "..", "public", "models")
PUBLIC_OUTPUT = os.path.join(PUBLIC_MODELS_DIR, "sahan_madusanka_biomed2.glb")

print("==================================================")
print("Generating AI Biomedical Innovation Core 3D Model...")
print("==================================================")

# ==================================================
# 1. PBR MATERIALS & COLOR PALETTES
# ==================================================

# Fallback RGBA arrays for vertex/face colors
RGBA_CHROME = [225, 235, 248, 255]
RGBA_CHROME_DARK = [115, 130, 150, 255]
RGBA_TITANIUM = [15, 25, 38, 255]
RGBA_GOLD = [255, 205, 70, 255]
RGBA_NEON_CYAN = [0, 230, 255, 255]
RGBA_CYAN_LIGHT = [140, 245, 255, 255]
RGBA_NEON_MAGENTA = [255, 45, 135, 255]
RGBA_CORAL = [255, 95, 130, 255]
RGBA_HEART_RED = [215, 38, 70, 255]
RGBA_HEART_DARK = [150, 20, 45, 255]
RGBA_VESSEL_CYAN = [0, 205, 240, 255]
RGBA_CYBER_BLUE = [30, 110, 255, 255]
RGBA_WHITE_GLOW = [245, 250, 255, 255]

# Standard glTF PBR Materials
MAT_CHROME = trimesh.visual.material.PBRMaterial(
    name="Chrome",
    baseColorFactor=[0.88, 0.92, 0.98, 1.0],
    metallicFactor=0.82,
    roughnessFactor=0.22,
)
MAT_CHROME_DARK = trimesh.visual.material.PBRMaterial(
    name="ChromeDark",
    baseColorFactor=[0.45, 0.52, 0.60, 1.0],
    metallicFactor=0.68,
    roughnessFactor=0.30,
)
MAT_TITANIUM = trimesh.visual.material.PBRMaterial(
    name="DarkTitanium",
    baseColorFactor=[0.06, 0.10, 0.15, 1.0],
    metallicFactor=0.58,
    roughnessFactor=0.38,
)
MAT_GOLD = trimesh.visual.material.PBRMaterial(
    name="Gold",
    baseColorFactor=[1.0, 0.80, 0.25, 1.0],
    metallicFactor=0.82,
    roughnessFactor=0.22,
)
MAT_NEON_CYAN = trimesh.visual.material.PBRMaterial(
    name="NeonCyan",
    baseColorFactor=[0.0, 0.90, 1.0, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.35,
)
MAT_CYAN_LIGHT = trimesh.visual.material.PBRMaterial(
    name="CyanLight",
    baseColorFactor=[0.55, 0.95, 1.0, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.30,
)
MAT_NEON_MAGENTA = trimesh.visual.material.PBRMaterial(
    name="NeonMagenta",
    baseColorFactor=[1.0, 0.18, 0.52, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.35,
)
MAT_CORAL = trimesh.visual.material.PBRMaterial(
    name="Coral",
    baseColorFactor=[1.0, 0.38, 0.50, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.45,
)
MAT_HEART_RED = trimesh.visual.material.PBRMaterial(
    name="HeartRed",
    baseColorFactor=[0.85, 0.15, 0.28, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.55,
)
MAT_HEART_DARK = trimesh.visual.material.PBRMaterial(
    name="HeartDark",
    baseColorFactor=[0.60, 0.08, 0.18, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.58,
)
MAT_VESSEL_CYAN = trimesh.visual.material.PBRMaterial(
    name="VesselCyan",
    baseColorFactor=[0.0, 0.80, 0.95, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.35,
)
MAT_CYBER_BLUE = trimesh.visual.material.PBRMaterial(
    name="CyberBlue",
    baseColorFactor=[0.12, 0.42, 1.0, 1.0],
    metallicFactor=0.05,
    roughnessFactor=0.30,
)
MAT_WHITE_GLOW = trimesh.visual.material.PBRMaterial(
    name="WhiteGlow",
    baseColorFactor=[0.96, 0.98, 1.0, 1.0],
    metallicFactor=0.0,
    roughnessFactor=0.20,
)

# Bucket dictionary for geometry consolidation
buckets = {
    "Chrome": ([], MAT_CHROME, RGBA_CHROME),
    "ChromeDark": ([], MAT_CHROME_DARK, RGBA_CHROME_DARK),
    "Titanium": ([], MAT_TITANIUM, RGBA_TITANIUM),
    "Gold": ([], MAT_GOLD, RGBA_GOLD),
    "NeonCyan": ([], MAT_NEON_CYAN, RGBA_NEON_CYAN),
    "CyanLight": ([], MAT_CYAN_LIGHT, RGBA_CYAN_LIGHT),
    "NeonMagenta": ([], MAT_NEON_MAGENTA, RGBA_NEON_MAGENTA),
    "Coral": ([], MAT_CORAL, RGBA_CORAL),
    "HeartRed": ([], MAT_HEART_RED, RGBA_HEART_RED),
    "HeartDark": ([], MAT_HEART_DARK, RGBA_HEART_DARK),
    "VesselCyan": ([], MAT_VESSEL_CYAN, RGBA_VESSEL_CYAN),
    "CyberBlue": ([], MAT_CYBER_BLUE, RGBA_CYBER_BLUE),
    "WhiteGlow": ([], MAT_WHITE_GLOW, RGBA_WHITE_GLOW),
}

def collect(category, mesh):
    if mesh is not None:
        buckets[category][0].append(mesh)

# ==================================================
# 2. GEOMETRY HELPERS
# ==================================================

def create_cylinder_between(start, end, radius, sections=12):
    start = np.asarray(start, dtype=float)
    end = np.asarray(end, dtype=float)
    direction = end - start
    length = np.linalg.norm(direction)
    if length < 1e-7:
        return None
    mesh = trimesh.creation.cylinder(radius=radius, height=length, sections=sections)
    transform = trimesh.geometry.align_vectors([0, 0, 1], direction)
    mesh.apply_transform(transform)
    mesh.apply_translation((start + end) / 2.0)
    return mesh

def add_cylinder(category, start, end, radius, sections=12):
    cyl = create_cylinder_between(start, end, radius, sections)
    if cyl is not None:
        collect(category, cyl)
    return cyl

def add_tube_path(category, points, radius, sections=10, joints=True):
    points = np.asarray(points, dtype=float)
    for i in range(len(points) - 1):
        add_cylinder(category, points[i], points[i+1], radius, sections)
    if joints:
        for p in points:
            sp = trimesh.creation.icosphere(subdivisions=1, radius=radius)
            sp.apply_translation(p)
            collect(category, sp)

def add_sphere(category, position, radius, subdivisions=2, scale=None):
    sp = trimesh.creation.icosphere(subdivisions=subdivisions, radius=radius)
    if scale is not None:
        sp.apply_scale(scale)
    sp.apply_translation(position)
    collect(category, sp)
    return sp

def add_box(category, extents, position, rotation_z=0):
    b = trimesh.creation.box(extents=extents)
    if rotation_z:
        b.apply_transform(trimesh.transformations.rotation_matrix(rotation_z, [0, 0, 1]))
    b.apply_translation(position)
    collect(category, b)
    return b

def add_torus(category, major_radius, minor_radius, position=[0, 0, 0], rotation=None,
              major_segments=48, minor_segments=8):
    vertices = []
    faces = []
    for i in range(major_segments):
        u = 2 * math.pi * i / major_segments
        for j in range(minor_segments):
            v = 2 * math.pi * j / minor_segments
            r = major_radius + minor_radius * math.cos(v)
            vertices.append([r * math.cos(u), r * math.sin(u), minor_radius * math.sin(v)])
    for i in range(major_segments):
        for j in range(minor_segments):
            a = i * minor_segments + j
            b = ((i + 1) % major_segments) * minor_segments + j
            c = (((i + 1) % major_segments) * minor_segments + (j + 1) % minor_segments)
            d = i * minor_segments + (j + 1) % minor_segments
            faces.append([a, b, c])
            faces.append([a, c, d])
    mesh = trimesh.Trimesh(vertices=vertices, faces=faces, process=False)
    if rotation is not None:
        mesh.apply_transform(rotation)
    mesh.apply_translation(position)
    collect(category, mesh)
    return mesh

# ==================================================
# 3. BIOMEDICAL ENGINEERING PLATFORM (PEDESTAL)
# ==================================================
print("[1/8] Building Base Pedestal & Cyber Reactor...")

# Chamfered chrome foot rim
b_foot = trimesh.creation.cylinder(radius=2.40, height=0.14, sections=48)
b_foot.apply_translation([0, 0, 0.07])
collect("Chrome", b_foot)
add_torus("Chrome", 2.36, 0.04, [0, 0, 0.14])

# Main cylindrical dark titanium chassis
b_chassis = trimesh.creation.cylinder(radius=2.12, height=0.95, sections=48)
b_chassis.apply_translation([0, 0, 0.62])
collect("Titanium", b_chassis)

# Chrome trim rings on chassis
b_trim = trimesh.creation.cylinder(radius=2.15, height=0.05, sections=48)
b_trim.apply_translation([0, 0, 1.09])
collect("Chrome", b_trim)

# Stepped Upper Deck & Energy Well
b_deck1 = trimesh.creation.cylinder(radius=1.75, height=0.16, sections=48)
b_deck1.apply_translation([0, 0, 1.18])
collect("Chrome", b_deck1)

b_deck2 = trimesh.creation.cylinder(radius=1.45, height=0.18, sections=48)
b_deck2.apply_translation([0, 0, 1.34])
collect("Titanium", b_deck2)

# Glowing energy well emitter rings
add_torus("NeonCyan", 1.05, 0.05, [0, 0, 1.44])
add_torus("Chrome", 0.70, 0.035, [0, 0, 1.47])

# Central base hub collar
b_hub = trimesh.creation.cylinder(radius=0.48, height=0.20, sections=32)
b_hub.apply_translation([0, 0, 1.52])
collect("Chrome", b_hub)

# Front Cybernetic Core / Arc Reactor Eye (Facing -Y)
rot_front = trimesh.transformations.rotation_matrix(np.pi/2, [1, 0, 0])
add_torus("Chrome", 0.46, 0.05, [0, -2.12, 0.62], rotation=rot_front)
add_torus("Titanium", 0.36, 0.04, [0, -2.12, 0.62], rotation=rot_front)
add_torus("NeonCyan", 0.28, 0.025, [0, -2.12, 0.62], rotation=rot_front)
add_sphere("CyberBlue", [0, -2.13, 0.62], 0.22, subdivisions=2, scale=[1, 0.45, 1])
add_sphere("CyanLight", [0, -2.15, 0.62], 0.10, subdivisions=2)

# Reactor top and bottom mechanical clamps
add_box("Chrome", [0.12, 0.08, 0.16], [0, -2.14, 0.62 + 0.48])
add_box("Chrome", [0.12, 0.08, 0.16], [0, -2.14, 0.62 - 0.48])

# PCB Circuit Traces on Front Chassis (Glowing Cyan)
for x_off in [-0.18, -0.09, 0.0, 0.09, 0.18]:
    add_cylinder("NeonCyan", [x_off, -2.13, 0.15], [x_off, -2.13, 0.62 - 0.48], 0.016, sections=6)
    add_cylinder("NeonCyan", [x_off, -2.13, 0.62 + 0.48], [x_off, -2.13, 1.08], 0.016, sections=6)

# Horizontal and curved circuit traces
for side in [-1, 1]:
    add_cylinder("NeonCyan", [side * 0.48, -2.10, 0.62], [side * 1.30, -1.95, 0.62], 0.018, sections=6)
    add_cylinder("NeonCyan", [side * 1.30, -1.95, 0.62], [side * 1.30, -1.95, 0.35], 0.018, sections=6)
    add_cylinder("NeonCyan", [side * 0.42, -2.10, 0.85], [side * 1.10, -2.00, 0.85], 0.016, sections=6)
    add_cylinder("NeonCyan", [side * 1.10, -2.00, 0.85], [side * 1.10, -2.00, 1.05], 0.016, sections=6)
    add_box("Gold", [0.08, 0.04, 0.06], [side * 1.30, -1.95, 0.35])
    add_box("Gold", [0.08, 0.04, 0.06], [side * 1.10, -2.00, 1.05])

# Flanking Heavy Hydraulic Support Columns (Symmetrical at X = +-1.75)
for side in [-1, 1]:
    add_box("Titanium", [0.42, 0.50, 0.85], [side * 1.75, 0, 0.65])
    h_cyl = trimesh.creation.cylinder(radius=0.14, height=1.15, sections=24)
    h_cyl.apply_translation([side * 1.75, 0, 0.95])
    collect("Chrome", h_cyl)
    add_box("Chrome", [0.38, 0.38, 0.20], [side * 1.75, 0, 1.50])
    add_tube_path("Chrome", [
        [side * 1.75, 0, 1.55],
        [side * 1.78, 0, 2.30],
        [side * 1.68, 0, 2.90],
        [side * 1.55, 0, 3.30]
    ], radius=0.075, sections=10)

# ==================================================
# 4. CENTRAL SPINE & PERIMETER SUPPORT CAGE
# ==================================================
print("[2/8] Building Central Spine & 4-Pillar Perimeter Cage...")

# Central vertical chrome spine
spine = trimesh.creation.cylinder(radius=0.10, height=5.20, sections=24)
spine.apply_translation([0, 0, 4.10])
collect("Chrome", spine)

# Machined collars along spine
for z_col in [1.60, 3.30, 4.25, 5.15, 6.25]:
    c_mesh = trimesh.creation.cylinder(radius=0.16, height=0.10, sections=24)
    c_mesh.apply_translation([0, 0, z_col])
    collect("Chrome", c_mesh)

# 4 Perimeter Vertical Cage Pillars (Radius = 1.35, from Z = 3.30 to 6.25)
cage_angles = [np.pi/4, 3*np.pi/4, 5*np.pi/4, 7*np.pi/4]
for ang in cage_angles:
    x_c = 1.35 * math.cos(ang)
    y_c = 1.35 * math.sin(ang)
    p_cyl = trimesh.creation.cylinder(radius=0.065, height=2.95, sections=16)
    p_cyl.apply_translation([x_c, y_c, 4.775])
    collect("Chrome", p_cyl)
    add_sphere("Chrome", [x_c, y_c, 6.25], 0.085, subdivisions=1)

# ==================================================
# 5. DUAL GIMBAL STABILIZER RINGS
# ==================================================
print("[3/8] Building Stabilizer Gimbal Rings & Sensor Pods...")

# Mid-Level Gimbal Ring (Z = 3.30)
add_torus("Chrome", 1.55, 0.075, [0, 0, 3.30], major_segments=64, minor_segments=10)
for ang in [0, np.pi/2, np.pi, 3*np.pi/2]:
    x_end = 1.55 * math.cos(ang)
    y_end = 1.55 * math.sin(ang)
    add_cylinder("Chrome", [0, 0, 3.30], [x_end, y_end, 3.30], 0.05, sections=8)

# Sensor / Camera Pods on Mid Gimbal Ring
add_sphere("Chrome", [0, -1.55, 3.30], 0.16, subdivisions=2)
add_sphere("CyberBlue", [0, -1.63, 3.30], 0.10, subdivisions=2)
add_torus("NeonCyan", 0.11, 0.02, [0, -1.63, 3.30], rotation=rot_front)
add_sphere("Chrome", [-1.55, 0, 3.30], 0.14, subdivisions=2)
add_sphere("Chrome", [1.55, 0, 3.30], 0.14, subdivisions=2)

# Upper Gimbal Ring (Z = 6.25)
add_torus("Chrome", 1.30, 0.065, [0, 0, 6.25], major_segments=64, minor_segments=10)
for ang in [0, np.pi/2, np.pi, 3*np.pi/2]:
    x_end = 1.30 * math.cos(ang)
    y_end = 1.30 * math.sin(ang)
    add_cylinder("Chrome", [0, 0, 6.25], [x_end, y_end, 6.25], 0.045, sections=8)

# ==================================================
# 6. DNA DOUBLE HELIX (LOWER & UPPER STAGES)
# ==================================================
print("[4/8] Generating Dual DNA Double Helices & Base Pairs...")

# Lower DNA Stage (Z = 1.55 to 3.30)
num_lower = 36
t_lower = np.linspace(0, 2.2 * np.pi, num_lower)
z_lower = np.linspace(1.55, 3.30, num_lower)
r_dna = 0.82

pts_lower_cyan = np.column_stack([r_dna * np.cos(t_lower), r_dna * np.sin(t_lower), z_lower])
pts_lower_mag = np.column_stack([r_dna * np.cos(t_lower + np.pi), r_dna * np.sin(t_lower + np.pi), z_lower])

add_tube_path("NeonCyan", pts_lower_cyan, radius=0.055, sections=8)
add_tube_path("NeonMagenta", pts_lower_mag, radius=0.055, sections=8)

for i in range(num_lower):
    if i % 3 == 0:
        mid_pt = (pts_lower_cyan[i] + pts_lower_mag[i]) / 2.0
        add_cylinder("NeonCyan", pts_lower_cyan[i], mid_pt, 0.022, sections=6)
        add_cylinder("NeonMagenta", mid_pt, pts_lower_mag[i], 0.022, sections=6)
        add_sphere("WhiteGlow", mid_pt, 0.045, subdivisions=1)
    if i % 4 == 0:
        add_sphere("CyanLight", pts_lower_cyan[i], 0.085, subdivisions=2)
        add_sphere("Coral", pts_lower_mag[i], 0.085, subdivisions=2)

# Upper DNA Stage (Z = 5.10 to 6.25)
num_upper = 28
t_upper = np.linspace(0.4 * np.pi, 2.2 * np.pi, num_upper)
z_upper = np.linspace(5.10, 6.25, num_upper)

pts_upper_cyan = np.column_stack([r_dna * np.cos(t_upper), r_dna * np.sin(t_upper), z_upper])
pts_upper_mag = np.column_stack([r_dna * np.cos(t_upper + np.pi), r_dna * np.sin(t_upper + np.pi), z_upper])

add_tube_path("NeonCyan", pts_upper_cyan, radius=0.055, sections=8)
add_tube_path("NeonMagenta", pts_upper_mag, radius=0.055, sections=8)

for i in range(num_upper):
    if i % 3 == 0:
        mid_pt = (pts_upper_cyan[i] + pts_upper_mag[i]) / 2.0
        add_cylinder("NeonCyan", pts_upper_cyan[i], mid_pt, 0.022, sections=6)
        add_cylinder("NeonMagenta", mid_pt, pts_upper_mag[i], 0.022, sections=6)
        add_sphere("WhiteGlow", mid_pt, 0.045, subdivisions=1)
    if i % 4 == 0:
        add_sphere("CyanLight", pts_upper_cyan[i], 0.085, subdivisions=2)
        add_sphere("Coral", pts_upper_mag[i], 0.085, subdivisions=2)

# ==================================================
# 7. CENTRAL ANATOMICAL CYBER-HEART
# ==================================================
print("[5/8] Crafting Anatomical Cyber-Heart & Great Vessels...")

# Left Ventricle (Cardiac Red)
add_sphere("HeartRed", [0.12, -0.06, 3.65], 0.40, subdivisions=3, scale=[0.85, 0.75, 1.15])
add_sphere("HeartRed", [0.18, -0.06, 4.05], 0.52, subdivisions=3, scale=[1.05, 0.90, 1.20])

# Right Ventricle (Darker cardiac muscle tone)
add_sphere("HeartDark", [-0.22, -0.06, 4.08], 0.48, subdivisions=3, scale=[0.95, 0.85, 1.15])
add_sphere("HeartDark", [-0.15, -0.12, 4.38], 0.32, subdivisions=3)

# Atria (Upper posterior chambers)
add_sphere("HeartRed", [0.26, 0.10, 4.62], 0.36, subdivisions=3, scale=[1.0, 0.9, 0.9])
add_sphere("HeartDark", [-0.30, 0.10, 4.58], 0.35, subdivisions=3, scale=[1.0, 0.9, 0.9])

# Aortic Arch (Deep Magenta Arterial Vessel)
aorta_points = [
    [0.10, -0.06, 4.45],
    [0.08, -0.06, 4.85],
    [0.00, -0.06, 5.22],
    [-0.22, 0.04, 5.18],
    [-0.38, 0.12, 4.80]
]
add_tube_path("NeonMagenta", aorta_points, radius=0.13, sections=12)

# 3 Branching Arteries from Aortic Arch
branch_starts = [[-0.14, -0.02, 5.20], [-0.03, -0.04, 5.22], [0.08, -0.04, 5.16]]
branch_ends = [[-0.18, -0.02, 5.48], [-0.04, -0.04, 5.54], [0.10, -0.04, 5.46]]
for bs, be in zip(branch_starts, branch_ends):
    add_cylinder("NeonMagenta", bs, be, 0.042, sections=8)
    add_sphere("NeonMagenta", be, 0.042, subdivisions=1)

# Pulmonary Trunk (Electric Cyan Vessel)
pulm_points = [
    [-0.15, -0.18, 4.35],
    [-0.05, -0.16, 4.65],
    [0.15, -0.08, 4.88]
]
add_tube_path("VesselCyan", pulm_points, radius=0.11, sections=12)
add_tube_path("VesselCyan", [[0.15, -0.08, 4.88], [0.42, 0.08, 4.82]], radius=0.085, sections=8)
add_tube_path("VesselCyan", [[-0.05, -0.16, 4.65], [-0.42, 0.08, 4.75]], radius=0.085, sections=8)

# Superior Vena Cava (Deep Blue)
add_cylinder("CyberBlue", [-0.36, 0.12, 4.60], [-0.36, 0.12, 5.25], 0.095, sections=12)

# Surface Coronary Vessels
coronary_art = [
    [-0.05, -0.42, 4.35],
    [0.02, -0.46, 4.00],
    [0.06, -0.42, 3.70],
    [0.08, -0.28, 3.48]
]
add_tube_path("Coral", coronary_art, radius=0.026, sections=6)

coronary_vein = [
    [-0.08, -0.41, 4.32],
    [-0.02, -0.45, 3.98],
    [0.02, -0.41, 3.68]
]
add_tube_path("NeonCyan", coronary_vein, radius=0.022, sections=6)

# ==================================================
# 8. LATERAL VASCULAR TREES & MOLECULAR CLUSTERS
# ==================================================
print("[6/8] Growing Lateral Vascular Trees & Molecular Ligand Nodes...")

def build_vascular_tree(side):
    root = [side * 0.35, -0.05, 4.25]
    branches = [
        ([side * 0.85, -0.15, 4.55], [side * 1.35, -0.25, 4.72], "Coral"),
        ([side * 0.85, -0.15, 4.55], [side * 1.48, -0.05, 4.52], "NeonCyan"),
        ([side * 0.80,  0.05, 4.20], [side * 1.40,  0.15, 4.28], "Coral"),
        ([side * 0.80,  0.05, 4.20], [side * 1.55, -0.10, 4.08], "NeonCyan"),
        ([side * 0.75, -0.10, 3.90], [side * 1.28, -0.20, 3.82], "Coral"),
        ([side * 0.75, -0.10, 3.90], [side * 1.42,  0.05, 3.72], "NeonCyan"),
    ]
    for inter, tip, col in branches:
        add_cylinder(col, root, inter, 0.032, sections=6)
        add_cylinder(col, inter, tip, 0.022, sections=6)
        add_sphere(col, inter, 0.035, subdivisions=1)
        
        # Terminal Molecular Ball-and-Stick Cluster
        add_sphere("Chrome", tip, 0.075, subdivisions=2)
        sat1 = [tip[0] + side * 0.12, tip[1] + 0.08, tip[2] + 0.08]
        sat2 = [tip[0] + side * 0.10, tip[1] - 0.08, tip[2] - 0.08]
        add_cylinder("Chrome", tip, sat1, 0.016, sections=6)
        add_cylinder("Chrome", tip, sat2, 0.016, sections=6)
        add_sphere("NeonCyan" if col == "Coral" else "NeonMagenta", sat1, 0.055, subdivisions=1)
        add_sphere("Coral" if col == "Coral" else "CyanLight", sat2, 0.055, subdivisions=1)

build_vascular_tree(-1)
build_vascular_tree(1)

# Lower & Upper Secondary Molecular Branches
for side in [-1, 1]:
    # Lower at Z = 2.45
    tip_low = [side * 1.22, -0.35, 2.45]
    root_low = [side * 0.82, -0.35, 2.45]
    add_cylinder("Chrome", root_low, tip_low, 0.022, sections=6)
    add_sphere("Chrome", tip_low, 0.075, subdivisions=2)
    sat_l1 = [tip_low[0] + side * 0.10, tip_low[1] + 0.08, tip_low[2] + 0.06]
    sat_l2 = [tip_low[0] + side * 0.08, tip_low[1] - 0.08, tip_low[2] - 0.06]
    add_cylinder("Chrome", tip_low, sat_l1, 0.016, sections=6)
    add_cylinder("Chrome", tip_low, sat_l2, 0.016, sections=6)
    add_sphere("NeonCyan", sat_l1, 0.055, subdivisions=1)
    add_sphere("NeonMagenta", sat_l2, 0.055, subdivisions=1)

    # Upper at Z = 5.65
    tip_up = [side * 1.15, -0.30, 5.65]
    root_up = [side * 0.80, -0.30, 5.65]
    add_cylinder("Chrome", root_up, tip_up, 0.022, sections=6)
    add_sphere("Chrome", tip_up, 0.075, subdivisions=2)
    sat_u1 = [tip_up[0] + side * 0.10, tip_up[1] + 0.08, tip_up[2] + 0.06]
    sat_u2 = [tip_up[0] + side * 0.08, tip_up[1] - 0.08, tip_up[2] - 0.06]
    add_cylinder("Chrome", tip_up, sat_u1, 0.016, sections=6)
    add_cylinder("Chrome", tip_up, sat_u2, 0.016, sections=6)
    add_sphere("CyanLight", sat_u1, 0.055, subdivisions=1)
    add_sphere("Coral", sat_u2, 0.055, subdivisions=1)

# ==================================================
# 9. FRONT AI MICROCHIP & NEURAL MATRIX CORE
# ==================================================
print("[7/8] Integrating Front AI Neural Microchip & Bus Ribbons...")

chip_pos = [0, -0.63, 4.25]

# Outer Chrome Frame
add_box("Chrome", [0.76, 0.08, 0.76], chip_pos)
add_box("Chrome", [0.66, 0.09, 0.66], chip_pos)

# 4 Corner Mounting Screws
for sx in [-0.32, 0.32]:
    for sz in [-0.32, 0.32]:
        add_cylinder("ChromeDark",
                     [chip_pos[0] + sx, chip_pos[1] - 0.03, chip_pos[2] + sz],
                     [chip_pos[0] + sx, chip_pos[1] - 0.06, chip_pos[2] + sz],
                     0.035, sections=8)

# Inner Dark Silicon Substrate
add_box("Titanium", [0.56, 0.07, 0.56], [chip_pos[0], chip_pos[1] - 0.01, chip_pos[2]])

# Glowing Cyber Blue Core
add_box("CyberBlue", [0.44, 0.05, 0.44], [chip_pos[0], chip_pos[1] - 0.025, chip_pos[2]])

# Inset Neural Starburst / Interconnect Lattice
neural_center = [chip_pos[0], chip_pos[1] - 0.045, chip_pos[2]]
add_sphere("WhiteGlow", neural_center, 0.045, subdivisions=2)

for ang in np.linspace(0, 2*np.pi, 8, endpoint=False):
    edge_node = [
        neural_center[0] + 0.16 * math.cos(ang),
        neural_center[1],
        neural_center[2] + 0.16 * math.sin(ang)
    ]
    add_cylinder("CyanLight", neural_center, edge_node, 0.012, sections=6)
    add_sphere("CyanLight", edge_node, 0.024, subdivisions=1)

# Vertical Bus Traces Flowing Downwards from Chip into Lower Heart
for x_bus in np.linspace(-0.20, 0.20, 6):
    add_cylinder("NeonCyan",
                 [x_bus, chip_pos[1] - 0.02, chip_pos[2] - 0.38],
                 [x_bus, chip_pos[1] + 0.05, chip_pos[2] - 0.78],
                 0.018, sections=6)

# Vertical Bus Traces Flowing Upwards from Chip into Aorta
for x_bus in np.linspace(-0.20, 0.20, 6):
    add_cylinder("NeonCyan",
                 [x_bus, chip_pos[1] - 0.02, chip_pos[2] + 0.38],
                 [x_bus, chip_pos[1] + 0.05, chip_pos[2] + 0.78],
                 0.018, sections=6)

# Lateral Pin Headers (Gold pins on left and right)
for side in [-1, 1]:
    for z_pin in np.linspace(-0.25, 0.25, 7):
        add_box("Gold", [0.09, 0.035, 0.035],
                [chip_pos[0] + side * 0.42, chip_pos[1], chip_pos[2] + z_pin])

# ==================================================
# 10. CROWN SPINDLE & FLOATING HOLOGRAPHIC HALO
# ==================================================
print("[8/8] Projecting Crown Spindle & Holographic Halo...")

crown_hub = trimesh.creation.cylinder(radius=0.28, height=0.12, sections=24)
crown_hub.apply_translation([0, 0, 6.45])
collect("Chrome", crown_hub)

add_sphere("Chrome", [0, 0, 6.55], 0.22, subdivisions=2)

# Vertical emitter needle
add_cylinder("Chrome", [0, 0, 6.60], [0, 0, 7.25], 0.025, sections=8)
add_sphere("CyanLight", [0, 0, 7.28], 0.045, subdivisions=2)

# Floating Holographic Halo (Z = 7.05)
add_torus("NeonCyan", 0.95, 0.038, [0, 0, 7.05], major_segments=64, minor_segments=8)
add_torus("NeonCyan", 0.78, 0.020, [0, 0, 7.05], major_segments=64, minor_segments=8)

# 16 Floating Digital Nodes around Halo
for ang in np.linspace(0, 2*np.pi, 16, endpoint=False):
    x_h = 0.95 * math.cos(ang)
    y_h = 0.95 * math.sin(ang)
    add_sphere("CyanLight", [x_h, y_h, 7.05], 0.030, subdivisions=1)

# ==================================================
# 11. SCENE CONSOLIDATION & EXPORT
# ==================================================
print("Optimizing and assembling GLTF scene buffers...")

scene = trimesh.Scene()
total_faces = 0

for cat_name, (mesh_list, pbr_mat, rgba_color) in buckets.items():
    if not mesh_list:
        continue
    combined = trimesh.util.concatenate(mesh_list)
    combined.visual.face_colors = rgba_color
    combined.visual.material = pbr_mat
    scene.add_geometry(combined, node_name=cat_name, geom_name=cat_name)
    total_faces += len(combined.faces)

# Export locally in model-creation/
scene.export(LOCAL_OUTPUT)
file_size = os.path.getsize(LOCAL_OUTPUT) / 1024
print(f"Generated local asset: {LOCAL_OUTPUT} ({file_size:.1f} KB)")

# Auto-sync directly to Next.js portfolio public/models/ directory
if os.path.isdir(PUBLIC_MODELS_DIR):
    shutil.copyfile(LOCAL_OUTPUT, PUBLIC_OUTPUT)
    print(f"Auto-synced to Portfolio: {PUBLIC_OUTPUT}")

print("=" * 50)
print("SUCCESS: AI Biomedical Innovation Core Model Ready!")
print(f"Total Triangles / Faces: {total_faces:,}")
print("=" * 50)
