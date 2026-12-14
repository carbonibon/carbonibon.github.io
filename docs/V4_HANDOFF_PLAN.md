# CARBONIBON v4 Handoff Plan — Dual-Reality Obsidian Chamber

> **Fresh-Session Bootstrap:** Start by reading [AGENTS.md](../AGENTS.md) and loading all 3 skills under `.agents/skills/`:
> - `.agents/skills/creative-webgl-direction/SKILL.md`
> - `.agents/skills/gpu-shader-guardrails/SKILL.md`
> - `.agents/skills/visual-qa-audit/SKILL.md`
>
> **Check Newly Mounted Plugins First:** At session start, inspect which Marketplace plugins/MCP servers are active in this conversation (e.g., Context7 for current Three.js/GSAP docs, Firecrawl for clean Markdown benchmark scraping, Vercel for preview builds, Chrome DevTools, GitHub CLI) and leverage them cleanly where helpful before implementing v4.

---

## 1. Context & Why v1–v3 Failed

User direction (`carbonibon` — 8 years JS fused with AI, mathematics, and physics; dark/noir monochrome anime/seinen edit aesthetic; mobile + desktop first; `EN` default with full `EN <-> TR` live switching) rejected v1–v3 for concrete craft reasons:

- **v1 Failure:** Generic SaaS frosted-glass cards (`backdrop-filter: blur`) and disconnected attractor demos.
- **v2 Failure:** Passive camera corridor surrounded by untextured grey-box primitives.
- **v3 Failure (`CARBONIBON // ISSUE 06`, current `main`):** **7 forensic architectural failures**:
  1. Flat 2D posters suspended in an empty `#040405` vacuum across `z = +44..-84`; `CoverPanel` (`src/scene/world/CoverPanel.ts`) uses `createSlicedHalfGeometry` with only 4 triangles, so vertex wave deformation cannot bend interior vertices.
  2. Abrupt `uOpacity` fades across 26–28 unit empty Z-gaps; DOM overlays snap at hard thresholds; `.ch3__caption` traps text inside a boxed rectangle.
  3. Dead uniform `uSlashOrigin` declared in `src/scene/shaders/mangaPanel.glsl.ts:94` (never updated inside `update()`); per-tap `new THREE.Vector3()` heap allocation in `src/scene/world/DomainExpansion.ts:130`.
  4. Premultiplied alpha bug in `src/scene/shaders/mangaPanel.glsl.ts:156` (`vec4(vec3(lum)*alpha, alpha)` with `premultipliedAlpha: false`) causing dark outline fringes.
  5. Blocking `Preloader` waits on all 6 `.webp` textures (`~1.3 MB`) and omits `1x1` scratch FBO shader (PSO) pre-warming.
  6. Unused `gsap@3.12.7` in `package.json`; stale `docs/ARCHITECTURE.md` and `docs/DESIGN_SYSTEM.md`.
  7. Passive `-Z` camera rail lacking reciprocal physical/tactile interaction.

---

## 2. Awwwards / FWA / Codrops Research Foundation

Distilled concrete techniques from 2024–2026 production references (avoid copying surface layouts; adapt mechanics cleanly):

- `brunosimon/folio-2025` — Continuous single physical world and tactile object response.
- `DDW-X/lusion.co` — Shared fluid velocity field unifying transitions and surface materials.
- `DDW-X/activetheory.net` — Single unified scene engine, lightweight post-pass, zero-GC frame pacing.
- `codrops/SeamTransitions` & `codrops/interlude` — Physical fracture, fluid reveal seams, and geometry morphs replacing opacity cuts.
- `codrops/TextCharacterAnimations` — Dynamic `CanvasTexture` typographic distortion and caustic print treatments.
- `PavelDoGreat/WebGL-Fluid-Simulation` — Eulerian Navier-Stokes GPU ping-pong solver (velocity, divergence, curl/vorticity, Jacobi pressure, advection).
- `oframe/ogl` & Maxime Heckel — Lightweight WebGL2 primitives, Snell refraction, Beer-Lambert absorption, NPR/glass rim contrast without heavy dependencies.
- Igloo Inc, Unseen Studio (*Symphony of Vines*), Patrick Heng (*Ponpon Mania*), *Skeleton Fluid Reveal* — Live dual-reality contrast peeling surface rendering into underlying mathematical/physical skeletons.

---

## 3. Core Architecture: `CARBONIBON // DUAL-REALITY OBSIDIAN CHAMBER`

- **Budget & Stack Discipline:** `<= 16` active scene draw calls total; **0** new heavy npm packages added to `package.json`.
- **Shared Navier-Stokes Fluid Engine (`src/scene/InkFluidSim.ts` + `src/scene/shaders/fluidSim.glsl.ts`):**
  - `128x128` WebGL2 Eulerian Navier-Stokes velocity/pressure/curl/divergence FBO (`6` Jacobi iterations mobile / `10` desktop) + `256^2` mobile / `384^2` desktop dye FBO.
  - Probe `HalfFloatType` completeness via `checkFramebufferStatus(...) === FRAMEBUFFER_COMPLETE` with automatic `UnsignedByteType` fallback.
  - Fixed-capacity zero-GC splat ring buffer (`maxSplats = 16`); zero per-frame or per-tap allocations.
  - Computes 3D wet-ink normals from dye density gradients and serves as the world-bound **Dual-Reality X-Ray mask** peeling **Surface Ink Reality** into **Math/Physics Skeleton Reality** inline inside world shaders.
- **Shared Atmosphere (`src/scene/shaders/worldCommon.glsl.ts`) & Post-Pass (`src/scene/ObsidianPostPass.ts` + `src/scene/shaders/obsidianPost.glsl.ts`):**
  - `worldCommon.glsl.ts`: Radial `#16171d -> #050507` horizon mist, distance fog, analytical ground-bounce radiance, `rot2` Cartesian rotation helpers, and non-premultiplied `vec4(color, alpha)` output.
  - `ObsidianPostPass`: Single fullscreen triangle (`3` vertices), fluid velocity refraction, wet-ink rim highlight, velocity-coupled ink-bleed / multi-scale `4x4` Bayer dither seam transitions, and `INK` / `MANGA` / `DARK` visual modes.
- **Priority Boot & PSO Pre-Warm:**
  - Add `<link rel="preload" as="image" href="/manga/cover_architect.webp">` in `index.html`.
  - Dismiss `src/components/Preloader.tsx` as soon as `cover_architect.webp` loads and every shader program is warmed on a `1x1` offscreen scratch FBO; stream the remaining 5 `.webp` assets asynchronously.
- **Scroll, Camera & Bilingual Editorial DOM (`820vh` track):**
  - Scroll-keyframed Catmull-Rom spline in `src/scene/WorldCameraRig.ts` (never arc-length `getPointAt(t)`).
  - Enforce `history.scrollRestoration = 'manual'` and `window.scrollTo(0, 0)` on boot; lock Lenis temporarily only while aiming inside Act IV's central black-hole reticle (`r < 0.38`) and release cleanly on pointer up.
  - Wire `.GLA11y` accessible DOM mirror, `gsap` clip-path reveal choreography, solid `#070709` frameless `ArchiveDossier.tsx` (zero boxed `.ch3__caption`), and full `EN` (default) ↔ `TR` live switching (`ğüşıöçĞÜŞİÖÇ`).

---

## 4. Pre-Code Gate Table (5 Continuous Acts — `820vh`)

| Act & Scroll Range | Core Geometry & Shader | Tactile Pointer / Touch Verb | Seamless Transition & Draw Budget |
|---|---|---|---|
| **Act I: The Inkwell** (`0.00–0.22`) | Morphing liquid obsidian mirror floor (`CarbonHorizon`) + distant horizon monoliths + `56x72` GPU-displaced `cover_architect.webp` obsidian relief monolith (`InkReliefMonolith`) + 3 physical 3D gyro-rings | Drag peels surface ink into glowing elevation isolines (Dual-Reality X-Ray); fast swipe triggers diagonal **Katana Vorticity Cleave** | Diagonal cleave physically splits the monolith into exploding shards leading straight into Act II (`3` draws: horizon, monolith, instanced gyro-rings) |
| **Act II: Fracture Engine** (`0.22–0.44`) | Floor morphs into a 3D Spacetime Metric Wave Grid (`fwidth()` isolines) + `88` (mobile) / `120` (desktop) instanced 3D chamfered obsidian shards (`ShardSwarm`, `dFdx/dFdy` specular facets) + fluid-refracted `spread_shatter.webp` core + `1024x256` `Barlow Condensed` offscreen `CanvasTexture` (`KineticTypography`: Xerox toner-generation & analytical Jacobian caustics) | Swipe blasts shards outward; pointer/touch hold forms a 3D Gravity Well denting the metric floor | Shards magnetically coalesce into Act III's prism crowns (`3` draws: `ShardSwarm`, shatter core, `KineticTypography`) |
| **Act III: Obelisk Archive** (`0.44–0.74`) | 3 thick beveled Snell-refractive Beer-Lambert obsidian prisms (`ArtifactPrisms`) arranged on an S-curve (`z = -18 / -30 / -42`), housing recessed `panel_*.webp` 3D relief cores and Schlick-Fresnel rims | Horizontal drag spins the active prism turntable with `exp(-lambda*dt)` inertia; tap zooms camera + opens solid `#070709` frameless `ArchiveDossier` | Floor deepens and curves continuously into Act IV's 3D Flamm's Paraboloid gravity funnel (`<= 4` draws across prism bodies & cores) |
| **Act IV: Domain Expansion & Slingshot** (`0.74–0.92`) | 3D Flamm's Paraboloid gravity funnel (`y = -2.4 - 9.5/(r+1.4)`) feeding Schwarzschild Raymarched Black Hole (`z = -84`, `52` mobile / `84` desktop steps, live `uFluidDye` lensing); trembling `domain_hand.webp` 3D membrane (`DomainPortal`) shatters 48 thick shards into orbit; fluid switches to Radial Gravity Sink + Frame-Drag Vortex | Tap launches Keplerian ink-comet (`SlingshotComets`, `MAX_COMETS = 420`, zero-GC RK2 + velocity-stretched streaks); central drag (`r < 0.38`) locks Lenis temporarily to aim a live 3D dashed RK2 trajectory arc | Funnel levels into a calm panoramic horizon while live orbital streaks persist into Act V (`3` draws: `DomainPortal`, `BlackHoleSingularity`, `SlingshotComets`) |
| **Act V: Eclipse Monolith** (`0.92–1.00`) | Panoramic horizon equilibrium over orbital streaks + frameless `CARBONIBON` wordmark (`GITHUB ->`, `COPY HANDLE`, `REPLAY`) | Persistent comet slinging and fluid stirring remain active | `REPLAY` glides smoothly back to Act I (`0` extra world draws; shared horizon/hole/comets) |

---

## 5. Exact Verified File Manifest

### `[DELETE]` Legacy v3 Files to Remove
- `src/scene/MangaEngine.ts`
- `src/scene/MangaCameraRig.ts`
- `src/scene/MangaPostPass.ts`
- `src/scene/shaders/mangaPanel.glsl.ts`
- `src/scene/shaders/mangaPost.glsl.ts`
- `src/scene/world/CoverPanel.ts`
- `src/scene/world/ShatteredSpread.ts`
- `src/scene/world/ArchiveGallery.ts`
- `src/scene/world/DomainExpansion.ts`
- `src/scene/world/InkAtmosphere.ts`
- `src/components/MangaStage.tsx`
- `src/components/MangaChrome.tsx`

### `[NEW]` v4 Scene, Shader & Component Files
- `src/scene/CarbonWorldEngine.ts` — WebGL2 engine, `1x1` scratch FBO PSO pre-warm, `Tempus` zero-GC loop, forced constructor/restore `resize(true)`, full `.dispose()`.
- `src/scene/WorldCameraRig.ts` — Scroll-keyframed Catmull-Rom rig and aim-lock transition handling.
- `src/scene/InkFluidSim.ts` — `128x128` Navier-Stokes solver, `HalfFloatType` `FRAMEBUFFER_COMPLETE` probe + `UnsignedByteType` fallback, `maxSplats = 16` ring buffer.
- `src/scene/shaders/fluidSim.glsl.ts` — Splat, curl, vorticity, divergence, Jacobi pressure, gradient subtract, advection GLSL3 shaders.
- `src/scene/ObsidianPostPass.ts` — Single-triangle (`3`-vertex) fullscreen post-processing pass.
- `src/scene/shaders/obsidianPost.glsl.ts` — Velocity refraction, wet-ink rim, ink-bleed, `4x4` Bayer dither seams, `INK` / `MANGA` / `DARK` modes.
- `src/scene/shaders/worldCommon.glsl.ts` — Shared `#16171d -> #050507` radial mist, fog, ground-bounce radiance, Cartesian `rot2`, non-premultiplied `vec4(color, alpha)`.
- `src/scene/world/CarbonHorizon.ts` & `src/scene/shaders/horizon.glsl.ts` — Morphing Obsidian Mirror -> `fwidth()` Metric Wave Grid -> Flamm's Paraboloid (`y = -2.4 - 9.5/(r+1.4)`) + horizon monoliths.
- `src/scene/world/InkReliefMonolith.ts` & `src/scene/shaders/reliefMonolith.glsl.ts` — `56x72` GPU-displaced `cover_architect.webp` relief + 3 gyro-rings + Katana Cleave split response.
- `src/scene/world/ShardSwarm.ts` & `src/scene/shaders/obsidianShard.glsl.ts` — `88` (mobile) / `120` (desktop) instanced 3D chamfered obsidian shards (`dFdx/dFdy` specular facets) + Gravity Well & Act III magnetic crown coalescence.
- `src/scene/world/ArtifactPrisms.ts` & `src/scene/shaders/obsidianPrism.glsl.ts` — 3 beveled Snell-refractive Beer-Lambert obsidian prisms on S-curve + recessed `panel_*.webp` relief cores + `exp(-lambda*dt)` turntable inertia.
- `src/scene/world/DomainPortal.ts` — Trembling `domain_hand.webp` 3D membrane shattering 48 thick shards into black-hole orbit.
- `src/scene/world/SlingshotComets.ts` & `src/scene/shaders/cometStreak.glsl.ts` — `MAX_COMETS = 420` zero-GC RK2 orbital comets + live 3D dashed RK2 trajectory aim arc.
- `src/scene/world/KineticTypography.ts` & `src/scene/shaders/kineticType.glsl.ts` — `1024x256` `Barlow Condensed` offscreen `CanvasTexture` with Xerox toner-generation & analytical Jacobian caustics.
- `src/components/WorldStage.tsx` — Canvas host, pointer/touch router (zero per-tap heap allocations), `.GLA11y` accessible DOM mirror.
- `src/components/EditorialChrome.tsx` — Frameless editorial navigation, `EN <-> TR` toggle, and `INK`/`MANGA`/`DARK` mode controls.

### `[MODIFY]` Existing Files to Upgrade
- `src/scene/world/BlackHoleSingularity.ts` & `src/scene/shaders/blackHole.glsl.ts` — Upgrade `z = -84` Schwarzschild raymarcher (`52` mobile / `84` desktop steps) with live `uFluidDye` lensing.
- `src/scene/world/fractureGeometry.ts` — Preserve local centroid offsets and generate thick beveled prism & shard buffers cleanly.
- `src/engine/store.ts` — v4 Act I–V progress, active prism index & turntable angular velocity, aim-lock flag, visual mode (`INK`/`MANGA`/`DARK`), language (`en`/`tr`). (Keep `src/engine/ticker.ts` unified `Tempus` RAF loop.)
- `src/engine/scroll.ts` — `820vh` track mapping, conditional Act IV aim Lenis lock/unlock, `history.scrollRestoration = 'manual'`.
- `src/App.tsx` — Wire `WorldStage`, `EditorialChrome`, `ChapterOverlays`, `ArchiveDossier`, `Preloader`, and `gsap` clip-path reveals.
- `src/components/ChapterOverlays.tsx` — Remove boxed `.ch3__caption`, synchronize frameless editorial copy with scroll progress and `.GLA11y`.
- `src/components/ArchiveDossier.tsx` — Solid `#070709` opaque frameless dossier with full `EN`/`TR` support and live project links.
- `src/components/Preloader.tsx` — Non-blocking priority gate waiting only on `cover_architect.webp` + `1x1` scratch FBO PSO pre-warming.
- `src/content/copy.ts` — Updated Act I–V headlines, tactile verb cues, and archive dossiers in `en` (default) and `tr` (`ğüşıöçĞÜŞİÖÇ`).
- `src/styles/manga.css` & `src/styles/tokens.css` — Remove boxed caption frames, enforce solid `#070709` dossier rules, `820vh` scroll container, `Barlow Condensed` / `IBM Plex Mono` typography, and `.GLA11y` visibility styles.
- `index.html` — `<link rel="preload" as="image" href="/manga/cover_architect.webp">` and updated metadata.
- `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, and GitHub profile repo `carbonibon/carbonibon` (`README.md`) — Sync documentation and profile README with v4.

---

## 6. Post-Implementation Verification Gate

Follow `.agents/skills/visual-qa-audit/SKILL.md` in full before shipping:

1. `npm run typecheck && npm run build` passes with zero errors.
2. Desktop (`1440x900`) & Mobile Touch (`390x844`) Chrome DevTools QA:
   - `history.scrollRestoration === 'manual'` and initial `window.scrollY === 0`.
   - Assert `<canvas>` backing buffer equals viewport × clamped DPR (`<= 1.75` desktop, `<= 1.35` mobile), never `300x150`.
   - Confirm active scene draw calls stay `<= 16`.
   - Exercise every interactive verb across Acts I–V + `INK`/`MANGA`/`DARK` modes + `EN <-> TR` toggle (`ğüşıöçĞÜŞİÖÇ`), with `0` console, WebGL, or network errors.
   - Run `performance_start_trace` / `performance_stop_trace` and report LCP and CLS.
3. Verify live served MIME types via `curl -sI` (`text/html`, `application/javascript`, `image/webp`) and deploy clean `dist/` to `gh-pages`.
