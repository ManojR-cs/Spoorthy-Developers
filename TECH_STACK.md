# Technology Stack — Spoorthy Developers

Versions are checked against `package.json` and `package-lock.json` in the repository. Use the installed Next.js 16.4.6 docs under `node_modules/next/dist/docs/` for framework-specific changes, as required by `AGENTS.md`.

## Installed dependencies

| Category | Package | Version in project manifest | Purpose in current source |
|---|---|---:|---|
| Framework | `next` | `16.4.6` | App Router, rendering, local image component |
| UI | `react`, `react-dom` | `19.3.0` | Components and client interactions |
| Language | `typescript` | `^5` | Strictly typed app code |
| Styling | `tailwindcss` | `4.3.3` | Utility CSS; custom tokens and keyframes in `src/app/globals.css` |
| Animation | `gsap` | `^3.15.1` | One-time Hero reveal in `HeroMotion.tsx` |
| Lint | `eslint` | `^9` | Source lint script |
| Next lint config | `eslint-config-next` | `16.4.6` | Next core-web-vitals and TypeScript lint rules |
| CSS integration | `@tailwindcss/turbopack` | `4.3.3` | Tailwind CSS loader configured in `next.config.ts` |

The entrance uses CSS animations and React only; it adds no animation dependency. Three.js and its types are not installed in the current manifest. Do not infer that removed packages or old prototypes remain part of the application.

## Scripts

From `package.json`:

```powershell
npm run dev
npm run lint
npm run build
npm run start
```

Run `start` only after a successful build. Previous implementation work reported passing `npm run lint -- src` and `npm run build -- --webpack`; this is historical evidence, not a verification performed by every later task. The handover documentation task itself changed no application code and ran no app checks.

## Configuration and conventions

- App Router and source files are in `src/app/` and `src/components/`.
- `next.config.ts` enables Cache Components and Partial Prefetching and configures Tailwind's Turbopack CSS loader. Confirm against local Next docs before changing these version-specific options.
- `tsconfig.json` uses strict mode and `@/*` → `./src/*`.
- Global styling and CSS custom properties are in `src/app/globals.css`.
- Static assets belong in `public/assets/`; source and license notes belong in `public/assets/IMAGE_SOURCES.md`.
- CSS system font stacks are used; no `next/font/google` import or remote font dependency is present.
- No hosting provider, deployment command, CI, analytics, backend service, environment secret, or production domain is verified here.
