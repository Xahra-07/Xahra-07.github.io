# Fatimah Ismaila (Xahra) — Portfolio (`Living Edition`)

Live site: **https://xahra-07.github.io/**

A fast, zero-dependency, tactile 3D portfolio for **Fatimah Ismaila (Xahra)** — *Systems Engineer & Strategic UX Consultant* — built with plain HTML, CSS 3D transforms, and a single `requestAnimationFrame` spring-physics loop.

---

## Architecture & File Map

| File | Role |
|---|---|
| `index.html` | Semantic page structure, Open Graph metadata, sections (`Hero`, `§ 01 Archive`, `§ 02 Capabilities`, `§ 03 Experience`, `§ 04 Credentials`, `§ 05 Active Labs`, `Contact`, `Footer`), and the editorial detail sheet dialog |
| `redesign.css` | Design tokens (Midnight Navy, Gilded Gold, Warm Ivory Paper), responsive layout (`1060px`, `900px`, `780px`), CSS 3D hardcover & shelf geometry, and `prefers-reduced-motion` support |
| `redesign.js` | Data models (`HERO_VOLUMES`, `ARCHIVE_ITEMS`, `CERTIFICATIONS`), spring-physics 3D Hero volumes, hover-gliding 3D Archive shelf + Grid toggle, experience accordion, certification filters, and Warm Paper editorial detail sheets |
| `logo-dark.png` / `favicon.png` | Brand wordmark and browser favicon |

---

## Design System

- **Palette:**
  - Midnight Navy background: `#000420` / `#040a2e`
  - Gilded Gold accents: `#cba135` / `#f5d372` / `#fff2cd`
  - Warm Ivory Paper (opened detail sheets): `#f4efe6` with `#091034` ink for effortless long-form reading
- **Typography:** `Plus Jakarta Sans` (UI & body) paired with `Instrument Serif` italic (editorial accents).
- **Performance:** Pure CSS 3D + vanilla JS with zero heavy 3D `.glb` models, zero bundlers, and full `prefers-reduced-motion` support.

---

## Key Interactive Features

1. **Hero — Three Core Volumes (`Cloud & DevOps`, `ServiceNow Platform`, `Strategic UX Consultant`)**
   - Rendered as CSS-3D hardcover books with spines, page edges, hinge creases, specular sheen, and spring-physics hover wave.
   - Clicking any volume opens its editorial detail sheet with a shortcut to filter related work.
2. **§ 01 · Selected Work Archive (8 Volumes)**
   - **3D Curved Shelf:** Hover toward the left or right edge to glide smoothly through the shelf (or drag on mobile / click any spine). The active volume rotates 90° in 3D to display its cover with mask-slide captions.
   - **Separate Editions:** Includes *Campus Check*, *Building Products with AI*, *Smart Greenhouse Monitor*, *QTies App*, *e-novate.ng*, *Internet Governance Review*, *Project Aurora*, and *Build*.
   - **Category Filters & View Toggle:** Filter by `All`, `ServiceNow`, `AI & Auto`, `IoT`, or `UX & Labs`, and switch anytime between **3D Shelf** and **Grid** view.
   - **Editorial Detail Sheets:** Clicking any active cover or grid card opens a warm-paper case sheet (`Esc` or `Close` to dismiss).
3. **§ 02 · Core Capabilities:** 6-card discipline bento covering Cloud & DevOps, ServiceNow Administration, Strategic UX Consulting, Intelligent Workflows, AI Tool Adoption, and IoT & Hardware Scoping.
4. **§ 03 · Professional Experience:** Strictly chronological (`Present → 2026 → 2025 → 2024`) expandable accordion timeline.
5. **§ 04 · Education & Credentials:** 2 degrees + 12 certifications filterable by track (`All`, `ServiceNow`, `Cloud & AI`, `Agile & Leadership`).
6. **§ 05 · Active Labs & Contact:** Spotlights *Project Aurora* and *Build*, followed by Email, LinkedIn, X, and GitHub links.

---

## Local Preview & Deployment

Run locally with any static file server:

```bash
python -m http.server 8765
```

Then open `http://localhost:8765/`.

Deploying to **https://xahra-07.github.io/** only requires committing and pushing to `main`:

```bash
git add index.html redesign.css redesign.js
git commit -m "Describe update"
git push origin main
```
