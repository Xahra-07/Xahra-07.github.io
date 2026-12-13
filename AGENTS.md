# Portfolio Agent Memory & Instructions (`live-resume`)

This file records the adopted portfolio redesign (**Living Edition**) and explicit user preferences so future sessions have full context without re-discovering past decisions.

---

## 1. Active Production Site
- **Repository:** `https://github.com/Xahra-07/Xahra-07.github.io.git` (`main` branch)
- **Live URL:** `https://xahra-07.github.io/`
- **Active files:**
  - `index.html` — Main portfolio page (replaced the legacy "Books & Cards Edition" single-file HTML)
  - `redesign.css` — Production stylesheet
  - `redesign.js` — Production JS (all data + 3D spring engine + interactions)
  - `logo-dark.png`, `favicon.png` — Active brand assets
- **Stale files removed during cleanup:** `portfolio-books-edition.html`, `xahra-portfolio.html`, `style.css`, `script.js`, `preview/`, `design-previews.html`, `portfolio-v2-full.html`, `preview1-enterprise-blueprint.html`, `preview2-material-maximalist.html`, `preview3-organic-ocean.html`, `update_portfolio.py`, `brand-pattern.png`, and `stack-reference.png`.
- **Non-portfolio utilities left untouched:** `banner-design.html`, `capture-banner.js`, `linkedin_banner.png` (LinkedIn banner tooling), and local inspiration prompts in `prompt/` (gitignored).

---

## 2. Adopted Design & Engineering Standards
- **Palette:** Midnight Navy (`#000420` / `#040a2e`) + Gilded Gold (`#cba135` / `#f5d372` / `#fff2cd`) + Warm Ivory Paper (`#f4efe6` with `#091034` ink) inside opened editorial detail sheets.
- **Typography:** `Plus Jakarta Sans` + `Instrument Serif` italic accents (`function`, `feel`, section italic emphasis). Avoid dense all-caps multi-word headings.
- **Motion & Performance:** Pure CSS 3D + a single `requestAnimationFrame` spring loop + Web Animations API mask slides. Do **not** add heavy `.glb` models or heavy WebGL/post-processing bundles. Always preserve `prefers-reduced-motion` support and clamp pointer tilt on coarse/touch devices.

---

## 3. Explicit User Preferences (Do Not Regress)
1. **Hero — Three Core Volumes:**
   - Keep the interactive hover-wave animation on the 3 CSS-3D books.
   - Keep the hint text as `Three Core Volumes · Click any book to open` (do **not** re-add `"Hover to wave"` text).
2. **§ 01 Selected Work Archive:**
   - Navigation uses **hover left / hover right** edge zones to glide smoothly through the 3D shelf (plus drag on mobile, click any spine, and keyboard arrows).
   - Do **not** add left/right arrow buttons, an `"Open Case Sheet"` button, an `XX / 08` counter, or bottom jump pills under the shelf.
   - Keep **QTies App** (`04`) and **e-novate.ng** (`05`) as **separate** project entries (8 total volumes in `ARCHIVE_ITEMS`).
   - Keep the category filter pills and the **3D Shelf / Grid** toggle.
3. **§ 03 Experience:**
   - Keep roles strictly chronological (`Present → 2026 → 2025 → 2024`) inside the expandable accordion.
4. **Footer:**
   - Keep collapsed onto **one single centered line**:
     `© 2026 Fatimah Ismaila (Xahra). All rights reserved. · Printed & bound digitally. No pixels were pushed in the making of this brand.`
   - Do **not** include `"One pace at a time."` in the footer (keep that slogan only on the **Build** Active Lab card) and do **not** include the word `"consulting"` in the footer colophon.
5. **Publishing Rule:**
   - When making substantial design/layout changes, preview locally first and wait for user approval before pushing to `origin main`.
