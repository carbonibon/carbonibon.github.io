# CARBONIBON // ISSUE 06 — Engineering Constitution (`AGENTS.md`)

> Single source of truth for the CARBONIBON interactive dark-edit seinen manga & WebGL2 experience.

## 1. Identity & Anti-Slop Rules
- **Persona:** `carbonibon` — 8 years of JavaScript fused with AI, mathematics, and physics.
- **Language:** Primary copy in **English** (`en`), instant **Turkish** (`tr`) switch (`src/content/copy.ts`). Fonts (`Barlow Condensed`, `IBM Plex Mono`) must support full Latin-Extended Turkish glyphs (`ğüşıöçĞÜŞİÖÇ`).
- **Hard Anti-Slop Exclusions:**
  - **NO frosted glassmorphism** (`backdrop-filter: blur`) on cards, navbars, or drawers.
  - **NO eyebrow spam**, NO 3-column pillars, NO stacked SaaS template cards, NO slider HUDs, NO FPS badges, NO Web Audio.
  - **Custom Artwork + Real-Time WebGL2 Physics:** Combines 6 optimized monochrome seinen `.webp` plates (`public/manga/*.webp`, `~1.3 MB` total) with single-draw-call triangulated fracture meshes (`36` / `48` shards), diagonal katana UV cut shearing, and Schwarzschild raymarched gravity slingshot physics.
  - **Unobstructed Viewport:** Fixed `100vw × 100svh` WebGL2 stage navigated across 5 interactive chapters via a `760vh` scroll track (`Lenis` + `Tempus`).

## 2. Locked Tech Stack
- **Build & UI:** `vite`, `react@19`, `typescript` (strict), Vanilla CSS (`src/styles/`).
- **3D & Shaders:** `three` (WebGL2 `RawShaderMaterial` with `glslVersion: THREE.GLSL3`, keyframed Catmull-Rom camera choreography, single-draw-call triangulated fracture meshes, Schwarzschild geodesic lensing + orbital matter particle pool, quarter-res HDR bloom + `INK`/`MANGA`/`DARK` post-pass with radial speedlines & invert flashes).
- **Motion & RAF:** `lenis`, `tempus` (**single unified `requestAnimationFrame` loop**).

## 3. Zero-GC & GPU Performance Contract
- **Single RAF Loop:** `Lenis.raf`, camera keyframe evaluation, fracture/particle updates, HDR/Bloom/Composite rendering, and scroll hairline update run on `src/engine/ticker.ts` (`Tempus`). Never spawn extra `requestAnimationFrame` loops.
- **Zero Per-Frame Allocations:** Pre-allocate vectors, typed particle buffers (`MAX_PARTICLES = 640`), rays, and uniforms outside the frame loop. Never call React `setState` on continuous scroll/pointer values.
- **DPR Caps:** Mobile `<= 1.35`, Desktop `<= 1.75`.
- **Mandatory Lifecycle Hygiene:** Disable browser `history.scrollRestoration` cleanly, pre-compile shaders upfront, handle `webglcontextlost`/`webglcontextrestored`, ignore mobile vertical-only URL-bar resize shifts `< 96px`, and `.dispose()` every geometry, material, render target, texture, and renderer on unmount.

## 4. Verification Gate
- Before shipping: `npm run build` passes cleanly, Chrome DevTools performance trace confirms healthy LCP/CLS, and visual QA across **Desktop (`1440×900`)** and **Mobile (`390×844` touch)** verifies zero console/WebGL errors, clean Turkish diacritics, and crisp framing in every chapter.
