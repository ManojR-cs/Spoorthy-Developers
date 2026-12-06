# Design Direction — Spoorthy Developers

## Visual Identity

**Premium, cinematic, modern** — a high-trust real estate development experience tailored to Karnataka/Indian residential plotted developments.

### Colour Palette

- **Dark Navy** — primary background and structural surface tone, conveying depth, stability, and prestige
- **White & Warm Ivory** — clean contrast surfaces and readable editorial backgrounds/text
- **Restrained Metallic Gold** — accent colour for highlights, rules, badges, and prestige elements (used sparingly)
- **Supporting Neutrals** — muted slate and soft borders for hierarchy and legibility

### Typography

- **Display / Headings:** Elegant serif display typography (`Georgia`, `"Times New Roman"`, `"Playfair Display"`-style editorial serif stack) for authority and heritage
- **Body / UI:** Clean, modern sans-serif typography (`system-ui`, `-apple-system`, `"Segoe UI"`, sans-serif) for crisp readability
- **Loading Strategy:** Reliable system font stacks with zero external network requests (avoiding `next/font/google` due to prior Turbopack resolution failures)

## Visual Subject Matter

### Primary Focus: Plotted Layouts and Townships

- Realistic Karnataka/Indian residential plotted-development environment
- Organised layouts, 40 ft main roads, landscaped parks, infrastructure, and community living
- Authentic brand assets (`public/assets/brand/logo-mark.png`, `logo.png`, `public/assets/people/SP_Chidanand.jpg`)

### Explicitly Excluded

- **No apartment-focused visual concepts** — the brand is built around plotted residential communities, not vertical living
- **No audio** anywhere on the website
- **No fabricated project photography** — Featured Projects remain hidden until genuine photos and layout plans are provided

## Navigation & Scroll Behaviour

- **Floating Header:** A near-full-width, genuinely capsule-shaped navigation surface near the viewport top, using translucent glass, backdrop blur, a subtle section-adaptive border, and restrained shadow over Hero and scrolled content
- **Link Hierarchy:** Important navigation links visible directly; remaining links grouped inside an accessible **More** dropdown
- **Desktop:** Cropped circular S emblem, primary links, **More** dropdown, and **Enquire Now** CTA are integrated in the full-width capsule
- **Mobile:** Compact S-emblem-and-menu capsule with a touch-friendly glass panel directly below it; selecting a destination closes the menu
- **Adaptive Contrast:** Light-text dark glass over dark sections and dark-text light glass over light sections; active links use restrained gold emphasis
- **Enquire Now CTA:** Present in the desktop capsule and mobile panel, scrolling smoothly to the Contact & Enquiry section
- **Smooth Scrolling:** Enabled between homepage sections with clear active section indication
- **Section Anchors:** A single responsive scroll margin keeps direct hash URLs and navigation targets below the floating capsule

## Responsive Design Philosophy

Both desktop and mobile must receive **equally ambitious, carefully designed experiences**.

- **Desktop:** Expansive editorial grids, multi-column layouts, refined hover states, and balanced dark/ivory contrast
- **Mobile:** Purpose-built responsive layouts, polished mobile navigation drawer/menu, touch-friendly targets, and clean vertical rhythm

## Homepage Direction & Phasing

### Phase 1 (Current — Foundation)

- Polished design system, responsive Header/Footer, and structured homepage sections based on `SPOORTHY WEBSITE CONTENT.pdf`:
  - Editorial Hero using approved content, a GSAP entrance reveal, and a local illustrative township aerial (asset provenance still needs confirmation)
  - About Us (official story, vision, mission, core values, **four company statistics integrated**, and **S. P. Chidanand photograph**)
  - Our Journey
  - Our Expertise
  - Infrastructure & Amenities
  - Why Choose Spoorthy Developers
  - Gallery (intentional framework ready for genuine photography)
  - News & Updates (intentional framework ready for verified announcements)
  - Contact & Enquiry (official Tumakuru address, email, phones, and enquiry UI)
- **Featured Projects** hidden completely until genuine project assets arrive

### Current Hero and Entrance Direction

- The Hero uses approved company copy over a full-bleed local township photo with a dark navy gradient, editorial serif display type, ivory text, restrained gold accents, and a coordinated one-time GSAP reveal.
- The current township image is at `public/assets/hero-township-unsplash.webp`. The filename does not prove source or license; it is not verified as a Spoorthy project. Confirm provenance and label/disclose conceptual status appropriately before launch.
- A full-page CSS-led entrance is active on each full page load. It uses the same photo, the official circular S emblem, gold SVG orbits/points, staggered brand text, a progress line, Skip Intro, and reduced-motion handling. It is not a video or 3D scene.
- Do not substitute unverified imagery as completed project photography. The image source documentation is `public/assets/IMAGE_SOURCES.md`.
- Company statistics remain integrated within About Us; do not add a standalone statistics strip beneath the Hero.
