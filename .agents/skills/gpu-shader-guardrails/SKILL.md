---
name: gpu-shader-guardrails
description: Use when writing or modifying GLSL shaders, GPGPU FBO ping-pong passes, SDF raymarchers, or Three.js render loops in the CARBONIBON site to prevent WebGL2 mobile failures, GC pauses, and draw-call bloat.
---

# GPU & Shader Guardrails

1. **Mobile HalfFloat Compatibility:** Check `renderer.capabilities.isWebGL2` and `EXT_color_buffer_half_float` / `EXT_color_buffer_float` before creating `HalfFloatType` ping-pong FBOs. Always provide an automatic pure-vertex analytical fallback if float FBO writes are unsupported (e.g., headless software WebGL or older mobile GPUs).
2. **Zero-GC Frame Loop:** Never allocate `new THREE.Vector3()`, `new Float32Array()`, or objects inside `update()`. Reuse module-scoped scratch vectors.
3. **Single-Triangle Fullscreen Passes:** Use a 3-vertex oversized clip-space triangle (`(-1,-1), (3,-1), (-1,3)`) instead of a 2-triangle quad for GPGPU and post-processing passes.
4. **Precision & NaN Safety:** Guard `normalize()` with `max(length(v), 1e-5)` and clamp ODE step `dt <= 0.033` so strange attractors never explode to `NaN` on tab switches.
5. **Cleanup:** Every `WebGLRenderTarget`, `BufferGeometry`, `Material`, and `ShaderMaterial` must be explicitly disposed in `CarbonEngine.dispose()`.
