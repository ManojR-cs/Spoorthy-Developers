# Handover Guide — Spoorthy Developers

This guide is the short entry point for Gemini, Antigravity, and other project contributors.

## Read first

1. `AGENTS.md` for mandatory local Next.js guidance.
2. `PROJECT_CONTEXT.md` for the central business, design, implementation, verification, decision, and pending-work record.
3. `docs/reference/SPOORTHY WEBSITE CONTENT.pdf` **before changing any client-facing content**. This is the authoritative client-content source. The client says it will be placed at this exact path; it was not present during the latest repository check. If it is unavailable, do not edit client-facing copy—request access.
4. `DECISION_LOG.md`, `DESIGN_DIRECTION.md`, `ARCHITECTURE.md`, `TECH_STACK.md`, `TASK_TRACKER.md`, and `CHANGELOG.md` for focused project history and detail.
5. `public/assets/IMAGE_SOURCES.md` for known image sources and licensing notes. It explicitly flags unverified asset provenance.
6. `src/data/siteContent.ts` and the relevant components for the actual current page content and implementation.

The repository source is authoritative for **what exists today**. `PROJECT_CONTEXT.md` is the central reference for client direction, decisions, and known status. The exact approved content path is `docs/reference/SPOORTHY WEBSITE CONTENT.pdf`; do not infer or revise client facts until you have read it.

## Project and current status

Spoorthy Developers is a Tumakuru/Karnataka real-estate developer focused on plotted residential layouts and planned townships. The current site is a single responsive Next.js App Router homepage with a premium navy/ivory/gold design, full-page entrance experience, hero, company sections, gallery/news placeholders, and contact/enquiry UI.

The homepage, responsive capsule navbar/footer, local section imagery, GSAP hero reveal, and CSS-led entrance are implemented in the source. The enquiry form has no delivery backend. Featured Projects and project detail routes remain deferred until genuine approved project media and verified details are supplied. See the status table and caveats in `PROJECT_CONTEXT.md`.

## Latest completed work

The latest implementation task redesigned the full-page entrance with a local township image, the official circular emblem, CSS animated gold orbits and light points, staggered brand copy, a timed progress line, Skip Intro, refresh replay, and reduced-motion support. That session reported passing source ESLint and the production build, plus rendered production checks for animation, Skip, refresh replay, reduced-motion, and a 390 × 844 viewport without horizontal overflow. This handover audit did **not** rerun those tests; see `PROJECT_CONTEXT.md` for the distinction.

## Binding constraints and rejected approaches

- Keep the residential plotted-layout/township focus and the premium photographic/editorial direction.
- Do not invent projects, stats, customer quotes, legal approvals, pricing, updates, or other business claims.
- Never present conceptual/stock images as completed Spoorthy projects. The hero and Gallery image sources are not fully documented; confirm source, licensing, and project status.
- Keep Featured Projects and project pages hidden/deferred until genuine client material arrives.
- Do not reintroduce video backgrounds, audio, Three.js/WebGL or cartoon/futuristic visuals.
- Preserve the current page content, working navigation, and unrelated sections during focused changes.
- Do not install packages, use destructive Git commands, overwrite user work, or commit/push without explicit approval.

## What to do next

Recommended next step: once the client places `docs/reference/SPOORTHY WEBSITE CONTENT.pdf`, read it and reconcile factual claims before any client-facing copy changes. Also document Hero/Gallery image provenance and confirm conceptual/project status. Then obtain real project information and select an enquiry backend with the client before building the deferred project content or enabling lead submission. Deployment, SEO launch work, and comprehensive visual QA remain pending inputs/review; no provider/domain is verified.

## Run and verify

Commands from `package.json` (npm):

```powershell
npm run dev
npm run lint
npm run build
npm run start     # after a successful build
```

The previous entrance implementation session reported using `npm run lint -- src` and `npm run build -- --webpack` successfully. Prefer checking the current installed scripts and Next.js 16.4.6 guides before relying on historical commands.

## Before changing anything

Inspect `git status` first (the repository was already dirty at the handover audit). Read the applicable docs and relevant source before editing, plan a small scoped change, preserve user work, verify the actual rendered result, and report exact files/tests/results. Do not treat documentation as proof of runtime behaviour; check the code and run the relevant verification.
