# Task Tracker — Spoorthy Developers

## Completed ✅

| Task | Date | Notes |
|---|---|---|
| Next.js project initialisation | 2026-11-25 | Next.js 16.4.6, React 19, TypeScript, Tailwind CSS 4 |
| Google Fonts / Turbopack fix | 2026-11-25 | Removed `next/font/google` Geist imports; replaced with system font stack |
| Production build verification | 2026-11-25 | `next build` passes — 0 errors, all pages generated |
| Project documentation & audit | 2026-11-27 | Eight foundational docs created, audited, and synced with Phase 1 direction |
| Phase 1: Design system, navigation & homepage foundation | 2026-11-27 | Design tokens, Header/Footer, metadata, favicon, and PDF-sourced homepage sections |
| Sticky navbar correction | 2026-11-27 | Opaque scrolled header, single section anchor offset, and header-anchored mobile menu |
| Floating navbar and mobile anchor correction | 2026-11-27 | Translucent capsule navigation, stable active-section tracking, responsive anchor spacing, synchronous mobile scroll unlock, and compact mobile hero layout |
| Full-width adaptive navbar | 2026-11-27 | Near-full-width capsule, emblem-only navbar mark, responsive mobile panel, and light/dark section-adaptive contrast |
| Hero redesign: editorial composition and GSAP entrance motion | 2026-11-27 | Historical state: removed prior intro/3D implementation. Its image-pending status was superseded on 2026-11-29 by the photographic Hero/entrance direction above. |
| Photographic township Hero and premium entrance experience | 2026-11-29 | Current source uses a local township image, the official emblem, CSS orbital/text/progress animation, Skip, full-load replay, and reduced-motion handling. Prior implementation session reported lint, webpack production build, and rendered checks; see `PROJECT_CONTEXT.md` for verification attribution and image-source caveats. |
| Project handover documentation audit | 2026-11-29 | Updated the central context, handover, architecture/design/stack/decision/task/changelog/README/instructions and image source register. Client content PDF and Hero/Gallery provenance are explicitly flagged as missing/unknown. No application checks were run for this documentation-only task. |

## In Progress 🔄

*No tasks currently in progress.*

## Pending 📋

| Task | Priority | Dependencies |
|---|---|---|
| Additional GSAP scroll animations | Optional / unapproved | Define and approve a separate scope first; current source does not use ScrollTrigger |
| Featured Projects section & project pages | Medium | Genuine project photos, layout plans, RERA details from client (hidden until ready) |
| Contact form backend / submission handling | Medium | Client confirmation of email/API or WhatsApp workflow |
| Legal / Privacy Policy & RERA disclosures | Medium | Client-supplied regulatory details |
| SEO finalisation (sitemap, OG image, domain) | Medium | Final production domain |
| Source and project-status verification for Hero / entrance imagery | High | Current local image is used but its source/license and relationship to Spoorthy projects are not documented |
| Restore approved website content PDF and fact-check visible copy | High | PDF is not in the current repository checkout |
| Comprehensive rendered accessibility, responsive, and performance review | Medium | Latest entrance check is limited to prior-session browser evidence; full homepage QA remains undocumented |
| Deployment and hosting setup | Low | Client to select/confirm a production domain and hosting provider |
