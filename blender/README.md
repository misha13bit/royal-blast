# Blender asset pipeline

Install Blender 3.6+ (Blender 4.x recommended), then run from the repository root:

```bash
blender -b --python blender/generate_assets.py
```

The script creates editable `assets/models/royal-blast-assets.blend` and runtime `assets/models/royal-blast-assets.glb`. It builds six original faceted jewel meshes, a gold crown and a treasure plinth with named materials. The generated files are build outputs and are not committed automatically; the GitHub Actions workflow uploads them as a downloadable artifact.

The live game keeps its lightweight SVG gem fallback so gameplay remains available offline and on devices without WebGL. The GLB is an original source asset for subsequent runtime integration; it is not yet used to render every board tile.
