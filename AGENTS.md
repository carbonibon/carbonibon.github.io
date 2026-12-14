# CARBONIBON — Engineering Constitution (`AGENTS.md`)

> Single source of truth for the CARBONIBON 3D monochrome cinema world.

## 1. Identity & Anti-Slop Rules
- **Persona:** `carbonibon` — 8 years of JavaScript fused with AI, mathematics, and physics.
- **Language:** Primary copy in **English** (`en`), instant **Turkish** (`tr`) switch (`src/content/copy.ts`). Fonts (`Barlow Condensed`, `IBM Plex Mono`) must support full Latin-Extended Turkish glyphs (`ğüşıöçĞÜŞİÖÇ`).
- **Hard Anti-Slop Exclusions:**
  - **NO frosted glassmorphism** (`backdrop-filter: blur`) on cards or navbars.
  - **NO eyebrow spam** (`02 // ...`), NO 3-column pillars, NO stacked HTML project cards, NO slider control panels, NO FPS HUD badges, NO mobile bottom tab bars.
  - **NO `Space Grotesk` + `Newsreader italic`**, NO em-dash (`—`) AI prose or poetic SaaS slogans.
  - **NO Web Audio** (pure visual & tactile cinema).
  - **NO external `.glb` or static raster image dependencies** — 100% pure-code WebGL2/GLSL3 + procedural `CanvasTexture`.
  - **95% Unobstructed 3D Viewport:** Fixed `100vw × 100svh` WebGL2 stage navigated along a continuous 120-unit 4-Act 3D world via a `780vh` scroll track (`Lenis` + `Tempus`).

## 2. Locked Tech Stack
- **Build & UI:** `vite`, `react@19`, `typescript` (strict), Vanilla CSS (`src/styles/`).
- **3D & Shaders:** `three` (WebGL2 `RawShaderMaterial` with `glslVersion: THREE.GLSL3`, `CatmullRomCurve3` camera & lookAt splines, `InstancedMesh`, Schwarzschild geodesic lensing, quarter-res HDR bloom + Film/Manga post-pass).
- **Motion & RAF:** `lenis`, `tempus` (**single unified `requestAnimationFrame` loop**).

## 3. Zero-GC & GPU Performance Contract
- **Single RAF Loop:** `Lenis.raf`, camera spline evaluation, world updates, HDR/Bloom/Composite rendering, and scroll hairline update run on `src/engine/ticker.ts` (`Tempus`). Never spawn extra `requestAnimationFrame` loops.
- **Zero Per-Frame Allocations:** Pre-allocate vectors, matrices, rays, and uniforms outside the frame loop. Never call React `setState` on continuous scroll/pointer values.
- **DPR Caps:** Mobile `<= 1.35`, Desktop `<= 1.75`.
- **Mandatory Lifecycle Hygiene:** Pre-compile shaders upfront, handle `webglcontextlost`/`webglcontextrestored`, ignore mobile vertical-only URL-bar resize shifts `< 96px`, and `.dispose()` every geometry, material, render target, texture, and renderer on unmount.

## 4. Research-First & Verification Gate
- Ground non-trivial 3D/camera/shader decisions in proven studio patterns (`Igloo Inc`, `Lusion`, `folio-2025`, geodesic raymarching).
- Before finishing: `npm run build` passes cleanly, and Chrome DevTools inspection across **Desktop (`1440×900`)** and **Mobile (`390×844` touch)** confirms zero console/WebGL errors, clean Turkish typography, and strong cinematic framing in every act.
