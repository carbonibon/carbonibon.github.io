# CARBONIBON — Monochrome 3D Systems Monograph

Pure-code WebGL2 portfolio & interactive mathematical physics instrument — zero external `.glb` models, zero static raster assets, zero Web Audio gimmicks.

## Architecture Highlights
- **GPGPU Ping-Pong Simulation (`src/scene/GpgpuField.ts`):** Offscreen `HalfFloat` FBO velocity + position integration solving **Lorenz**, **Thomas**, **Aizawa**, and **Newtonian/Kerr Orbital** fields with divergence-free Curl Noise and real-time pointer gravity wells (with automatic GPU analytical fallback).
- **1-Draw-Call SDF Raymarching (`src/scene/ObsidianCore.ts`):** Analytical obsidian singularity + carved Gyroid minimal surface + relativistic accretion rings with clip-space `gl_FragDepth` occlusion so instanced carbon shards orbit behind and in front of the core.
- **Dark-Edit Post-Processing (`src/scene/MonochromePostPass.ts`):** Single-triangle pass combining 4×4 Bayer dithering, Sobel ink contours, `Cinema / Manga Ink / X-Ray` modes, and controlled scroll-velocity impact frames.
- **Zero-GC Single-RAF Engine (`src/engine/`):** `Tempus` orchestrates `Lenis` smooth scroll, `GSAP`, GPU passes, and DOM telemetry with zero per-frame React re-renders.
- **Bilingual (`EN` default / `TR` toggle):** Full Turkish Latin-Extended typography (`Space Grotesk`, `Newsreader`, `JetBrains Mono`).

## Commands
```bash
npm install
npm run dev       # Local Vite dev server
npm run build     # Strict TypeScript check + production bundle
npm run preview   # Preview production build
```
