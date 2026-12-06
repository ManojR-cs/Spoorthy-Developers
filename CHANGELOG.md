# Changelog — Spoorthy Developers

All notable changes to this project are documented here.

---

## [Unreleased handover state] — 2026-11-29

### Added / Changed

- Replaced the previous basic entrance with a full-page CSS-led cinematic reveal using a local township photograph, the circular Spoorthy emblem, gold orbit lines/light points, staggered brand text, a timed progress line, Skip Intro, and reduced-motion handling.
- Updated the Hero to use the local township photograph with a navy overlay and GSAP reveal (see the current source; older 0.4.0 notes about the Hero image being pending are historical).
- Added distinct local illustrative visuals for About Us, Our Journey, Our Expertise, Infrastructure, Why Choose, and Gallery; source records exist for five section photographs, while Hero/entrance and Gallery provenance remain unknown.
- No new animation library, video background, audio, or 3D renderer was added for the current experience.

### Verification note

- The implementation session reported passing source ESLint and a production webpack build, plus production browser verification for entrance animation, Skip Intro, replay on refresh, reduced motion, and 390 × 844 mobile width without horizontal overflow. The 2026-11-29 documentation handover did not rerun application tests.

---

## [0.4.0] — 2026-11-27

### Changed

- Replaced the first-visit cinematic intro and procedural Three.js Hero with an editorial navy, ivory, and gold composition using the approved company copy
- Added a responsive, reduced-motion-aware GSAP entrance timeline inspired by the references' restrained clipped reveals and staggered editorial copy
- Left the township aerial visual explicitly pending; no fabricated, unrelated, or unapproved image was introduced
- Kept company statistics in About Us and preserved the existing navbar, footer, section links, and CTA destinations

### Removed

- Retired `HeroExperience.tsx`, `ThreeEnvironment.ts`, and `StaticLandscape.tsx`, plus the no-longer-used `three` and `@types/three` dependencies

---

## [0.3.0] — 2026-11-27

### Added

- Phase 2 Hero experience: procedurally modeled Karnataka-inspired outskirts, planned roads and plots, low-rise homes, fields, roadside trees, and a neighborhood park using direct Three.js instancing; no project photos or GLB assets were available or used
- GSAP aerial camera journey (~6.85 seconds after scene readiness) with immediate Skip Intro, a near-static continuing Hero view, first-visit persistence, and returning-visit bypass
- Client-lazy Three.js loading, responsive render quality, visibility-aware rendering, subtle foliage movement, reduced-motion handling, WebGL failure fallback, and explicit conceptual-visualisation disclosure
- Responsive Hero composition with directional clipping reveals, preserved approved company copy, and functional About Spoorthy / Enquire Now links

### Changed

- Added `three`, `@types/three`, and `gsap`; no React Three Fiber, Drei, Framer Motion, audio, external stock imagery, or project-specific GLB assets
- Updated the architecture, task tracker, and handoff notes for the implemented Phase 2 Hero

---

## [0.2.0] — 2026-11-27

### Fixed

- Replaced the full-width header with a translucent floating capsule and glass mobile menu; aligned section anchors to the responsive capsule and released mobile scroll lock before native hash navigation
- Stabilised active-section highlighting across primary and `More` destinations and tightened mobile Hero spacing so its content fits the 400 × 655 viewport
- Expanded the capsule across the viewport, switched its contrast to follow light/dark section palettes, and cropped the original S emblem for navbar use while preserving the full footer wordmark

### Added

- Synchronised all eight documentation files with Phase 1 decisions and `SPOORTHY WEBSITE CONTENT.pdf`
- Design system in `src/app/globals.css` with dark navy, white, warm ivory, and metallic gold tokens, serif display + sans-serif body typography, and glass/editorial utilities
- Responsive `Header` (transparent over Hero, dark glass sticky on scroll, `More` dropdown, mobile menu, active section tracking, Enquire Now CTA) and `Footer`
- Modular homepage sections in `src/components/sections/` (`Hero`, `AboutUs`, `OurJourney`, `OurExpertise`, `Infrastructure`, `WhyChoose`, `Gallery`, `NewsUpdates`, `ContactEnquiry`)
- Typed content and navigation modules in `src/data/`
- Spoorthy Developers metadata and brand favicon derived from `public/assets/brand/logo.png`

---

## [0.1.3] — 2026-11-27

### Added

- **DESIGN_DIRECTION.md** — new "Homepage Opening Experience" section documenting the confirmed hybrid opening direction (cinematic aerials, premium brand presentation, interactive 3D with scroll-driven transitions)
- **DECISION_LOG.md** — added D-014 recording the homepage creative direction as a confirmed decision; clearly scoped to direction only, not specific implementation details

---

## [0.1.2] — 2026-11-27

### Fixed

- **TECH_STACK.md** — "Progressive enhancement" principle was stated as approved but is actually proposal P-003 (pending review); added clarification cross-referencing DECISION_LOG.md
- **ARCHITECTURE.md** — renamed "Key Architectural Decisions" to "Proposed Architectural Principles" with per-item annotations distinguishing confirmed decisions from proposals
- **TASK_TRACKER.md** — moved "Project documentation" from In Progress to Completed (finished 2026-11-25, audited 2026-11-27)
- **HANDOFF.md** — added HANDOFF.md itself to the "read all documentation files" list

---

## [0.1.1] — 2026-11-25

### Fixed

- **Font module resolution error** — removed `next/font/google` imports for Geist and Geist Mono that caused `Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'` during development
- Replaced Geist font CSS variables (`--font-geist-sans`, `--font-geist-mono`) with a system font stack in `globals.css`

### Changed

- `src/app/layout.tsx` — removed Geist font imports, font config objects, and font variable class names from `<html>`
- `src/app/globals.css` — updated `--font-sans` and `--font-mono` theme variables to use system fonts

---

## [0.1.0] — 2026-11-25

### Added

- Initial Next.js 16.4.6 project scaffolding
- React 19.3.0 with TypeScript
- Tailwind CSS 4.3.3 with Turbopack integration
- ESLint 9 with `eslint-config-next`
- Default App Router structure (`src/app/`)
- Production build verified — all pages generate successfully
