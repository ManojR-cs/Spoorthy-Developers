# Spoorthy Developers — Project Context

This is the central project reference for new AI assistants and human contributors. It records client direction, available content, source status, and implementation as it appears in the current repository. **Source code is the authority for what is implemented; this document is not a substitute for checking the source.**

## 1. Project overview

- **Client/business:** Spoorthy Developers, a real-estate development business led by proprietor S. P. Chidanand.
- **Positioning:** Real Estate, Development and Infrastructure, with a focus on residential plotted layouts and planned townships rather than apartment towers.
- **Website purpose:** Establish brand credibility and generate enquiries from prospective plot buyers and families.
- **Audience/geography:** Individual plot buyers and families, especially in Tumakuru and surrounding Karnataka.
- **Brand tagline in code and existing project records:** “Able • Dependable • Trustable”.
- **Current implementation:** A single Next.js App Router homepage at `/`; separate project pages, a CMS, and deployment configuration are not present.

## 2. Client requirements and content status

### Business content currently represented

`src/data/siteContent.ts` contains the content used by the homepage. The client-approved content authority is `docs/reference/SPOORTHY WEBSITE CONTENT.pdf`. That exact file is **not yet present in the checkout at the time of this documentation adjustment**; the client has said it will be placed there. Until it is available and read, the following details are recorded in the current code and prior project documentation but have not been independently verified against the PDF:

- Proprietor: S. P. Chidanand.
- Established in the early 1990s; the current site uses “35+ years” / “over three decades”.
- Statistics currently shown in About Us: 35+ years, 90+ projects, 650+ acres, and 8,000+ customers.
- Office: 2nd Cross, C.B. Extension, Behind Chennanjappa Hostel, Upparahalli, Tumakuru – 572102, Karnataka.
- Email: spoorthydevelopers@gmail.com.
- Phones: 9980336867, 9845261558, 9036123452.
- Tagline and positioning as stated above.

**Required before editing client-facing content:** Read `docs/reference/SPOORTHY WEBSITE CONTENT.pdf` first, then cross-check every factual claim, statistic, leadership detail, milestone, and contact item against it. Treat that PDF as the authoritative client-content source over older website copy or conflicting drafts. If the file is not present or accessible, do not change client-facing content; ask for it. Do not fill gaps by inference.

### Content rules and deliberately deferred items

- Treat `docs/reference/SPOORTHY WEBSITE CONTENT.pdf` as the authority over old website copy and conflicting drafts. Read it before making any client-facing content changes; if unavailable, leave content unchanged and request access.
- Do not invent project names/details, prices, plot counts, availability, approvals/RERA numbers, testimonials, customer outcomes, or announcements.
- Featured Projects and project detail pages are intentionally absent until genuine project material and verified details are supplied.
- Genuine project photos, layout plans, entrance imagery, amenities, and progress media remain client inputs. Current stock/conceptual visuals must not be described as completed Spoorthy projects.
- The enquiry form is a front-end interaction only; its submit handler shows a notice that no delivery backend is connected.
- Legal/privacy disclosures and regulatory details require client input.

## 3. Design direction

- **Approved direction:** Premium, cinematic, realistic residential-development imagery with an editorial layout and navy, ivory, and restrained gold accents.
- **Subject matter:** Indian/Karnataka plotted townships, organized roads and plots, green space, low-rise homes, and infrastructure. Avoid apartment-led, cartoon-like, futuristic, or foreign-looking imagery.
- **Palette in `src/app/globals.css`:** navy (`#060d1b` and related shades), ivory (`#fcfaf5`, `#f6f1e6`, `#e9e0cc`), gold (`#e5c97b`, `#cfa84a`, `#a88228`), plus ink neutrals.
- **Typography in CSS:** system sans-serif for body/UI; editorial serif stack beginning `Iowan Old Style`, `Palatino Linotype`, `Book Antiqua`, `Georgia`, and `Times New Roman`. No remote Google font is configured.
- **Hero copy/buttons:** The headline is “Residential Plotted Layouts & Planned Townships”. Supporting copy is held in `HERO_CONTENT` in `src/data/siteContent.ts`. The links are “About Spoorthy” (`#about`) and “Enquire Now” (`#contact`). Do not change approved content without checking its source.
- **Navigation:** Floating translucent capsule, emblem mark, primary Home/About/Expertise/Infrastructure/Contact links, secondary links in “More”, and an Enquire Now CTA. Mobile uses a compact emblem/menu and touch-friendly panel. Active link tracking is in `Header.tsx`.
- **Footer/logo:** Footer uses the full wordmark; navbar and entrance use the circular mark. Keep original logo assets and proportions.
- **Image rules:** Distinct local images are used for About Us, Our Journey, Our Expertise, Infrastructure, and Why Choose. Those five are documented in `public/assets/IMAGE_SOURCES.md` as illustrative and not verified Spoorthy projects. The hero/entrance image and Gallery image have missing source/licensing records; see that file. Never imply conceptual imagery is an actual project.
- Keep image text/badges off the photographic layer. Preserve meaningful headings and accessible alt text.
- Responsive and reduced-motion support are expected. Do not claim accessibility/performance audit completion without evidence.

## 4. Technical architecture

Versions below are read from `package.json`, `package-lock.json`, and installed package metadata in this checkout:

- Next.js `16.4.6` (App Router), React and React DOM `19.3.0`, TypeScript `^5`, Tailwind CSS `4.3.3`, GSAP `^3.15.1`, ESLint `^9` with `eslint-config-next` `16.4.6`.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`, and configures Tailwind CSS through the Turbopack CSS loader.
- The root App Router files are under `src/app/`. `src/app/layout.tsx` loads the global stylesheet and wraps the page with `EntranceExperience`, `Header`, and `Footer`; `src/app/page.tsx` composes the homepage sections.
- Reusable site content and navigation are in `src/data/`; section IDs and metadata constants are in `src/lib/constants.ts`.
- Static files are in `public/assets/`, served from `/assets/...`. Preserve source references in `public/assets/IMAGE_SOURCES.md` when provenance is known.
- GSAP is used by `src/components/hero/HeroMotion.tsx` for the homepage hero entrance reveal. The entrance/loading experience is CSS animated with React timing/skip handling; it does not use GSAP, video, Three.js, or an extra animation package.
- No deployment provider, production domain, CI workflow, or hosting configuration is verified in the repository.

### Current project commands (`package.json`)

```powershell
npm run dev
npm run lint
npm run build
npm run start   # after a successful build
```

The previous implementation session reported a successful `npm run lint -- src` and `npm run build -- --webpack`. The normal package scripts remain as listed above; use the locally installed Next.js 16.4.6 documentation when working with Next APIs. `AGENTS.md` requires reading relevant `node_modules/next/dist/docs/` guides before changing Next code.

## 5. Implementation status from source inspection

| Area | Status | Evidence / limits |
|---|---|---|
| Homepage sections | Implemented | `src/app/page.tsx` renders Hero, About, Journey, Expertise, Infrastructure, Why Choose, Gallery, News, Contact. |
| Hero | Implemented | Approved copy/anchors, local township image, GSAP reveal in `HeroMotion.tsx`. Image provenance/client project status is unknown; do not claim it depicts Spoorthy work. |
| Navbar | Implemented | `Header.tsx`; responsive menu, primary/More links, section tracking, CTA. No fresh cross-browser audit was performed in this documentation task. |
| Footer | Implemented | `Footer.tsx`; full logo, positioning/tagline, navigation and contact details. |
| Section imagery | Implemented, provenance partly incomplete | Five distinct section images are source-listed; Gallery has a separate conceptual home image; hero asset source is not documented. |
| Logo/favicon | Implemented | `logo-mark.png` used as circular navbar/intro mark; `logo.png` used in the footer; `src/app/favicon.ico` and `src/app/icon.png` exist. Inspect actual rendering before editing. |
| Entrance/loading | Implemented | Details in section 6. Latest session reported production browser verification; this audit did not rerun those checks. |
| Responsive layout | Implemented in source | Responsive breakpoints/menu are present. Latest reported entrance check at 390 × 844 found no horizontal overflow; this audit did not rerun it. |
| Gallery / News | Framework/content placeholders | No verified project gallery or announcement feed is connected. Gallery image is conceptual. |
| Enquiry form | UI only / backend pending | Current submit handler displays a static notice; no email/API/CRM delivery integration. |
| Project pages / Featured Projects | Intentionally deferred | Not rendered in homepage source; needs genuine project assets and verified details. |
| SEO / deployment | Partial / pending | Metadata exists in `src/lib/constants.ts`; domain, hosting, sitemap/OG production assets and launch setup are not verified. |

## 6. Latest entrance experience

- **Component:** `src/components/loading/EntranceExperience.tsx`.
- **Styles:** entrance-specific rules and keyframes in `src/app/globals.css`.
- **Background:** `public/assets/hero-township-unsplash.webp`, also used by the homepage hero. It is local, loaded with priority, and covered by a navy gradient. Its filename does not establish origin or licensing; provenance is currently unknown.
- **Brand emblem:** `public/assets/brand/logo-mark.png`, used without redraw or recolouring.
- Three gold SVG orbit groups draw and rotate at different rates; gold points travel with their orbit groups and pulse.
- Brand name and “Able • Dependable • Trustable” reveal with staggered CSS animation. The gold progress line fills with a moving light streak.
- Skip Intro immediately removes the overlay and the root scroll lock.
- It is included in the root layout, so it starts on a full document load/refresh; it does not depend on a first-visit storage check.
- Reduced-motion CSS presents static branding and the component uses a shorter 700 ms exit duration.
- The overlay locks body scrolling while present; CSS/keyframes provide the visual sequence, and React animation-end/timer handling removes the overlay. If JavaScript does not hydrate, CSS still renders the server HTML and dismisses the overlay on its finite animation. This fail-safe is inferred from current source; it was not independently fault-injected.
- Responsive CSS has a mobile breakpoint. The most recent implementation session reported a production browser render, Skip Intro, refresh replay, reduced-motion, and 390 × 844 viewport without horizontal overflow. **That report is from the previous implementation session, not a test rerun during this documentation audit.**

## 7. Decisions and rejected approaches

- Plotted layouts and planned townships are the core offering; do not reposition the brand around apartment towers.
- Premium cinematic photographic/editorial visual direction; navy/ivory/gold palette.
- A local photo background is used for the Hero and entrance. Until client/source records establish otherwise, treat it as illustrative, not a verified project photograph.
- The full-page entrance on every page load is the latest requested behaviour; it is a short CSS-led photo/emblem reveal with Skip Intro and reduced-motion handling.
- Do not restore the retired procedural Three.js environment, WebGL experience, or video hero/intro. No audio.
- Do not show Featured Projects or fabricate portfolio materials; wait for genuine photographs/plans and verified project details.
- Company statistics stay within About Us, not in a standalone statistics strip.
- Avoid remote Google font loading; current CSS uses local system fallbacks.
- The old Three.js, WebGL, first-visit-only intro, and “no image/no intro” directions are historical and superseded by current source and the latest client direction.

## 8. Pending work and next steps

1. Read `docs/reference/SPOORTHY WEBSITE CONTENT.pdf` once placed in the repository and cross-check the live company statistics, leadership text, and contact details. The file is not present at this audit point.
2. Record verifiable source URL, creator, license, and any client approval for `hero-township-unsplash.webp` and `gallery-home.webp`. Confirm whether the hero image is generic conceptual imagery or a Spoorthy project; disclose appropriately.
3. Obtain genuine project photography, approved plans, project names/details, RERA/regulatory information, testimonials with publication permission, and announcements before building project pages/Featured Projects or real gallery/news content.
4. Choose and implement an enquiry submission destination only after client confirmation (email/API/WhatsApp); current form does not deliver enquiries.
5. Obtain domain, hosting, analytics/privacy requirements, and any legal disclosures; finish SEO/deployment setup after those inputs.
6. Do a fresh rendered visual/accessibility/performance review across desktop and mobile before launch. Prior-session verification exists for the entrance only; no comprehensive launch QA is documented.

No further implementation is requested by this handover task.

## 9. Working rules for future AI assistants

- Ask one question at a time when clarification is needed; keep progressing on independent work.
- Do not make assumptions about client requirements. Distinguish approved facts, current code, proposals, and unknowns.
- Plan before implementing; make small, controlled changes and inspect relevant code first.
- Do not change unrelated sections. Preserve existing functionality and assets.
- Do not install libraries without explaining why and obtaining approval.
- Read relevant local Next.js docs under `node_modules/next/dist/docs/` before changing Next code.
- Test actual rendered behaviour, not only source or build output. Report what was actually tested.
- Report exact changed files, changes, tests/results, and remaining issues.
- Never invent content or claim a feature works without evidence.
- Never use destructive Git commands, overwrite user changes, or commit/push without explicit approval.
- Check `git status` before editing; the working tree was already dirty at this audit. Do not reset it.
