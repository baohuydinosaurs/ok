# Saltmere GLB specimen set

Eight independent GLB 2.0 models power the Saltmere specimen gallery:

| GLB | Specimen |
|---|---|
| tideglass-shell.glb | Ribbed tidal shell |
| pelagic-abyssal-orb.glb | Abyssal orb with inner core and orbital bands |
| lithic-sediment-stack.glb | Layered sediment stack |
| aster-radial-bloom.glb | Radial petal bloom |
| nacre-pearl-fan.glb | Layered nacre fan |
| cairn-mineral-stack.glb | Irregular mineral cairn |
| drift-seed-pod.glb | Seed pod and wing forms |
| coral-branching-specimen.glb | Branching coral |

## Runtime material pipeline

The gallery loads each GLB independently, then builds three project-authored PBR maps on-device: albedo, tangent-space normal, and roughness. They are packed into shared atlases so eight materials can share GPU textures. Quality levels choose per-specimen atlas tile resolution:

- LIGHT: 128 px
- MEDIUM: 256 px
- STRONG: 384 px
- ULTRA: 768 px
- SUPER ULTRA: 1024 px

Mobile devices cap texture tiles at 512 px and cap pixel ratio. STRONG and above subdivide and subtly displace mesh geometry within a triangle budget. Models load lazily with at most two concurrent requests; one WebGL renderer serves all card viewports. The download action exports the currently textured and refined specimen as a standalone GLB.

The sculpt and material detail are procedural, not photogrammetry or a physically scanned asset. This delivers textured, art-directed 3D forms without claiming scanned photorealism.
