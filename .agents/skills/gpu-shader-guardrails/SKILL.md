---
name: gpu-shader-guardrails
description: Enforces WebGL2, Three.js GLSL3, FBO, PSO pre-warming, zero-GC render loops, and GPU resource disposal guardrails whenever creating or editing shaders, scene engines, cameras, or post-processing passes.
---

# GPU & Shader Guardrails

Apply these mandatory rules whenever authoring or modifying files under `src/scene/**` or shader modules:

1. **GLSL3 Header Integrity:** Use `glslVersion: THREE.GLSL3` on custom shader materials and never manually prepend `#version 300 es` inside shader source strings.
2. **Non-Premultiplied Alpha Output:** Unless the WebGLRenderer explicitly configures `premultipliedAlpha: true`, output non-premultiplied color (`vec4(color, alpha)`) — never multiply RGB by `alpha` (`vec3 * alpha`) inside `manga`/`world` panel shaders (prevents dark fringes).
3. **Forced Resize & Clamped DPR:** Invoke `resize(true)` both at the end of the WebGL engine constructor and inside `webglcontextrestored` handlers so the canvas never initializes at `300x150`. Clamp `devicePixelRatio` to `<= 1.35` on touch/mobile viewports and `<= 1.75` on desktop.
4. **FBO Float Capability Probe:** Before allocating `HalfFloatType` simulation/post targets, probe framebuffer completeness (`gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE`) and fall back gracefully to `UnsignedByteType` when unsupported.
5. **1x1 Scratch FBO PSO Pre-Warming:** Compile and warm every shader program against a `1x1` offscreen scratch FBO before dismissing the `Preloader`, avoiding first-scroll frame stalls.
6. **Scroll-Keyframed Camera Splines:** Drive `CatmullRomCurve3` camera rigs via explicit scroll-keyframed interpolation rather than arc-length `getPointAt(t)` lookups so velocity and focal alignment remain deterministic.
7. **Fractured Mesh Offset & Seam-Free Flow:** Preserve per-shard local centroid offsets in fractured buffer geometry, and use Cartesian `rot2` rotation matrices for dual-phase flow distortion instead of `atan(y, x)` (avoids polar seam artifacts).
8. **Zero-GC Frame Loop & Post-Pass:**
   - Use a single fullscreen triangle (`3` vertices) for custom post-processing passes instead of a 2-triangle quad.
   - Clamp frame `dt` (e.g. `Math.min(dt, 0.05)`) inside the `Tempus` loop.
   - Pre-allocate fixed-capacity ring buffers and scratch `Vector3`/`Matrix4` instances — never instantiate `new THREE.Vector3()` inside frame updates or pointer/tap handlers.
   - Update or remove every declared uniform (never leave dead uniforms like unused slash origins).
   - Dispose all geometries, materials, textures, render targets, and DOM/window listeners inside engine `.dispose()`.
