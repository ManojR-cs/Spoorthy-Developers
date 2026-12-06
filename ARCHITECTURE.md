# Architecture — Spoorthy Developers

This document reflects the current source tree (audited 2026-11-29). Read `PROJECT_CONTEXT.md` for the central handover and client constraints. The installed Next.js 16.4.6 App Router guides in `node_modules/next/dist/docs/` take precedence over older conventions.

## App Router and composition

```text
src/
├── app/
│   ├── layout.tsx                 # Root metadata, entrance, Header/Footer shell
│   ├── page.tsx                   # Single homepage route (/)
│   ├── globals.css                # Tailwind CSS 4 import, tokens, layouts and motion
│   ├── favicon.ico
│   └── icon.png
├── components/
│   ├── hero/HeroMotion.tsx        # One-time GSAP reveal scoped to Hero
│   ├── layout/Header.tsx          # Responsive capsule, navigation and active section
│   ├── layout/Footer.tsx          # Full wordmark, links and contact information
│   ├── loading/EntranceExperience.tsx # Full-page photographic entrance overlay
│   ├── sections/                  # Hero, About, Journey, Expertise, Infrastructure,
│   │                              # Why Choose, Gallery, News, Contact/Enquiry
│   └── ui/SectionHeading.tsx      # Shared heading primitive
├── data/
│   ├── navigation.ts              # Primary and More navigation items
│   └── siteContent.ts              # Typed brand, section, and contact content
└── lib/constants.ts                # Section IDs and metadata constants

public/assets/
├── brand/                          # logo.png and logo-mark.png
├── people/                         # SP_Chidanand.jpg
├── reference-video/                # Reference source videos; not used as backgrounds
├── IMAGE_SOURCES.md                # Known image attribution/license records and gaps
└── *.webp                          # Homepage illustrative photography
```

There are no project-detail route files in the current `src/app` tree. `page.tsx` composes a single homepage in this order: Hero, About Us, Our Journey, Our Expertise, Infrastructure, Why Choose, Gallery, News & Updates, Contact & Enquiry. Featured Projects is intentionally omitted.

## Responsibilities and rendering

- `layout.tsx` is the shared root App Router layout. It loads `globals.css`, includes `EntranceExperience`, then Header, page children, and Footer. The `entrance-pending` class is server-rendered on `<html>` to lock scroll at initial page render.
- The Hero and content sections are primarily server-rendered components. Interactive Header, Entrance, HeroMotion, and ContactEnquiry components use client-side React where needed.
- `siteContent.ts` centralizes current visible copy and `navigation.ts` centralizes anchor destinations. Existing content is not independently validated against the client PDF in this checkout because the PDF is absent.
- Static image paths are served from `public/assets/`; Next `Image` is used for local visual assets. Hero township image source provenance is not listed yet.
- CSS variables and shared layout classes live in `globals.css`; Tailwind CSS 4 is imported at the top of that file.

## Hero and animation boundaries

- `Hero.tsx` renders approved headline/supporting copy and About Spoorthy/Enquire Now anchor links over `/assets/hero-township-unsplash.webp` with a dark gradient.
- The local photo is also used as the entrance backdrop. It is not established by repository evidence as an actual Spoorthy project; preserve illustrative status unless the client confirms otherwise.
- `HeroMotion.tsx` uses installed GSAP for a one-time reveal of image treatment, copy, actions, and footer. `prefers-reduced-motion` skips this reveal. No ScrollTrigger plugin is imported.
- `EntranceExperience.tsx` uses CSS keyframes for the photo zoom, official emblem reveal, three gold orbital groups and points, staggered brand text, and progress fill/streak. React handles Skip, scroll lock, reduced-motion timing, and overlay removal. It is rendered on full page loads from the root layout, not gated by visit storage.
- Do not add video backgrounds, Three.js/WebGL, audio, or an additional animation package without a new approved scope.

## Data, identity, and integration status

- `src/data/siteContent.ts` holds the business claims and contact information rendered in the site. These values must be cross-checked with the missing `SPOORTHY WEBSITE CONTENT.pdf` before final release.
- `logo-mark.png` is the circular emblem used in the Header and entrance. `logo.png` is the complete wordmark used in Footer. `src/app/favicon.ico` and `src/app/icon.png` are app icon assets.
- Contact details render as `mailto:` and `tel:` links. The enquiry form has no backend; submit only shows a frontend notice.
- Gallery and News sections are informational placeholders, not live CMS feeds. Gallery currently contains one conceptual image and category cards; News contains topic placeholders.
- No deployment target, environment configuration, API route, analytics integration, or CMS is present/verified.

## Installed project configuration

- Next.js 16.4.6 with App Router, React 19.3.0, TypeScript, Tailwind CSS 4.3.3, and GSAP 3.15.1 are installed.
- `next.config.ts` has `cacheComponents: true`, `partialPrefetching: true`, and a Turbopack CSS loader rule for Tailwind.
- `package.json` scripts are `dev: next dev`, `build: next build`, `start: next start`, and `lint: eslint`.
- `tsconfig.json` enables strict TypeScript and maps `@/*` to `./src/*`.
- Deployment is unconfigured. Do not infer Vercel or any other host from the stock Next.js template or package files.
