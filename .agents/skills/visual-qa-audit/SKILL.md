---
name: visual-qa-audit
description: Runs the full build, desktop and mobile Chrome DevTools visual audit, interactive WebGL checks, EN/TR Turkish glyph verification, performance trace, and static MIME verification after UI or scene edits.
---

# Visual & Runtime QA Audit

Run this complete checklist after building or modifying scene, UI, or asset code (using `chrome-devtools-plugin` and shell tools):

1. **Static Gate:** Run `npm run typecheck && npm run build` cleanly with zero TypeScript or bundler errors.
2. **Scroll Reset & Cold Boot:** Confirm `history.scrollRestoration = 'manual'` and `window.scrollTo(0, 0)` on boot; verify the preloader unblocks smoothly once priority assets and PSO pre-warming finish.
3. **Desktop (`1440x900`) & Mobile Touch (`390x844`) Canvas Assertions:**
   - Assert the WebGL `<canvas>` backing buffer (`canvas.width`, `canvas.height`) matches viewport CSS size × clamped DPR (`<= 1.75` desktop, `<= 1.35` mobile) and is never left at `300x150`.
   - Confirm active scene draw calls stay within the declared architecture budget.
4. **Full Scroll & Interactive Verb Sweep:**
   - Capture screenshots across every continuous act (`0.00` through `1.00`), plus each visual mode (`INK`, `MANGA`, `DARK`).
   - Test every pointer/touch verb end-to-end: fluid X-ray drag/swipe cleave, gravity well hold, prism turntable inertia drag + dossier open/close, and black-hole aim drag + comet launch.
   - Confirm zero uncaught console errors, zero WebGL shader/FBO warnings, and zero failed HTTP/network requests.
5. **EN / TR Bilingual & Typography Integrity:**
   - Toggle `EN <-> TR` on both desktop and mobile and confirm Turkish glyphs (`ğüşıöçĞÜŞİÖÇ`) render cleanly without missing-glyph fallbacks, clipping, or boxed SaaS frames.
6. **Performance & Static Serving Checks:**
   - Capture a Chrome DevTools performance trace (`performance_start_trace` / `performance_stop_trace`) and report LCP and CLS metrics.
   - Verify live static asset headers via `curl -sI` for `.html` (`text/html`), `.js` (`application/javascript`), and `.webp` (`image/webp`).
