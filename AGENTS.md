# CARBONIBON — Engineering Constitution (`AGENTS.md`)

> Single source of truth for every conversation and contributor working on the CARBONIBON 3D monograph.

## 1. Identity & Editorial Scope
- **Persona:** `carbonibon` — 8 years of JavaScript mastery fused with AI, Mathematics, and Physics.
- **Language:** Primary copy in **English** (`en`), with instant zero-reload **Turkish** (`tr`) switching (`src/content/copy.ts`). Every font must support full Latin-Extended Turkish glyphs (`ğüşıöçĞÜŞİÖÇ`).
- **Visual Direction:** Stark monochrome obsidian (`#050506`) and manga paper (`#F4F4F0`), dark anime-edit pacing (crisp `expo.out` cuts, brief scroll-velocity impact frames), ordered dithering & ink halftone shading.
- **Hard Exclusions:**
  - **No Web Audio / synthetic sound effects** (pure visual & tactile silence).
  - **No purple/neon gradients**, no glowing colored borders, no biscuit-pill badges with pulsing dots, no icon-stuffed bento grids, no CSS `scroll-behavior: smooth`.
  - **No external `.glb` or static raster image dependencies** — 100% pure-code procedural WebGL/GLSL + vector typography.

## 2. Locked Tech Stack
- **Build & UI:** `vite`, `react@19`, `typescript` (strict), Vanilla CSS design tokens (`src/styles/`).
- **3D & Shaders:** `three` (WebGL2 custom GLSL shaders, GPGPU FBO ping-pong, SDF Raymarching, `InstancedBufferGeometry`).
- **Motion & RAF:** `gsap` (+ `ScrollTrigger`), `lenis`, `tempus` (**single unified `requestAnimationFrame` loop**).

## 3. Zero-GC & GPU Performance Contract
- **Single RAF Loop:** All Lenis scroll updates, GSAP ticks, GPGPU passes, SDF rendering, and DOM telemetry updates run through `src/engine/ticker.ts` (`Tempus`). Never spawn independent `requestAnimationFrame` loops.
- **Zero Per-Frame Allocations:** Pre-allocate `THREE.Vector2/3`, `Matrix4`, uniforms, and typed arrays outside `update(time, dt)`. Never call React `setState` inside the frame loop; drive DOM motion exclusively via CSS custom properties (`--scroll`, `--vel`, `--impact`, `--mx`, `--my`) or direct `textContent` refs.
- **DPR Caps:** Mobile `<= 1.35`, Desktop `<= 1.75`.
- **Draw-Call Budget:** `<= 25` active draw calls per frame (target `< 12`).
- **Mobile GPU Safety:**
  - Use `THREE.HalfFloatType` (with automatic capability check and analytical fallback) for GPGPU FBOs so iOS Safari and mobile Android GPUs never render black.
  - Scale GPGPU simulation grid dynamically: Desktop `192x192` (`36,864` instanced shards), Mobile `96x96` (`9,216` instanced shards).
- **Mandatory Lifecycle Hygiene:**
  - Pre-compile shaders cleanly before reveal (`renderer.compile` / `compileAsync`).
  - Handle `webglcontextlost` and `webglcontextrestored`.
  - Dispose every `BufferGeometry`, `Material`, `WebGLRenderTarget`, `Texture`, and `WebGLRenderer` on unmount.

## 4. Research-First Engineering Protocol
- Before choosing a non-trivial technical or visual approach (shaders, scroll transitions, mobile touch ergonomics, typography choreography, deployment), inspect real production award-winning repositories and references first (e.g., `brunosimon/folio-2025`, `darkroomengineering/satus`, `DDW-X/lusion.co`, `craftzdog/craftzdog-homepage`) so decisions are grounded in proven visual & GPU craft rather than guesswork.

## 5. Verification Gate Before Marking Any Milestone Done
1. `npm run build` (`tsc -b && vite build`) passes with zero TypeScript or bundler errors.
2. Chrome DevTools visual audit on both **Desktop (`1440x900`)** and **Mobile (`390x844`)** confirms:
   - Zero console errors and zero WebGL shader warnings.
   - Smooth typography legibility, no overflow, crisp EN/TR switching, interactive Physics Lab works on touch and pointer.
