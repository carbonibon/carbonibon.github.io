# CARBONIBON v2 — Technical Architecture (`ARCHITECTURE.md`)

## 1. Unified Frame Execution (`src/engine/ticker.ts`)
1. `ORDER.SCROLL (0)` — `Lenis.raf(time)` updates smooth scroll `0..1`, velocity, and portal impact damping.
2. `ORDER.CAMERA (1)` — `CameraRig` samples `CatmullRomCurve3` position & lookAt splines, applies velocity FOV stretch, camera roll, responsive mobile framing, pointer parallax, and monolith inspect overrides.
3. `ORDER.RENDER (2)` — Renders `ObsidianFloor`, `Megastructure` (canyon + rib tunnel), `GodRays` + drifting ash motes, `ArtifactMonoliths`, and (when `scroll > 0.62`) `BlackHoleSingularity` into HDR `HalfFloat` buffer → 2 Quarter-Res Bloom passes → Final ACES / Film / Manga Screentone composite pass (`CinemaPostPass`).
4. `ORDER.UI (3)` — Writes CSS custom properties (`--scroll-progress`) for the right-edge scroll hairline without triggering React re-renders.

## 2. Scene Modules (`src/scene/`)
- `cameraPath.ts`: Dual `CatmullRomCurve3` cinema camera rail (`z = +46` to `-77`) + responsive mobile portrait adjustment.
- `world/ObsidianFloor.ts` (`shaders/floor.glsl.ts`): Animated micro-ripples & analytical Fresnel reflections of chasm mist, portal lights, cathedral pools, and the Black Hole horizon.
- `world/Megastructure.ts` (`shaders/architecture.glsl.ts`): Instanced towering monolith canyon (`110` instances) + cantilevered cross-bridges + brutalist rib-portal tunnel (`24` ribs) with triplanar seams and chiaroscuro rim lighting.
- `world/GodRays.ts`: Volumetric angled light shafts + atmospheric floating ash particles.
- `world/ArtifactMonoliths.ts` (`shaders/monolith.glsl.ts`): 3 raycastable floating 3D brutalist sculptures with procedural `1024×1536` `CanvasTexture` etched front plates and orbiting secondary geometries.
- `world/BlackHoleSingularity.ts` (`shaders/blackHole.glsl.ts`): Schwarzschild null-geodesic raymarched Black Hole with photon ring, dual-phase crossfaded Keplerian accretion shear, and relativistic Doppler beaming.
- `CinemaPostPass.ts` (`shaders/cinemaPost.glsl.ts`): Quarter-res HDR halation bloom + ACES monochrome film/manga composite (`FILM` vs `MANGA` screentone dots & Sobel contours).
- `CinemaEngine.ts`: WebGL2 lifecycle, raycasting tap vs drag detection, context loss recovery, and full disposal.
