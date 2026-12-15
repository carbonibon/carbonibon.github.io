# CARBONIBON v6 — Design System

## Monochrome Obsidian Palette
- `--void`: `#040405` (deep velvet studio obsidian — linear `vec3(0.0018, 0.0020, 0.0028)` in WebGL shaders so ACES + sRGB gamma preserves true obsidian blacks)
- `--obsidian`: `#070709` (solid opaque inspector ledger surface — **zero `backdrop-filter: blur`**)
- `--paper`: `#f2f1ec` (warm alabaster display headlines, active buttons, primary highlights)
- `--silver`: `#a9acb3` (secondary monospace metadata, hairline accents)
- `--ash`: `#666a74` (inactive structural ticks)
- `--rule`: `rgba(242, 241, 236, 0.16)` · `--rule-strong`: `rgba(242, 241, 236, 0.42)`

## Typography & Bilingual Parity (`EN ↔ TR`)
- **Display:** `Barlow Condensed` (`600 / 700 / 800`, tight `-0.025em` tracking, uppercase architectural lockups).
- **Technical / Body:** `IBM Plex Mono` (`400 / 500`, clean uppercase metadata and bare spec tables).
- **Turkish Diacritics (`ğüşıöçĞÜŞİÖÇ`):** Verified across all 4 movements, Live 3D Inspector ledger, and `LineReveal` masks (`padding-top: 0.08em; padding-bottom: 0.12em` prevents diacritic clipping).

## Render Modes
- **`STUDIO` (`STÜDYO`):** Deep obsidian velvet cyclorama, calibrated 3-point key/rim lighting, rotating PMREM studio light strips, glossy planar mirror reflections, and ACES filmic Kawase bloom.
- **`NOIR` (`NOİR`):** High-contrast silver-gelatin darkroom curve stripping ambient fill to stark obsidian shadows and razor-bright specular edges.
- **`WIRE` (`KAFES`):** Architectural CAD blueprint mode enabling wireframe monoliths, technical floor coordinate grid lines, and subtle edge-enhanced telemetry contours.

## Brutalist Editorial Patterns (`basement-2k25` + `satus` + `bruno-arizio`)
- **Zero Static Image Facades:** Zero `<img>` tags across the entire application; artifact inspection happens directly over the live interactive 3D canvas (`ArtifactInspector` 12-column split grid: cols `1–8` live pointer-through WebGL stage framed by `1px` hairline + `.with-dots`, cols `9–12` solid `#070709` spec ledger).
- **Zero SaaS Chrome:** No frosted glassmorphism (`backdrop-filter: blur`), no rounded cards, no gradient pill badges, no mono-slash (`V6 //`, `01 //`) kickers.
- **Tactile Micro-Interactions:**
  - `.with-dots`: zero-DOM CSS corner ticks on hairline containers.
  - `.with-diagonal-lines`: animated 45° SVG hatching on active/hovered project index rows.
  - `.actionable`: 60ms phosphor blink on interactive chrome & buttons.
  - Interactive ARIA draggable Lenis scrollbar (imperative `ORDER.UI` transform, zero React re-renders).
  - Muted-by-default 5-bar SVG equalizer controlling procedural Web Audio synth feedback (`sound.ts`).
