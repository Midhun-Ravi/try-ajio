# TRY — Virtual Try-On Prototype (`try-ajio`)

> Independent educational AI Product Management portfolio prototype. **Not an official AJIO product.**

TRY explores adding a **TRY ON ME** virtual try-on flow inside an AJIO-style mobile shopping journey:

`Product Listing → Product Details → TRY ON ME → Photo Selection → Simulated Generation → Before/After Result → Size Selection → Shopping Bag`

## Important Prototype Disclosures

- **Simulated prototype:** No real AI inference runs. All try-on previews are pre-prepared static synthetic `.webp` asset pairs.
- **Zero personal photo collection:** The prototype does not open a camera or system file picker, does not read user files, and does not upload or store photos.
- **No external runtime services:** No backend, database, authentication, analytics, or payment processing. All session state lives in memory only.
- **Unvalidated hypothesis:** Personalised garment visualisation may improve purchase confidence. This prototype does not measure or prove this hypothesis.

## Current Milestone

**Milestone M1 — Application Scaffold & Foundational Architecture**

Implemented in M1:
- React 18 + Vite + TypeScript strict mode (`noImplicitAny`, `noUncheckedIndexedAccess`, etc.)
- ESLint (`typescript-eslint`, `react-hooks`, `jsx-a11y`) + Prettier + Vitest + Testing Library
- AJIO-inspired CSS design tokens (`src/styles/tokens.css`) and centered mobile-first shell (`max-width: 480px`)
- `AppProvider` (`Context` + pure `useReducer`) with all session actions and selectors
- Client-side routes and route guards (`react-router-dom`) + Vercel SPA rewrite & CSP headers (`vercel.json`)
- Accessible placeholder screens, persistent disclosure footer, and `AboutSheet` with Demo Controls

## Local Setup

Requirements: Node.js 20 LTS or later (tested on Node `v24.22.1`), npm.

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite local development server |
| `npm run build` | Type-check and build production bundle to `dist/` |
| `npm run typecheck` | Run `tsc --noEmit` in strict mode |
| `npm run lint` | Run ESLint across the codebase |
| `npm test` | Run Vitest unit, route-guard, and privacy-guard tests |
| `npm run preview` | Preview the production build locally |

## Folder Structure

```text
try-ajio/
├─ public/             # favicon.svg, robots.txt (Disallow: /)
├─ references/         # Local-only AJIO screenshots (git-ignored)
├─ src/
│  ├─ assets/          # Synthetic static .webp assets (catalogue, product, tryon)
│  ├─ components/      # layout/, ui/, icons/
│  ├─ data/            # copy.ts, products.ts, catalogue.ts, sizes.ts, tryonAssets.ts
│  ├─ hooks/           # useFocusOnMount.ts, useReducedMotion.ts
│  ├─ lib/             # constants.ts, routes.ts, format.ts
│  ├─ screens/         # Placeholder screens for M1
│  ├─ state/           # AppProvider.tsx, reducer.ts, actions.ts, selectors.ts
│  ├─ styles/          # reset.css, tokens.css, base.css
│  └─ types/           # models.ts
├─ tests/              # Unit, route guard, shell, and static privacy guard tests
├─ TECH_SPEC.md        # Approved v1.0 technical specification
└─ vercel.json         # SPA rewrite and security headers
```

## Synthetic Asset Provenance

Existing synthetic `.webp` assets under `src/assets/` (`shirt-01.webp`, `buda-brown-shirt/gallery-01.webp`, `sample-model-01/before.webp`, `after-buda-brown.webp`, `thumb.webp`) are wholly synthetic visuals generated for this portfolio prototype with no real-person likeness and no EXIF metadata. Additional catalogue (`shirt-02`–`shirt-10`) and PDP gallery (`gallery-02`–`gallery-05`) assets are pending for M2.

## Live Demo

Deployment URL: *Pending M6 release.*
