# CARBONIBON v4 — Technical Architecture (`ARCHITECTURE.md`)

## 1. Unified Frame Execution (`src/engine/ticker.ts`)
1. `ORDER.SCROLL (0)` — `Lenis.raf(time)` updates smooth scroll `0..1` across the `820vh` track, enforces `history.scrollRestoration = 'manual'`, detects act boundaries (`0.22 / 0.44 / 0.74 / 0.92`) for Bayer dither seams (`seamPulse`), triggers Katana Vorticity Cleave & Domain Expansion, and decays Act III prism turntable inertia (`exp(-2.8 * dt)`).
2. `ORDER.CAMERA (1)` — `WorldCameraRig` samples scroll-keyframed Catmull-Rom splines (desktop & mobile portrait rigs + dossier inspection framing), detects Act II Gravity Well holds (`pointerHoldTime > 0.11s`), and applies velocity FOV stretch and micro roll.
3. `ORDER.RENDER (2)` — Steps the `128×128` Eulerian Navier-Stokes solver (`InkFluidSim`), renders the 5 continuous chamber acts (`CarbonHorizon`, `InkReliefMonolith`, `ShardSwarm`, `KineticTypography`, `ArtifactPrisms`, `DomainPortal`, `BlackHoleSingularity`, `SlingshotComets`) in `4–9` active draw calls (`<= 16` ceiling) into `ObsidianPostPass`, and composites HDR bloom, fluid velocity refraction, wet-ink rim speculars, and `INK`/`MANGA`/`DARK` modes.
4. `ORDER.UI (3)` — Updates CSS custom property `--scroll-progress` for the vertical spine hairline without triggering React re-renders.

## 2. Core GPU & World Modules (`src/scene/`)
- `InkFluidSim.ts` (`shaders/fluidSim.glsl.ts`): `128×128` velocity/divergence/curl/pressure + `256²`/`384²` dye FBOs (`HalfFloatType` completeness probe with signed `[0..1]` `UnsignedByteType` fallback), `maxSplats = 16` zero-GC ring buffer, Act II Gravity Well pull & Act IV–V Radial Gravity Sink + Frame-Drag Vortex. Serves globally as the **Dual-Reality X-Ray** mask.
- `ObsidianPostPass.ts` (`shaders/obsidianPost.glsl.ts`): Single 3-vertex fullscreen triangle, quarter-res separable bloom, fluid-velocity refraction, wet-ink normal speculars, `4×4` Bayer dither seam transitions, katana flash, and `INK` / `MANGA` (sumi-black gated `45°` Ben-Day screentone + Sobel ink edges) / `DARK` modes.
- `world/CarbonHorizon.ts` (`shaders/horizon.glsl.ts`): Morphing obsidian mirror floor (`96×128` grid) transitioning from liquid obsidian -> `fwidth()` Metric Wave Grid + 3D Gravity Well dent -> Flamm's Paraboloid (`y = -2.4 - 9.5/(r+1.4)`) -> calm horizon, flanked by `48` instanced monolith spires.
- `world/InkReliefMonolith.ts` (`shaders/reliefMonolith.glsl.ts`): `56×72` GPU-displaced `cover_architect.webp` relief stele with per-pixel smooth height normals, Dual-Reality X-Ray topographic isolines, diagonal Katana Vorticity Cleave with exposed 3D thickness, and `3` instanced astrolabe gyro-rings.
- `world/ShardSwarm.ts` (`shaders/obsidianShard.glsl.ts`): `88` (mobile) / `120` (desktop) instanced 3D chamfered obsidian shards (`dFdx/dFdy` specular facets) transitioning continuously from cleave halo -> Swipe Blast & Gravity Well swirl -> 3 prism crown halos, paired with fluid-refracted `spread_shatter.webp` core.
- `world/KineticTypography.ts` (`shaders/kineticType.glsl.ts`): Bilingual `1024×256` `Barlow Condensed` `CanvasTexture` (`EN <-> TR` live redraw) with Xerox toner-bleed and resolution-independent analytical Jacobian caustics.
- `world/ArtifactPrisms.ts` (`shaders/obsidianPrism.glsl.ts`): `3` instanced beveled smoked-obsidian prisms (Snell refraction IOR `1.48`, Beer-Lambert absorption, Schlick-Fresnel bevels) enclosing dual-sided `panel_*.webp` relief cores with turntable inertia and raycast inspection.
- `world/DomainPortal.ts`: `48`-shard closed 3D beveled `domain_hand.webp` membrane (`createThickFractureGeometry`) shattering into an unoccluded tilted XY Keplerian halo around the singularity.
- `world/BlackHoleSingularity.ts` (`shaders/blackHole.glsl.ts`): `z = -84` Schwarzschild null-geodesic raymarcher (`52` mobile / `84` desktop steps) with live `uFluidDye` lensing and strictly non-premultiplied RGBA output.
- `world/SlingshotComets.ts` (`shaders/cometStreak.glsl.ts`): `MAX_COMETS = 420` zero-GC RK2 orbital streaks + live 64-segment extruded 3D dashed RK2 trajectory ribbon when aiming inside the Act IV central reticle (`aimLock` temporarily pauses Lenis).
- `CarbonWorldEngine.ts`: Priority `cover_architect.webp` boot + `1×1` scratch FBO PSO pre-warming before dismissing `Preloader`, asynchronous streaming of the remaining 5 plates, forced `resize(true)` on init & `webglcontextrestored`, clamped DPR (`<= 1.75` desktop, `<= 1.35` mobile), zero-GC pointer router, and full `.dispose()`.

## 3. UI, Motion & Accessibility (`src/components/`)
- `WorldStage.tsx`: WebGL2 canvas host + `.GLA11y` accessible live region mirror (`1..5` keyboard act navigation).
- `EditorialChrome.tsx`: Frameless monochrome top controls (`INK`/`MANGA`/`DARK`, `EN`/`TR`), act index, and scroll hairline.
- `ChapterOverlays.tsx`: Frameless editorial overlays (zero boxed `.ch3__caption`) with scoped `gsap.context()` reveal choreography and Act IV central aim reticle.
- `ArchiveDossier.tsx`: Solid `#070709` opaque brutalist drawer (`0` backdrop blur) with live `EN`/`TR` specs and links.
