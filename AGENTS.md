# CARBONIBON Project Rules

## Identity & Core Aesthetic
- Brand: **CARBONIBON** (`carbonibon` / `carbonibon.github.io`) — high-craft monochrome WebGL2 interactive portfolio fusing 8 years of JavaScript with AI, mathematics, and physics.
- Default language: **EN**, with live **EN ↔ TR** bilingual parity (`src/content/copy.ts`; verify Turkish glyphs `ğüşıöçĞÜŞİÖÇ` in `Barlow Condensed` and `IBM Plex Mono`).
- Visual discipline: high-contrast obsidian monochrome, physical light/refraction/fluid craft, frameless editorial typography, zero generic SaaS chrome.

## Universal Anti-Slop Red Lines (Permanent)
- **Zero SaaS / Template UI:** Never introduce frosted glassmorphism cards (`backdrop-filter: blur`), gradient pill badges, eyebrow spam, generic Bento grids, FPS badges, or boxed rectangular caption wrappers.
- **Zero Empty-Void Quads:** Never suspend flat low-poly planes in an unlit `#000`/`#040405` vacuum or stitch scenes together with abrupt `uOpacity` fades across empty Z-gaps.
- **Tactile First:** Every scene act must expose a direct, zero-GC pointer + touch verb with visible physical response (never a passive camera rail).
- **Lightweight Dependencies:** Keep the runtime lean; avoid adding heavy npm packages when custom GLSL/Three.js geometry or `CanvasTexture` solves the problem cleanly.

## Locked Stack & Key Paths
- **Core Stack:** `vite`, `react@19`, `typescript` (strict), `three` (WebGL2 GLSL3), `lenis`, `tempus` (single unified `requestAnimationFrame` loop), `gsap`, Vanilla CSS (`src/styles/`).
- **Repository Layout:** WebGL scenes & shaders live under `src/scene/`, scroll/state/RAF engine under `src/engine/`, UI components under `src/components/`, bilingual copy under `src/content/copy.ts`, architecture/handoff docs under `docs/`.

## Required Skills Workflow
Activate the matching skill under `.agents/skills/` before editing:
- `creative-webgl-direction` — Before designing scene acts, transitions, or visual layouts (requires Awwwards/Codrops benchmarking and a 4-column Pre-Code Gate table).
- `gpu-shader-guardrails` — Whenever editing `src/scene/**`, shaders, FBOs, cameras, `Tempus` loops, or post-processing (GLSL3, non-premultiplied alpha, forced `resize(true)`, `1x1` scratch PSO pre-warm, zero-GC, `.dispose()`).
- `visual-qa-audit` — After any UI, shader, or build change (`typecheck`, `build`, desktop `1440x900` + mobile `390x844` canvas/DPR checks, interactive verb tests, EN/TR glyphs, trace LCP/CLS, `curl -sI` MIME checks).

## Deployment Hygiene
- Keep changes scoped cleanly to `carbonibon-site` (`main` source + `gh-pages` build when deploying) and synchronized profile assets (`carbonibon/carbonibon` `README.md`).
- Never suppress build/type errors or skip headless browser QA before reporting completion.
