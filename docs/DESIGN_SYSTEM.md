# CARBONIBON — Design System (`DESIGN_SYSTEM.md`)

## 1. Creative Thesis
**"Every static frame is a monochrome poster; every scroll beat is a dark-edit cut."**

CARBONIBON sits at the intersection of **mathematical physics** (strange attractors, minimal surfaces, gravity wells) and **monochrome dark-anime cinema** (*Blame!*, *Ghost in the Shell*, stark manga printmaking). Zero decorative color. Tension comes purely from luminance contrast, typographic scale, negative space, Bayer dithering, and scroll-velocity impact frames.

## 2. Color Tokens (Strict Monochrome)
| Token | Hex / Value | Role |
|---|---|---|
| `--void` | `#050506` | Primary obsidian canvas ground |
| `--carbon` | `#0B0C0E` | Elevated matte carbon surface |
| `--graphite` | `#16181D` | Subtle recessed surface / panel |
| `--ink` | `#F4F4F0` | Primary stark manga-paper white foreground |
| `--silver` | `#A7AAB2` | Secondary editorial copy |
| `--ash` | `#636770` | Technical telemetry / muted labels |
| `--hairline` | `rgba(244, 244, 240, 0.14)` | Crisp 1px architectural rules |
| `--hairline-strong` | `rgba(244, 244, 240, 0.34)` | Active borders & focused states |
| `--invert-bg` | `#F4F4F0` | Brief impact-frame / selected button inversion |
| `--invert-fg` | `#050506` | Foreground on inverted state |

## 3. Typography (Full Turkish & English Latin-Extended Support)
- **Display / Structural Sans:** `Space Grotesk` (`500`, `700`) — tight display tracking (`-0.045em`), uppercase titles, crisp geometric authority.
- **Editorial Serif Contrast:** `Newsreader` (`italic 400/500`) — used sparingly on single accent words in headlines to create high-fashion / manga-chapter title tension.
- **Technical / Math Monospace:** `JetBrains Mono` (`400`, `500`) — `font-variant-numeric: tabular-nums`, equations, FPS/draw-call telemetry, coordinates, navigation indices (`01 // 05`).

## 4. Motion Choreography
- **Scroll Feel:** Lenis smooth inertial scroll (`lerp: 0.085`), synchronized 1:1 with `Tempus` and `GSAP ScrollTrigger`.
- **Dark-Edit Pacing:** Fast-in, sharp-lock (`power4.out` / `expo.out`), zero bouncy cartoon eases.
- **Impact Frames:** High scroll velocity (`|v| > threshold`) drives subtle monochrome aberration, Bayer halftone boost, and controlled contrast pulse inside the WebGL post-pass (never strobing — respects `prefers-reduced-motion`).

## 5. Five-Act Scroll Narrative
1. **Act I — Singularity (`0% – 20%`):** Full-viewport SDF Raymarched Obsidian Core + GPGPU Strange Attractor carbon shards orbiting behind monumental `CARBONIBON` typography and live coordinates (`C-06 // JS · AI · MATH · PHYS`).
2. **Act II — Thesis (`20% – 38%`):** Monochrome contrast shift + large editorial manifesto: *8 years of JavaScript, fused with AI, mathematics, and physics to build systems that compute and feel alive.*
3. **Act III — Selected Works (`38% – 66%`):** Architectural index of flagship builds led by **`AXON-01`** (with real engineering metrics: `20K GPU neurons`, `0 .glb`, `~16 draw calls`, live link & GitHub) plus `CARBONIBON // FIELD` and upcoming AI/Math architecture slots.
4. **Act IV — Field Lab (`66% – 88%`):** Live interactive physics/math sandbox directly driving the background GPGPU + SDF engine — switch real mathematical attractors (**Lorenz**, **Thomas**, **Aizawa**, **Gravity Well**), adjust turbulence/dither ink mode, drag with finger or mouse to bend trajectories, with live differential equations in the HUD.
5. **Act V — Signal (`88% – 100%`):** Quiet brutalist finale — direct GitHub (`carbonibon`), email/handle copy interaction, colophon showing real-time draw calls & GPU tier.
