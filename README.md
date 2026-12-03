# TRY — Virtual Try-On Prototype (`try-vto`)

> Independent educational AI Product Management portfolio prototype. **Not affiliated with or endorsed by any retailer or brand.**

TRY explores adding a **TRY ON ME** virtual try-on flow inside a typical mobile fashion e-commerce journey:

`Product Listing → Product Details → TRY ON ME → Photo Selection → Simulated Generation → Before/After Result → Size Selection → Shopping Bag`

## Important Prototype Disclosures

- **Simulated prototype:** No real AI inference runs. All try-on previews are pre-prepared static synthetic `.webp` asset pairs (`3500ms` simulated processing; `2000ms` simulated failure when toggled in Demo Controls).
- **Zero personal photo collection:** The prototype does not open a camera or system file picker, does not read user files, and does not upload or store photos. Selecting "Upload my photo (Simulated)" opens an informational dialog and continues with the predefined synthetic sample model.
- **No fit or size prediction:** TRY never recommends a size or claims to verify physical fit, fabric drape, or colour accuracy.
- **See the look, not the fit (v1.1):** A 4-person test found all 4 testers read the preview as a fit guarantee. The result screen now leads with a "See the look, not the fit" notice above the slider, ties fit guidance to the Select Size button, and repeats the message on the photo screen and size sheet. The change has not been re-tested with users yet.
- **No external runtime services:** No backend, database, authentication, analytics, checkout, or payment processing. All session state lives in memory only; refreshing resets the session.
- **Unvalidated hypothesis:** Personalised garment visualisation may improve purchase confidence. This prototype does not measure, validate, or prove this hypothesis.

## Implemented Scope (Through Milestone M5)

- **Product Listing (`/`):** 2-column men's shirts catalogue with 5 synthetic products (`MORROW WEAVE` interactive; 4 demo-only cards with non-intrusive toast feedback), filter chips, and bottom Sort/Category/Filters bar.
- **Product Details (`/product/:productId`):** Swipeable 3-image gallery (`gallery-01.webp`–`gallery-03.webp`), floating `TRY ON ME` pill bottom-right of the photo, ₹380 / MRP ₹999 / computed 62% off price block, demo offers, colour picker, size availability (`S`–`XL` available, `XXL` out of stock), privacy-safe delivery details, product specs, static reference ratings/opinions, and sticky `Add To Bag` bar.
- **Virtual Try-On Flow (`/try/photo`, `/try/generating`, `/try/result`):** Photo selection with live-feature guidelines, simulated upload dialog, consent checkbox gating, cancellable simulated generation with Demo Controls failure/retry support, and an interactive Before/After comparison slider (`mouse`, `touch`, `keyboard`, and `Before` / `50 / 50` / `After` presets).
- **Size Selection & Shopping Bag (`SizeSheet` + `/bag`):** Accessible `<dialog>` size sheet shared across PDP and TRY Result, rapid double-tap protection (`600ms`), intentional re-add quantity increment, `+`/`−` quantity stepper (`[1..10]`), item removal, subtotal/savings summary, live header bag badge, and empty bag state.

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
| `npm run format:check` | Check Prettier code formatting |
| `npm test` | Run Vitest unit, integration, route-guard, and privacy-guard tests |
| `npm run preview` | Preview the production build locally |

## Folder Structure

```text
try-vto/
├─ public/             # favicon.svg, og-image.jpg (link preview), robots.txt (blocks search engines, allows link-preview bots)
├─ references/         # Local-only reference screenshots (git-ignored)
├─ src/
│  ├─ assets/          # Synthetic static .webp assets (catalogue, product, tryon)
│  ├─ components/      # bag/, catalogue/, icons/, layout/, pdp/, size/, tryon/, ui/
│  ├─ data/            # copy.ts, products.ts, catalogue.ts, sizes.ts, tryonAssets.ts
│  ├─ hooks/           # useFocusOnMount.ts, useReducedMotion.ts, useSimulatedGeneration.ts
│  ├─ lib/             # constants.ts, routes.ts, format.ts
│  ├─ screens/         # ListingScreen, ProductScreen, PhotoSelectScreen, GeneratingScreen, ResultScreen, BagScreen, NotFoundScreen
│  ├─ state/           # AppProvider.tsx, reducer.ts, actions.ts, selectors.ts
│  ├─ styles/          # reset.css, tokens.css, base.css
│  └─ types/           # models.ts
├─ tests/              # Unit, route-guard, flow, regression, and privacy-guard tests
├─ QA_REPORT.md        # Milestone M5 QA, accessibility, and release readiness report
├─ TECH_SPEC.md        # Technical specification (v1.1)
└─ vercel.json         # SPA rewrite and security headers
```

## Synthetic Asset Provenance

All imagery under `src/assets/` (`catalogue/shirt-01.webp`–`shirt-05.webp`, `product/morrow-brown-shirt/gallery-01.webp`–`gallery-03.webp`, and `tryon/sample-model-01/{before,after-morrow-brown,thumb}.webp`) consists of wholly synthetic `.webp` visuals created for this educational portfolio prototype with no real-person likeness and no EXIF metadata. Original reference screenshots are stored solely in local `references/` and excluded via `.gitignore`.

## Live Demo

Deployment URL: https://try-vto.vercel.app
