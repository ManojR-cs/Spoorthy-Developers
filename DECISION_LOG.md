# Decision Log — Spoorthy Developers

> [!IMPORTANT]
> This log distinguishes between **confirmed decisions** (agreed with the client or technically verified) and **proposals** (recommendations not yet confirmed). Treat confirmed decisions as binding unless explicitly revisited.

## Confirmed Decisions

| # | Decision | Date | Rationale |
|---|---|---|---|
| D-001 | Premium website package selected | Pre-project | Client choice — sets the quality and feature bar |
| D-002 | No CMS or admin dashboard | Pre-project | Website owner will manage content updates directly |
| D-003 | Focus on plotted layouts and townships, not apartments | Pre-project | Core business positioning |
| D-004 | Next.js 16 + React 19 + TypeScript | 2026-11-25 | Modern framework with SSR/SSG, type safety |
| D-005 | Tailwind CSS 4 for styling | 2026-11-25 | Utility-first CSS, integrated with Next.js via Turbopack |
| D-006 | Direct Three.js (not React Three Fiber) | 2026-11-25 | Superseded for the current Hero by D-021; the prototype was removed and Three.js dependencies uninstalled |
| D-007 | GSAP for coordinated Hero entrance motion | 2026-11-27 | GSAP is used for a short one-time reveal; ScrollTrigger is not used |
| D-008 | Blender for 3D asset creation | 2026-11-25 | Superseded for the current Hero by D-021; no 3D assets are in use |
| D-009 | WebGL 2 as the graphics baseline | 2026-11-25 | Superseded for the current Hero by D-021; no WebGL rendering is in use |
| D-010 | Dark navy, white, warm ivory, and restrained metallic gold palette | 2026-11-27 | Refined from client-approved reference design |
| D-011 | Reliable font stacks (avoiding `next/font/google`) | 2026-11-25 | Resolved Turbopack module resolution error; serif display + sans-serif body |
| D-012 | Homepage to be developed first | Pre-project | Client confirmed; project pages deferred until assets arrive |
| D-013 | `SPOORTHY WEBSITE CONTENT.pdf` is the primary content source | 2026-11-27 | Official source for company facts, statistics, leadership, and contact info; no fabricated claims |
| D-014 | Homepage hybrid opening: cinematic aerials + premium brand + interactive 3D | 2026-11-27 | Superseded by D-021; retained here as decision history |
| D-015 | Near-full-width floating capsule navigation with adaptive translucent glass + `More` dropdown | 2026-11-27 | Desktop capsule integrates the cropped S emblem, links, dropdown, and CTA; mobile uses a compact emblem/menu capsule and glass panel; contrast adapts to section palette and section anchors/active tracking remain responsive |
| D-016 | Featured Projects hidden until genuine assets/details arrive | 2026-11-27 | Prevents fabricated project imagery or placeholder cards |
| D-017 | Company statistics integrated inside About Us | 2026-11-27 | Four milestones (`35+ Years`, `90+ Projects`, `650+ Acres`, `8,000+ Customers`) belong in About Us, not a standalone section |
| D-018 | No audio anywhere on the website | 2026-11-27 | Confirmed UX rule |
| D-019 | Official assets & Tumakuru contact details confirmed | 2026-11-27 | Logo (`logo.png`), Proprietor photo (`SP_Chidanand.jpg`), and PDF contact details |
| D-020 | Phase 1 excludes 3D environment, cinematic intro, and extra packages | 2026-11-27 | Historical Phase 1 scope; the later 3D prototype was retired under D-021 |
| D-021 | Replace the video/intro and procedural 3D Hero with an editorial, image-ready Hero | 2026-11-27 | Historical decision; the no-image/no-intro details were superseded by D-022. Its rejection of the procedural 3D Hero remains in effect. |
| D-022 | Premium photographic township Hero and full-page cinematic entrance | 2026-11-29 | Latest client direction: realistic local township photograph, premium navy/ivory/gold treatment, actual circular Spoorthy emblem, CSS orbit and progress animation, Skip, reduced motion, and entrance on every full page load. Current image source and project status still require confirmation; no project claim may be inferred. |

## Proposals (Pending Confirmation)

| # | Proposal | Date | Status |
|---|---|---|---|
| P-001 | Proposed directory structure (see `ARCHITECTURE.md`) | 2026-11-25 | 🔄 Phase 1 subset being implemented |
| P-002 | 3D asset budget: individual files < 2 MB, total < 10 MB | 2026-11-25 | Historical proposal; 3D was retired and this is not a current implementation target. |
| P-003 | Progressive enhancement — site functional without WebGL | 2026-11-25 | Historical proposal; no WebGL renderer is present in the current site. |

## Pending Decisions

| # | Question | Blocking |
|---|---|---|
| PD-001 | Contact form backend / email delivery mechanism | Live form submission |
| PD-002 | Project-specific photography, layout plans, and RERA numbers | Featured Projects & project pages |
| PD-003 | Domain name | Deployment, SEO, metadata |
| PD-004 | Hosting provider | Deployment pipeline |
| PD-005 | Analytics and tracking requirements | Privacy policy, script integration |
| PD-006 | Restore the approved content PDF and verify the facts currently in `siteContent.ts` | Confirmed content accuracy |
| PD-007 | Confirm source, license, and conceptual/project status for the Hero/entrance and Gallery images | Safe and accurately disclosed image use |
