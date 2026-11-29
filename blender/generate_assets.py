"""Generate editable Royal Blast jewel assets and a GLB export.

Run with:
  blender -b --python blender/generate_assets.py
Outputs:
  assets/models/royal-blast-assets.blend
  assets/models/royal-blast-assets.glb
"""
import bpy
import math
import os
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "assets", "models")
os.makedirs(OUT, exist_ok=True)

# Reset scene.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for material in list(bpy.data.materials):
    bpy.data.materials.remove(material)

def jewel_material(name, color, metallic=0.28, roughness=0.19):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1.0)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Coat Weight"].default_value = 0.38
    bsdf.inputs["Coat Roughness"].default_value = 0.12
    return mat

palette = [
    ("Ruby", (0.82, 0.035, 0.16)),
    ("Sapphire", (0.025, 0.36, 0.86)),
    ("Emerald", (0.08, 0.62, 0.19)),
    ("Topaz", (1.0, 0.57, 0.055)),
    ("Amethyst", (0.43, 0.16, 0.78)),
    ("Pink_Diamond", (0.9, 0.12, 0.53)),
]
for index, (name, color) in enumerate(palette):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.82, location=((index % 3) * 2.0 - 2.0, (index // 3) * 2.0, 0.0))
    obj = bpy.context.object
    obj.name = "Gem_" + name
    obj.scale = (0.82, 0.95, 0.48)
    obj.rotation_euler[2] = math.radians(15)
    obj.data.materials.append(jewel_material("MAT_" + name, color))
    bevel = obj.modifiers.new("Facet_Soften", "BEVEL")
    bevel.width = 0.025
    bevel.segments = 2
    obj.modifiers.new("Weighted_Normals", "WEIGHTED_NORMAL")

gold = jewel_material("MAT_Royal_Gold", (0.95, 0.58, 0.12), 0.82, 0.22)
# Small crown prop, composed of a gold band and three raised points.
bpy.ops.mesh.primitive_torus_add(major_radius=0.52, minor_radius=0.11, major_segments=48, minor_segments=12, location=(0, 0, 1.05))
band = bpy.context.object
band.name = "Royal_Crown_Band"
band.data.materials.append(gold)
for i, x in enumerate((-0.42, 0.0, 0.42)):
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.14, radius2=0.015, depth=0.65, location=(x, 0, 1.42 + (0.14 if i == 1 else 0)))
    point = bpy.context.object
    point.name = "Royal_Crown_Point_" + str(i + 1)
    point.data.materials.append(gold)

# A compact treasure plinth for presentation / future reward screen.
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -1.25))
plinth = bpy.context.object
plinth.name = "Treasure_Plinth"
plinth.scale = (1.45, 1.05, 0.22)
plinth.data.materials.append(gold)
bevel = plinth.modifiers.new("Rounded_Edges", "BEVEL")
bevel.width = 0.12
bevel.segments = 4
plinth.modifiers.new("Weighted_Normals", "WEIGHTED_NORMAL")

# Set a useful camera and lighting in the editable .blend.
bpy.ops.object.light_add(type="AREA", location=(1.5, -3.5, 5.5))
key = bpy.context.object
key.name = "Studio_Key_Light"
key.data.energy = 520
key.data.shape = "DISK"
key.data.size = 4
bpy.ops.object.camera_add(location=(5.5, -8.5, 5.8))
camera = bpy.context.object
camera.name = "Royal_Blast_Camera"
direction = Vector((0, 0, 0)) - camera.location
camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
camera.data.lens = 52
scene = bpy.context.scene
scene.camera = camera
scene.render.engine = "BLENDER_EEVEE_NEXT" if hasattr(bpy.types, "SceneEEVEE") else "BLENDER_EEVEE"
scene.render.resolution_x = 1200
scene.render.resolution_y = 900
scene.render.resolution_percentage = 100
scene.world.color = (0.025, 0.04, 0.09)

# Save editable project, then export only jewel/crown/plinth meshes.
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "royal-blast-assets.blend"))
bpy.ops.object.select_all(action="DESELECT")
for obj in scene.objects:
    if obj.type == "MESH":
        obj.select_set(True)
bpy.context.view_layer.objects.active = next(obj for obj in scene.objects if obj.type == "MESH")
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, "royal-blast-assets.glb"), export_format="GLB", use_selection=True, export_apply=True)
print("Exported Royal Blast Blender and GLB assets to", OUT)
