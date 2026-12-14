# CARBONIBON — Technical Architecture (`ARCHITECTURE.md`)

## 1. Frame Execution Pipeline (`src/engine/ticker.ts`)
Single `requestAnimationFrame` managed by `Tempus` in deterministic priority order:
1. `ORDER.SCROLL (0)` — `Lenis.raf(time)` updates smooth scroll position & normalized velocity.
2. `ORDER.TIMELINE (1)` — `GSAP.updateRoot(time / 1000)` + `ScrollTrigger.update()`.
3. `ORDER.SIM (2)` — GPGPU Ping-Pong FBO pass (`Velocity` + `Position` integration with Curl Noise + Strange Attractor ODE + pointer gravitational impulse).
4. `ORDER.RENDER (3)` — Main scene render to offscreen `WebGLRenderTarget` (SDF Raymarched Obsidian Core + VTF Hardware-Instanced Carbon Shards) → Single-Pass Monochrome Dark-Edit Post Shader (Bayer 4×4 Dither + Edge Halftone + Velocity Chromatic Split + Subtle Vignette/Grain).
5. `ORDER.HUD (4)` — Throttled (every ~120ms) telemetry DOM text updates (FPS, draw calls, active attractor equation, scroll coordinates) + per-frame CSS custom property writes (`--scroll`, `--vel`) with zero React re-renders.

## 2. Core WebGL Modules (`src/scene/`)
- `CarbonEngine.ts`: Lifecycle orchestrator (`WebGLRenderer`, DPR cap, resize, `webglcontextlost`, `compile`, full `.dispose()`, GPU tier detection).
- `GpgpuField.ts`: Offscreen ping-pong `WebGLRenderTarget` (`HalfFloatType` with automatic float-render-target capability check + procedural shader fallback if device lacks float FBO write) simulating 36,864 (desktop) or 9,216 (mobile) oriented 3D carbon shards (`InstancedBufferGeometry` + Vertex Texture Fetch).
- `ObsidianCore.ts`: 1-draw-call analytical **SDF Raymarching** centerpiece morphing seamlessly across scroll acts (Smooth-min Obsidian Sphere → Gyroid Minimal Surface → Folded Schwarz-like Math Monolith → Event Horizon Ring) with analytical normals, crisp Fresnel silver rim, and Sobel/fwidth ink silhouette accents.
- `MonochromePostPass.ts`: Fullscreen single-triangle post-processing pass applying Bayer 4×4 ordered dithering, halftone shadow quantization, scroll-velocity RGB micro-split, impact-frame contrast pulse, and subtle film grain.

## 3. State & i18n (`src/engine/store.ts`, `src/content/copy.ts`)
- **Transient Mutable Store (`engineState`)**: Plain typed object mutated in-place by scroll/pointer/lab controls and read directly inside shaders — zero garbage collection.
- **React UI State**: Only coarse discrete toggles (`lang: 'en' | 'tr'`, `attractor: 'lorenz' | 'thomas' | 'aizawa' | 'gravity'`, `inkMode: 'cinema' | 'manga' | 'wire'`, `copied`).
