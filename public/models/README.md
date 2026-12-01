# Saltmere GLB specimen set

Eight independent binary glTF 2.0 assets generated for the NEON TRINER Saltmere observatory gallery.

| File | Specimen | Model form |
|---|---|---|
| `tideglass-shell.glb` | Tideglass | Ribbed tidal shell |
| `pelagic-abyssal-orb.glb` | Pelagic | Abyssal orb with inner core and orbital bands |
| `lithic-sediment-stack.glb` | Lithic | Layered sediment stack |
| `aster-radial-bloom.glb` | Aster | Eight-petal radial bloom |
| `nacre-pearl-fan.glb` | Nacre | Layered pearl fan |
| `cairn-mineral-stack.glb` | Cairn | Balanced mineral cairn |
| `drift-seed-pod.glb` | Drift | Seed pod with paired wing forms |
| `coral-branching-specimen.glb` | Coral | Branching coral specimen |

- Format: GLB / glTF 2.0, one named mesh per file.
- Each file contains vertex positions, normals, triangle indices, and a PBR metallic-roughness material.
- The models are original low-poly procedural meshes authored for this project, not downloaded ThreeUI source assets.
- The gallery uses one shared WebGL renderer with scissored card viewports to avoid creating eight WebGL contexts.
