# CARBONIBON — Monochrome 3D Cinema World

Pure-code WebGL2 cinema monograph — zero `.glb` models, zero static raster assets, zero frosted-glass UI slop.

## Four Continuous Cinema Acts
1. **Act I — The Monolith Canyon:** Reflective dark obsidian water + 110 instanced Tsutomu Nihei style concrete monoliths + volumetric god-ray shafts.
2. **Act II — The Brutalist Rib Portal:** Accelerated `CatmullRomCurve3` flythrough with velocity FOV stretch (`46° → 66°`), camera roll, and glowing HDR rib slits.
3. **Act III — The Obsidian Cathedral:** Three raycastable floating 3D Artifact Monoliths (`AXON-01`, `CARBON // ENGINE`, `AI × PHYSICS`) with procedural `768×1152` etched front plates and unique orbiting 3D geometries.
4. **Act IV — The Event Horizon:** Real-time **Schwarzschild Null-Geodesic Raymarched Black Hole** with Keplerian differential accretion shear and relativistic Doppler beaming.

## Engine & Modes
- **Post-Processing (`CinemaPostPass`):** Quarter-res HDR halation bloom + ACES Filmic monochrome (`FILM`) or 45° rotated Japanese halftone screentone + Sobel ink contours (`MANGA`).
- **Unified Single-RAF (`Tempus` + `Lenis`):** Zero per-frame React re-renders; Zero-GC transient store (`worldState`).
- **Bilingual (`EN` / `TR`):** Full Latin-Extended `Barlow Condensed` + `IBM Plex Mono`.

## Commands
```bash
npm install
npm run dev
npm run build
npm run preview
```
