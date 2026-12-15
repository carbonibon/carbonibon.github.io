# CARBONIBON v6 — Architecture

## Core Thesis
**CARBONIBON v6** is a single-world, pure-procedural **WebGL2 / GLSL3 Studio Monograph** with **zero static raster PNG/WebP artwork** and **zero external `.glb`/`.hdr` files**. Every sculptural form, mirror reflection, kinetic monolith, and neural/optical artifact is synthesized live on the GPU and orchestrated on a single zero-GC `Tempus` frame loop synced with `Lenis` smooth scroll.

## Open-Source Studio Foundations (Raided & Fused)
1. **`edankwan/The-Spirit`** — Analytical 4D simplex-derivative curl noise (`spiritSim.glsl.ts`), ping-pong Float/HalfFloat GPGPU position simulation, and opaque self-shadowing alternating equilateral micro-triangles (`spiritRender.glsl.ts`, `SpiritSculpture.ts`).
2. **`dayinji/sen-3d-resume` + `pmndrs/drei-vanilla` + `Sujenphea/xylophone`** — Unified architectural obsidian stage grounded by a true planar wet-obsidian mirror floor (virtual reflected camera + Lengyel oblique near-clip projection + 3-pass Kawase blur in `ObsidianMirrorFloor.ts`), rotating procedural PMREM studio light strips (`StudioEnvironment.ts`), 64-blade single-draw `InstancedMesh` kinetic monolith colonnade (`KineticMonolithRing.ts`), and orbital-around-focus `paraQuat` camera parallax + symmetric `dwell(t)` scroll plateaus + `1.22×` portrait pullback (`StudioCameraRig.ts`).
3. **`basementstudio/website-2k25` + `bizarro/bruno-arizio` + `darkroomengineering/satus`** — Live 3D Split-Grid `ArtifactInspector` (`cols 1–8` live spring-draggable WebGL stage + `.with-dots` hairline, `cols 9–12` hairline spec ledger), diagonal-hatch project index strip (`.with-diagonal-lines`), overflow-masked `LineReveal`, scroll-scrubbed `ProgressText` with `.sr-only` fallback, interactive ARIA draggable Lenis scrollbar, spring contextual cursor, and muted-by-default procedural Web Audio synth (`sound.ts`).

## Runtime Frame Pipeline (`src/engine/ticker.ts`)
```text
ORDER.SCROLL (0)  -> Lenis smooth scroll, movement/artifact focus bands, shockwave decay
ORDER.CAMERA (1)  -> StudioCameraRig orbital-focus paraQuat + sub-stepped critically damped springs
ORDER.SIM    (2)  -> SpiritSculpture ping-pong Float FBO 4D curl-noise + 4-form morph step
ORDER.RENDER (3)  -> ObsidianMirrorFloor oblique reflection + 3-pass Kawase blur -> main scene -> 4-pass Kawase bloom & ACES filmic StudioPostPass
ORDER.UI     (4)  -> Imperative DOM writes (ARIA scrollbar thumb, ProgressText word illumination, ContextualCursor)
```

## Four Continuous Movements (`0.00 -> 1.00`)
| Movement | Scroll Range | Live 3D Composition | Interactive Verb |
| :--- | :--- | :--- | :--- |
| **I — Matter** | `0.00–0.24` | 36,864 (`192²`) / 16,384 (`128²`) self-shadowing micro-triangles forming a floating Möbius toroid reflected in the wet obsidian mirror + 64 monolith colonnade | Pointer 3D curl-noise sculpting; click/tap radial floor & monolith shockwave |
| **II — Architecture** | `0.24–0.48` | GPGPU morph into a brutalist hyperbolic ribbed vault as the 64 obsidian monoliths rise & ripple in a damped-pendulum wave | Hold pointer to condense particle field; scroll-scrubbed manifesto |
| **III — Artifacts** | `0.48–0.78` | Outer low perimeter mist frames 3 live procedural PBR 3D artifacts: `AXON-01` (bilateral gyri cortex + pulsing axons/nodes), `CARBON ENGINE` (counter-rotating titanium gimbals + smoked optical core), `AI × PHYSICS` (Flamm paraboloid + orbiting geodesics) | Click artifact or bottom diagonal-hatch ledger to enter Live 3D Split-Grid Inspector (`InspectableViewer`) and spring-drag orbit (`k=64, c=16`) |
| **IV — Horizon & Eclipse** | `0.78–1.00` | Interstellar-style tilted relativistic accretion disk + Einstein lensing halo circling a pitch-black Event Horizon & Fresnel photon ring reflected in the mirror floor | Hold to amplify gravitational spin; toggle `STUDIO / NOIR / WIRE`, Web Audio, `EN ↔ TR` |

## GPU & Reliability Guardrails
- **WebGL2 GLSL3 Strictness:** `glslVersion: THREE.GLSL3` on every `RawShaderMaterial` (no manual `#version 300 es`), non-premultiplied alpha, single 3-vertex fullscreen triangles.
- **Float FBO Probing:** `EXT_color_buffer_float` `FloatType` -> `HalfFloatType` completeness probe with safe CPU fallback for GPGPU and `UnsignedByteType` fallback for mirror/post targets.
- **Clamped AdaptiveDpr & Forced Resize:** `resize(true)` in constructor + `webglcontextrestored`; DPR capped at `<= 1.75` desktop (`<= 1.0` above `2048px`) and `<= 1.35` mobile/touch.
- **`1×1` Scratch PSO Pre-Warming:** Compiles & warms GPGPU, mirror, PBR world, and Kawase post passes before dismissing `Preloader`.
- **Clean Disposal:** Every geometry, material, FBO, PMREM target, audio context, and event listener is torn down in `CarbonStudioEngine.dispose()`.
