---
name: visual-qa-audit
description: Use when verifying visual quality, typography, monochrome contrast, responsive mobile layout, WebGL shader rendering, and console cleanliness of the CARBONIBON site via Chrome DevTools.
---

# Visual QA Audit Procedure

1. Run `npm run build` first and ensure `tsc -b` + `vite build` exit cleanly with zero errors.
2. Serve the production build (`npm run preview -- --port 4173 --host 127.0.0.1`).
3. With Chrome DevTools MCP:
   - Inspect **Desktop (`1440x900`)** across all 5 scroll acts (Hero, Thesis, Works, Field Lab, Signal) and capture screenshots.
   - Inspect **Mobile (`390x844`, touch enabled)** to verify zero horizontal overflow, legible type, responsive HUD, and intact 3D canvas.
   - Toggle `EN ↔ TR` and verify Turkish diacritics (`ğüşıöçĞÜŞİÖÇ`) render cleanly with no layout breaks.
   - Switch Field Lab attractors (`Lorenz`, `Thomas`, `Aizawa`, `Gravity`) and Ink modes (`Cinema`, `Manga`, `Wire`).
   - Run `list_console_messages` and verify zero JS runtime errors and zero WebGL shader compile/link warnings.
4. Fix any detected flaw immediately and re-verify before reporting done.
