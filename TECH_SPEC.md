# TRY — Technical Specification (v1.1)

**Project / repo:** `try-vto` (originally `try-ajio`) · **Status:** Implemented through M5 (awaiting PO sign-off for M6 release) · **Implementer:** Google Antigravity · **Reviewer:** ChatGPT (Product Owner); Claude (independent technical review)

**Legend**
- **[C]** Confirmed requirement (from the approved brief).
- **[P]** Proposed technical decision (mine; needs your approval or veto).
- **[Q]** Open question that blocks or shapes implementation (see §20).

---

## 0. Decision register — proposed approvals pending final sign-off

| ID | Decision | Recommended decision |
|----|----------|-------------------------------|
| D1 | Screen 6 "Size selection" is a **bottom sheet on the PDP**, not a separate page. PDP size chips and the sheet share one `selectedSize` state. | Sheet |
| D2 | "Upload my photo" shows a **simulated, non-functional picker screen**. No `<input type="file">`, no file reads. It then continues with the sample photo. | Simulated picker |
| D3 | Result always shows the **sample model**, labelled "Sample model" and "Simulated". | Yes |
| D4 | One routing dependency: `react-router-dom`. No other runtime dependencies. | Yes |
| D5 | On desktop the app renders in a **centered phone-width shell** (max 480px). | Yes |
| D6 | Only the MORROW WEAVE product is tappable on the listing; other cards show a small "Demo only" toast. | Yes |
| D7 | Failure state is triggered by a **discreet "Demo controls" toggle** (not random). | Yes |
| D8 | Other colour swatches are displayed but non-interactive (only Brown has assets). | Yes |
| D9 | No analytics of any kind. | Yes |

---

## 1. Product overview

TRY is a high-fidelity, mobile-first **clickable prototype** of a "TRY ON ME" feature inside a typical mobile fashion e-commerce flow. [C]

- It is **not** a standalone try-on app, **not** real AI, and **not** affiliated with or endorsed by any retailer or brand. [C]
- Every try-on result is a **pre-prepared static asset pair**. The "processing" is a timed simulation and is always labelled as such. [C]
- Purpose: let a recruiter or reviewer experience the proposed journey and the product thinking behind it (consent, disclosure, failure handling, no auto size recommendation).
- Hypothesis (unvalidated, stated as such in the prototype's "About" sheet): personalised garment visualisation may improve purchase confidence. The prototype does not measure or prove anything. [C]
- Do not present any number from the 8-person survey as a finding. If research is referenced anywhere in the UI, it is only in the About sheet, with sample size and limitations. [P]

## 2. Functional requirements

Numbering is used by acceptance criteria in §16.

| ID | Requirement | Src |
|----|-------------|-----|
| FR-1 | Listing: two-column men's shirt catalogue in a typical e-commerce style; one tappable demo product. | C |
| FR-2 | PDP: gallery, brand, name, price, MRP, discount %, colour options, size chips, product info, ratings and reviews, sticky Add To Bag, floating TRY ON ME. | C |
| FR-3 | TRY ON ME sits near the bottom-right of the product photograph and does not cover key garment details (collar, buttons, pattern). | C |
| FR-4 | Photo selection screen: purpose, photo guidelines, "Use sample photo", "Upload my photo" (simulated, D2), simulated-prototype disclosure, consent checkbox. | C |
| FR-5 | Continue is disabled until a photo option is chosen **and** the acknowledgement "Visual try-on does not guarantee physical fit" is ticked. | C |
| FR-6 | Generation screen: simulated processing animation, auto-advance to result, Cancel at any time. | C |
| FR-7 | Simulated failure state with Retry, Choose another photo, and Cancel. | C |
| FR-8 | Result screen: before/after of the same sample person with an interactive comparison control; "Simulated" label; Choose another photo; CTA to size selection; fit/fabric/colour disclaimer. | C |
| FR-9 | Size selection: list of sizes, some unavailable and not selectable; no recommended size anywhere. | C |
| FR-10 | Add To Bag requires a valid (available) size. Without one, it opens the size sheet with an inline prompt. | C / P |
| FR-11 | Bag screen: confirms added item with product, colour, size, demo price; Continue Shopping returns to the listing. No payment. | C |
| FR-12 | Persistent discreet disclosure: "Independent educational concept. Not affiliated with or endorsed by any retailer or brand." | C |
| FR-13 | Back button and browser Back behave sensibly on every screen (see §6). | P |
| FR-14 | Demo controls (discreet, in the About/Disclosure sheet): "Simulate failure on next try-on", "Reset demo". | P |

## 3. Non-functional requirements

| ID | Requirement | Src |
|----|-------------|-----|
| NFR-1 | Stack: React, Vite, TypeScript (strict), plain CSS. Deploy on Vercel, source on GitHub. | C |
| NFR-2 | ₹0 additional spend. No paid APIs, backend, DB, auth, cloud storage, scraping, live retailer API calls, payments. | C |
| NFR-3 | No external runtime services; same-origin static assets are allowed. Offline operation is not guaranteed. | P |
| NFR-4 | Mobile-first. Supported widths 320 to 1440px. No horizontal scroll at any width. | C |
| NFR-5 | Performance targets (proposed): LCP under 2.5s on a mid-range phone over 4G; initial JS under 150 KB gzipped; each image 200 KB or less (WebP). | P |
| NFR-6 | Accessibility: WCAG 2.2 AA as the target for the prototype (see §14). | P |
| NFR-7 | No persistence of any user input beyond the in-memory session. A refresh resets the demo. | P |
| NFR-8 | Runtime dependencies: `react`, `react-dom`, `react-router-dom` only. Dev dependencies listed in §4. | P |
| NFR-9 | `noindex` meta and `robots.txt` disallow, so the prototype is not indexed by search engines. | P |

## 4. Technical architecture [P]

- **SPA**, client-side only. Vite + React 18 + TypeScript strict mode.
- **Routing:** `react-router-dom` (`BrowserRouter`) with a Vercel SPA rewrite. Reason: real URLs, working browser/hardware Back button, and linkable screens for review. Hand-rolled screen-state switching would break Back on mobile and cost more to get right than one dependency.
- **State:** `React Context` + `useReducer` in a single `AppProvider`. No Redux/Zustand.
- **Styling:** plain CSS with design tokens as CSS custom properties (`tokens.css`), one CSS file per component or screen (co-located), BEM-style class names. No CSS framework, no CSS-in-JS.
- **Data:** typed static modules in `src/data/`. No fetch, no JSON loading at runtime.
- **Images:** local `.webp` files in `src/assets/`, imported so Vite hashes them. Explicit `width`/`height` on every `<img>` to prevent layout shift.
- **Comparison slider:** custom component using a visually-hidden-but-focusable `<input type="range">` layered over two stacked images with `clip-path`. No library.
- **Modals/sheets:** native `<dialog>` for the size sheet, About sheet and upload-simulation sheet where feasible, for built-in focus trapping and Esc handling.
- **Dev dependencies:** `vite`, `@vitejs/plugin-react`, `typescript`, `eslint` (+ `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`), `prettier`, `vitest`, `@testing-library/react`, `@testing-library/user-event`, `jsdom`. Anything beyond this requires approval.
- **Not used:** Tailwind, UI kits, animation libraries, icon packs (use inline SVG), image-compare libraries, state libraries, form libraries.

## 5. Recommended folder structure [P]

```
try-vto/
├─ public/
│  ├─ favicon.svg
│  └─ robots.txt
├─ references/                 # LOCAL ONLY, git-ignored (original reference screenshots)
├─ src/
│  ├─ assets/
│  │  ├─ catalogue/            # shirt-01.webp ... shirt-10.webp
│  │  ├─ product/morrow-brown-shirt/   # gallery-01.webp ... gallery-05.webp
│  │  ├─ tryon/sample-model-01/      # before.webp, after-morrow-brown.webp, thumb.webp
│  │  └─ icons/                # inline-SVG React components live in components/icons
│  ├─ components/
│  │  ├─ layout/               # AppShell, TopBar, DisclosureFooter, BottomNav
│  │  ├─ ui/                   # Button, Chip, Toast, Sheet, Checkbox, Spinner
│  │  ├─ icons/
│  │  ├─ catalogue/            # ProductCard, FilterBar
│  │  ├─ pdp/                  # Gallery, TryOnFab, PriceBlock, ColourPicker, SizeChips,
│  │  │                        # ProductInfo, RatingsSummary, StickyBagBar
│  │  ├─ tryon/                # PhotoGuidelines, PhotoOptionCard, ConsentCheckbox,
│  │  │                        # ProcessingView, FailureView, CompareSlider,
│  │  │                        # SimulatedBadge, UploadSimulationSheet
│  │  ├─ size/                 # SizeSheet
│  │  └─ bag/                  # BagItemCard, BagConfirmation
│  ├─ screens/                 # ListingScreen, ProductScreen, PhotoSelectScreen,
│  │                           # GeneratingScreen, ResultScreen, BagScreen, NotFoundScreen
│  ├─ state/                   # AppProvider.tsx, reducer.ts, actions.ts, selectors.ts
│  ├─ data/                    # products.ts, catalogue.ts, sizes.ts, tryonAssets.ts, copy.ts
│  ├─ hooks/                   # useSimulatedGeneration.ts, useFocusOnMount.ts, useReducedMotion.ts
│  ├─ lib/                     # format.ts (INR, discount), routes.ts, constants.ts
│  ├─ styles/                  # tokens.css, base.css, reset.css
│  ├─ types/                   # models.ts
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ router.tsx
├─ tests/                      # reducer, selectors, format, key component tests
├─ .gitignore                  # includes /references
├─ .prettierrc
├─ eslint.config.js
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vercel.json
├─ README.md
└─ TECH_SPEC.md
```

All user-visible strings live in `data/copy.ts` so disclosure wording is reviewable in one place.

## 6. Route and navigation structure [P]

| Route | Screen | Guard |
|-------|--------|-------|
| `/` | Listing | none |
| `/product/:productId` | PDP (size sheet opens on top as a `<dialog>`, not a route) | unknown id → NotFound |
| `/try/photo` | Photo selection | selected product must exist; otherwise redirect to listing |
| `/try/generating` | Generation (processing / failed) | requires photo chosen **and** consent; else redirect to `/try/photo` if product exists, otherwise listing |
| `/try/result` | Result | requires `status === 'success'`; else redirect to valid PDP if product exists, otherwise listing |
| `/bag` | Bag | if bag empty, show empty state |
| `*` | NotFound | link back to `/` |

Navigation rules:
- PDP → TRY ON ME → `/try/photo` (push).
- `/try/photo` → Continue → `/try/generating` (push).
- `/try/generating` → success → `/try/result` using **`replace`**, so Back from the result does not return to the processing screen.
- Cancel on generating → return to the existing photo history entry (back); reset status to idle and clear timer. If no valid prior entry exists, replace with photo route.
- Failure → Retry stays on `/try/generating`; Choose another photo → `/try/photo`.
- Result → Continue to size selection → return to the existing PDP history entry (back two entries in the normal flow), open size sheet via shared state; use replace fallback for invalid history. Preserve selected size.
- Add to Bag success → `/bag` (push). Continue Shopping → `/` (replace) and keep the bag in memory.
- Route changes reset scroll to top and move focus to the screen `<h1>` (see §14).

## 7. Component hierarchy [P]

```
<App>
 └─ <AppProvider>
     └─ <BrowserRouter>
         └─ <AppShell>                    (max-width 480px, centered on desktop)
             ├─ <TopBar />                (per-screen variant)
             ├─ <Outlet />                (screens below)
             ├─ <DisclosureFooter />      (discreet; opens AboutSheet)
             └─ <AboutSheet />            (disclosure, hypothesis note, demo controls)

ListingScreen → FilterBar, ProductCard[] (grid), Toast
ProductScreen → Gallery(+TryOnFab), BrandTitle, PriceBlock, ColourPicker,
                SizeChips, ProductInfo, RatingsSummary, StickyBagBar, SizeSheet
PhotoSelectScreen → PurposeBlock, PhotoGuidelines, PhotoOptionCard x2,
                    UploadSimulationSheet, SimulationNotice, ConsentCheckbox, Button
GeneratingScreen → ProcessingView | FailureView
ResultScreen → SimulatedBadge, CompareSlider, DisclaimerBlock,
               Button (Choose another photo), Button (Continue to size selection)
BagScreen → BagConfirmation, BagItemCard, Button (Continue shopping)
```

## 8. TypeScript data models [P]

```ts
// src/types/models.ts
export type SizeLabel = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductImage {
  id: string;
  src: string;            // imported asset URL
  alt: string;
  width: number;
  height: number;
}

export interface ColourOption {
  id: string;             // 'brown'
  label: string;          // 'Brown'
  hex: string;            // swatch only
  interactive: boolean;   // false for non-demo colours (D8)
}

export interface SizeOption {
  label: SizeLabel;
  available: boolean;
  // deliberately NO "recommended" field: the app never recommends a size
}

export interface ProductInfoRow { label: string; value: string }

export interface RatingsSummary {
  average: number;        // static demo data
  count: number;
  isDemoData: true;       // literal type forces explicit marking
}

export interface Product {
  id: string;             // 'morrow-brown-shirt'
  brand: string;          // 'MORROW WEAVE'
  name: string;           // 'Men Regular Fit Shirt with Spread Collar'
  colourId: string;
  colours: ColourOption[];
  priceInr: number;       // 380 (static demo)
  mrpInr: number;         // 999 (reference)
  images: ProductImage[];
  sizes: SizeOption[];
  info: ProductInfoRow[];
  ratings: RatingsSummary;
  tryOnAssetId: string | null;
}

export interface CatalogueItem {
  id: string;
  brand: string;
  name: string;
  priceInr: number;
  mrpInr: number;
  image: ProductImage;
  isDemoProduct: boolean; // true only for MORROW
}

export interface TryOnAsset {
  id: string;             // 'sample-model-01__morrow-brown'
  modelLabel: string;     // 'Sample model'
  before: ProductImage;
  after: ProductImage;
  thumb: ProductImage;
  garmentProductId: string;
}

export type TryOnStatus = 'idle' | 'processing' | 'success' | 'failed' | 'cancelled';
export type PhotoSource = 'sample' | 'upload-simulated';

export interface TryOnState {
  photoSource: PhotoSource | null;
  consentAcknowledged: boolean;
  status: TryOnStatus;
  attempt: number;        // increments on each run
}

export interface BagItem {
  productId: string;
  colourId: string;
  size: SizeLabel;
  priceInr: number;
  mrpInr: number;
  addedAt: number;        // timestamp supplied by action creator; in-memory only
}

export interface AppState {
  selectedProductId: string | null;
  selectedColourId: string | null;
  selectedSize: SizeLabel | null;
  sizeSheetOpen: boolean;
  sizeError: boolean;     // shows inline prompt when Add To Bag pressed with no size
  tryOn: TryOnState;
  demo: { simulateFailureNextRun: boolean };
  bag: BagItem[];
}
```

## 9. Application state management [P]

Single reducer; all transitions are pure and unit-tested.

| Action | Effect |
|--------|--------|
| `SELECT_PRODUCT(id)` | set product + default colour, clear size, reset try-on |
| `SELECT_SIZE(size)` | only if size available; clears `sizeError` |
| `OPEN_SIZE_SHEET` / `CLOSE_SIZE_SHEET` | toggle |
| `ADD_TO_BAG_ATTEMPT(timestamp)` | if no size: `sizeError = true`, open sheet; else append `BagItem` |
| `CHOOSE_PHOTO(source)` | set `photoSource` |
| `SET_CONSENT(bool)` | set acknowledgement |
| `START_GENERATION` | `status = 'processing'`, `attempt += 1` |
| `GENERATION_SUCCEEDED` | `status = 'success'` |
| `GENERATION_FAILED` | `status = 'failed'`; consume `simulateFailureNextRun` |
| `CANCEL_GENERATION` | `status = 'cancelled'` then back to `idle` |
| `RESET_TRYON` | back to initial try-on state (used by Choose another photo) |
| `TOGGLE_SIMULATE_FAILURE` | demo control |
| `RESET_DEMO` | return everything to initial state |

Rules:
- **Selected size is never derived from try-on state.** No code path may read try-on state to set `selectedSize`. Add a unit test for this. [C]
- Consent and photo choice live **in memory only**: not in `localStorage`, `sessionStorage`, cookies, or URL. [P]
- Simulation timer (`useSimulatedGeneration`): `setTimeout` created in an effect, cleared on unmount, on Cancel and on route change, so there are no zombie timers or late navigations. Duration constant `GENERATION_MS = 3500` in `lib/constants.ts`.
- Failure flow: if `simulateFailureNextRun` is true, the run ends in `failed` after about 2000ms. The flag is consumed, so **Retry always succeeds** unless the toggle is re-enabled.
- When `prefers-reduced-motion` is set, the animation becomes a static indicator with changing text; the timing logic stays the same.

## 10. Static demonstration data requirements

| Dataset | Requirement |
|---------|-------------|
| Demo product | Brand `MORROW WEAVE`, name `Men Regular Fit Shirt with Spread Collar`, colour Brown, price ₹380, MRP ₹999. [C] |
| Discount % | **Computed** from price and MRP (`Math.round((999-380)/999*100)` = 62%), never hardcoded. Label it "Demo price" in the About sheet. [P] |
| Sizes | S, M, L, XL, XXL; **at least one unavailable** (XXL per reference; S–XL available) so the unavailable state is demonstrable. Availability is static reference data, not live inventory. [P] |
| Colours | Brown (interactive) plus 2–3 display-only swatches. [P] |
| Product info | Short, generic rows (fit, collar, sleeve, fabric) taken from the screenshot you supply. Do not invent fabric composition; copy from the screenshot or write "Demo content". [P] |
| Ratings/reviews | Copy only legible values from the screenshot; omit unknown values; mark `isDemoData`. No fabricated named reviewers. Use only accurately transcribed anonymised snippets from screenshots, or omit written reviews if rights or accuracy are uncertain. [P] |
| Catalogue | 8–10 shirt cards (even number for the 2-column grid), reference values where legible; otherwise clearly labelled fictional demo entries. Only MORROW is `isDemoProduct`. [P] |
| Copy | All disclosures, guidelines, errors, and consent text in `data/copy.ts`. |

## 11. Photographic asset requirements and naming conventions [P]

This is the **critical-path workstream** (see §20, R1).

**Format and size**
- WebP, quality about 80, sRGB. Hard cap 200 KB each (aim for 120 KB).
- Gallery, before and after: **4:5 portrait, 1080×1350**. Thumbs: 400×500. Catalogue: 3:4, 600×800.
- Before and after must be **exactly identical in dimensions and crop**, so the slider aligns pixel to pixel.

**Naming** (lowercase, kebab-case, zero-padded indices)

| File | Purpose |
|------|---------|
| `catalogue/shirt-01.webp` … `shirt-10.webp` | Listing cards |
| `product/morrow-brown-shirt/gallery-01.webp` … `-05.webp` | PDP gallery (`gallery-01` is the hero) |
| `tryon/sample-model-01/before.webp` | Sample person, neutral plain top |
| `tryon/sample-model-01/after-morrow-brown.webp` | Same person wearing the brown shirt |
| `tryon/sample-model-01/thumb.webp` | Photo-option card thumbnail |

**Asset production protocol**
- Create a wholly fictional synthetic adult male model and original synthetic brown shirt imagery outside the app. Generate the before image, then edit only the garment to create the after image. Match garment details to the synthetic catalogue hero.
- QA identity, proportions, pose, hands, crop, background, lighting, collar, buttons, pattern and colour. Reject visibly inconsistent pairs. These are illustrative assets, not measured AI fidelity.
- Label the model and preview as synthetic and simulated. No real person's photo or consent record is required for wholly synthetic assets; avoid intentional likenesses of real people.
- Record asset provenance and applicable usage rights; strip metadata. Do not redistribute original reference screenshots or product photos without appropriate rights. Use meaningful alt text.

## 12. Screen-by-screen implementation specifications

### Screen 1 — Listing (`/`)
- Top bar: e-commerce-style header (back, title "Men's Shirts" or as per screenshot, wishlist, bag icon with count from state).
- Filter/sort row per screenshot (visual only, non-functional; show a "Demo only" toast on tap).
- 2-column grid, 8–10 `ProductCard`s: image, brand, name, price, MRP struck through, discount %.
- MORROW card is a `<a>`/`<Link>` to `/product/morrow-brown-shirt`. Other cards are `<button>` elements that show a toast "This is a demo. Only one product is interactive." [D6]
- Sticky bottom nav only if present in the screenshot and only if it doesn't collide with the disclosure footer (§8 of the brief).

### Screen 2 — PDP (`/product/:productId`)
- Gallery: horizontal scroll-snap carousel with dots, image counter if in the screenshot.
- **TryOnFab:** pill button labelled "TRY ON ME", min 44px high, positioned `absolute` bottom-right of the **gallery container** with 12px inset. It must clear pagination dots and any wishlist/share overlay from the screenshot. Verify at 320, 360, 390 and 430px widths. It is visible on all gallery images; if the screenshot's hero has key details bottom-right, nudge via a token `--tryon-fab-offset`, not per-image logic.
- Brand, name, price block (price, struck MRP, "62% OFF" computed), colour picker (Brown selected; others display-only per D8), size chips (unavailable ones visually struck and `aria-disabled`), product info, ratings and reviews summary.
- Sticky bottom bar: Add To Bag (and Wishlist if in the screenshot). Page content gets bottom padding equal to bar height + safe area so nothing hides behind it.
- Tapping Add To Bag with no size: open the size sheet with the inline message "Please select a size". Never default-select a size.
- Page-level: a one-line discreet disclosure in the footer region (above the sticky bar's padding).

### Screen 3 — Photo selection (`/try/photo`)
- Heading: "Try it on yourself" (final copy to be approved).
- Purpose paragraph: what visual try-on is, in one or two sentences, with "simulated in this prototype" stated plainly.
- Photo guidelines (3–5 short items with simple icons): well lit, full upper body visible, plain background, fitted clothing, one person only. These describe a *future* production requirement; label as "Guidelines for the live feature".
- Two option cards (radio-group semantics):
  1. **Use sample photo** — thumbnail of `sample-model-01`, selectable.
  2. **Upload my photo** — opens `UploadSimulationSheet` (D2): explains "In a live product you would choose a photo here. This prototype does not open your camera or gallery and never receives any photo." Single button: "Continue with sample photo", which sets `photoSource = 'upload-simulated'` and shows the sample thumbnail as selected with a note "Using sample photo".
- Disclosure notice (always visible): "This is a simulated prototype. No real AI is used and no photo is collected."
- Checkbox (unchecked by default): "I understand a visual try-on does not guarantee how the garment will fit in real life."
- Primary button "See it on me" → renders as "Show sample try-on" to avoid implying it will be on the user (approved proposed copy: "Show sample try-on"). Disabled until option chosen and checkbox ticked. A disabled button shows a one-line reason below it.

### Screen 4 — Generation (`/try/generating`)
- On mount: `START_GENERATION`, run timer.
- **ProcessingView:** indeterminate spinner (no fake percentage), headline "Preparing sample preview", sub-line "This is a simulated demo. No AI is running.", rotating status lines are optional, max 3, all honest ("Loading sample photos…", "Preparing comparison…"). `role="status"` + `aria-live="polite"`.
- Cancel button always visible, at least 44px. Cancel → existing photo entry per §6, state reset to idle.
- On success → `/try/result` (replace).
- **FailureView** (when `status === 'failed'`): icon, "We couldn't prepare the preview (simulated)", explanation that this demonstrates how failures would be handled, buttons: **Retry** (primary), **Choose another photo**, **Cancel** (text). Focus moves to the failure heading.

### Screen 5 — Result (`/try/result`)
- `SimulatedBadge`: "Simulated result · Sample model" pinned top-left of the image area, always visible, including in any zoom/fullscreen (no fullscreen in v1).
- `CompareSlider`: before (left) and after (right), draggable handle, initial position 50%. Keyboard: arrow keys ±5%, Home/End to 0/100. "Before"/"After" labels on the images. Touch: `touch-action: pan-y` so vertical scroll still works while dragging horizontally. Both images share the same width/height and `object-fit: cover`.
- Disclaimer block: "Actual fit, fabric and colour may differ from this simulated image."
- Buttons: primary **Continue to size selection** (D1: returns to the PDP and opens the size sheet), secondary **Choose another photo** (→ `/try/photo`, reset try-on).
- No size suggestion, no "looks great on you" copy, no fit score.

### Screen 6 — Size selection (sheet on PDP) [D1]
- Title "Select size". List of S–XXL as large tappable rows/chips, 44px minimum.
- Unavailable sizes: visibly different (strike-through + "Out of stock" text, not colour alone), `aria-disabled="true"`, not selectable, announced as unavailable.
- Selection updates `selectedSize`; confirmation button "Add to bag" is disabled until an available size is selected.
- Neutral helper text only: "Check the size chart on the product page." **No recommendation, no highlighted default.**
- Closing the sheet keeps the selected size on the PDP chips.

### Screen 7 — Bag (`/bag`)
- Confirmation banner: "Added to bag" with an `aria-live` announcement.
- Item card: image, brand, name, colour, size, price, MRP, discount.
- "Continue shopping" primary button → `/`.
- Footer note: "Prototype only. No payment or order is processed."
- Empty state if the user opens `/bag` directly: "Your bag is empty" with a link to the listing.
- Quantity change/remove: **not in v1** (brief does not require it). [P]

## 13. Loading, empty, error and cancellation states

| State | Where | Behaviour |
|-------|-------|-----------|
| Image loading | all `<img>` | fixed aspect-ratio box with neutral background, no layout shift |
| Image load error | all `<img>` | neutral placeholder with alt text visible; log nothing |
| Processing | `/try/generating` | §12 Screen 4 |
| Simulated failure | `/try/generating` | §12 Screen 4 |
| Cancellation | `/try/generating` | return to `/try/photo`, timers cleared, consent retained within the session |
| Invalid deep link | guarded routes | redirect per §6, no error page |
| Unknown product | `/product/xyz` | NotFound with link home |
| No size selected | Add To Bag | inline error + size sheet opens |
| Unavailable size | size sheet | not selectable |
| Empty bag | `/bag` | empty-state message |
| Non-demo product tapped | listing | toast |

## 14. Accessibility requirements [P]

- Semantic landmarks (`header`, `main`, `nav`, `footer`), one `<h1>` per screen.
- On route change: scroll to top and move focus to the `<h1>` (`tabIndex={-1}`); announce screen change politely.
- Touch targets at least 44×44 CSS px (including TRY ON ME, chips, slider handle, Cancel).
- Visible `:focus-visible` outlines on all interactive elements; never `outline: none` without a replacement.
- Colour contrast at least 4.5:1 for text, 3:1 for UI components. Unavailable sizes are conveyed by more than colour.
- Comparison slider: real `<input type="range">` with `aria-label="Before and after comparison"`, `aria-valuetext` ("Showing 50% after"), keyboard operable. A "Toggle before/after" button is an optional simple alternative for users who cannot drag.
- Radio-group semantics for photo options; checkbox has an associated `<label>`; disabled buttons expose the reason via `aria-describedby`.
- Dialogs/sheets: native `<dialog>` or equivalent with focus trap, Esc to close, focus returns to the trigger.
- Processing: `role="status"`, `aria-live="polite"`, no auto-dismissing content that needs reading.
- `prefers-reduced-motion`: disable the spinner animation and slider transitions.
- Meaningful `alt` on every informative image; decorative images use `alt=""`.
- Support 200% text zoom and 320px width without loss of content or horizontal scrolling.
- Do not rely on hover.

## 15. Privacy and security considerations

**Prototype behaviour**
- No photos collected, read or transmitted (D2). No `<input type="file">`, `FileReader`, camera or `getUserMedia` calls anywhere in the code. Add a lint/grep check to CI or a pre-commit script that fails on these identifiers.
- No external runtime service calls; no analytics, tag managers, third-party fonts or CDNs (self-host fonts or use system fonts). Verify in the browser's Network tab at acceptance.
- No cookies, no `localStorage`/`sessionStorage`/IndexedDB use.
- Add a restrictive CSP in `vercel.json` headers: `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'none'`. (Tighten `unsafe-inline` if Vite output allows.)
- `noindex` meta, `robots.txt` Disallow.

**Repository hygiene (important)**
- Reference screenshots may contain personal data (name, address, phone, pincode, order or account details). Store originals only in `/references` (git-ignored). Crop or redact **before** deriving any asset. Remember Git history is permanent: a committed screenshot can't be fully undone by deleting it later, so never commit originals. [C: "Never expose personal information from reference screenshots"]
- Strip EXIF/GPS metadata from every photo asset (the WebP export step must remove it).
- Do not commit any personal reference material; document synthetic asset provenance.
- No secrets exist in this project; none should be added.

**Future production requirements (documented, not built)**: explicit consent before upload, deletion on completion or on request, retention limits, no use of photos for training without separate consent, on-device or ephemeral processing preferred, bias evaluation across skin tones and body types, identity/proportion/garment-fidelity quality gates, human-reviewable failure thresholds, latency and per-generation cost budgets. These belong in the portfolio write-up, not in app behaviour.

## 16. Acceptance criteria

Format: Given / When / Then, abbreviated.

| ID | Criterion |
|----|-----------|
| AC-1 | Listing shows a 2-column grid at 360–430px; tapping the MORROW card opens its PDP; tapping any other card shows a toast and does not navigate. |
| AC-2 | PDP displays brand, name, ₹380, struck ₹999, a computed discount (62%), colours, sizes, product info, ratings; sticky Add To Bag never overlaps content at the bottom of scroll. |
| AC-3 | TRY ON ME is visible near the bottom-right of the photo on every gallery image at 320, 360, 390, 430px, does not overlap the pagination dots, and is at least 44px high. |
| AC-4 | Add To Bag with no size selected opens the size sheet with a message and adds nothing to the bag. |
| AC-5 | Photo screen: Continue is disabled until a photo option is chosen **and** the checkbox is ticked; the reason is displayed. |
| AC-6 | "Upload my photo" never opens a system file picker; the simulated sheet states that no photo is collected. |
| AC-7 | The words "simulated" (or equivalent approved wording) are visible on the photo screen, the generation screen and the result screen without scrolling at 390×844. |
| AC-8 | Generation auto-advances to the result after about 3.5s; Cancel at any moment returns to the photo screen and no later navigation occurs. |
| AC-9 | With "Simulate failure" on, the first run shows the failure state; Retry then succeeds; the toggle is off afterwards. |
| AC-10 | Result shows the same-sized before and after images that align exactly; slider works by touch, mouse and keyboard; the badge "Simulated · Sample model" is always visible. |
| AC-11 | Result displays the fit/fabric/colour disclaimer, Choose another photo, and Continue to size selection; no size is preselected or recommended anywhere. |
| AC-12 | Size sheet disables unavailable sizes (not selectable by touch or keyboard); the Add button is disabled until an available size is chosen. |
| AC-13 | Bag shows the correct product, colour, size and ₹380; Continue shopping returns to the listing; the bag icon count reflects state. |
| AC-14 | Direct navigation to `/try/generating` or `/try/result` without prior steps redirects as per §6. |
| AC-15 | Browser Back never returns to the generating screen after success; Back from the bag returns to a sensible earlier screen. |
| AC-16 | No horizontal scroll at 320, 360, 390, 430, 768, 1280px. On desktop the shell is centered at max 480px. |
| AC-17 | Network tab shows no requests other than the app's own static files; no storage entries are created. |
| AC-18 | Disclosure "Independent educational concept. Not affiliated with or endorsed by any retailer or brand." is visible on every screen (footer or About entry), and the About sheet contains the unvalidated-hypothesis note. |
| AC-19 | Lighthouse (mobile) Accessibility 95 or higher; Performance 85 or higher on the production URL. (proposed targets) |
| AC-20 | `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` all pass with zero errors. |

## 17. Testing strategy [P]

**Automated (Vitest + React Testing Library)**
- Reducer: every action; no path sets `selectedSize` from try-on state; failure flag consumed once; unavailable size rejected.
- `lib/format.ts`: INR formatting, discount computation (62%).
- Route guards: redirects (AC-14).
- Components: `ConsentCheckbox` + Continue gating; `CompareSlider` keyboard behaviour and clamping; `SizeSheet` disabled sizes; `useSimulatedGeneration` with fake timers (success, failure, cancel, unmount).
- Static check script: fail if `type="file"`, `FileReader`, `getUserMedia`, `fetch(`, `localStorage`, `sessionStorage` appear in `src/` (excluding tests).

**Manual QA matrix (checklist stored in `/docs/QA.md`)**
- Viewports: 320×568, 360×640, 390×844, 430×932, 768×1024, 1280×800.
- Browsers: Chrome Android, Safari iOS (the sticky bar and safe areas are the usual failures), desktop Chrome, Firefox.
- Visual comparison against the supplied screenshots, screen by screen, side by side.
- Keyboard-only pass of the whole journey; screen reader smoke test (VoiceOver or TalkBack) on Screens 3–6.
- Throttled network (Slow 4G) load check.

**Deferred (not in v1):** Playwright end-to-end tests. Add only if you want a CI smoke test for the portfolio; it adds a dev dependency and setup time.

## 18. Implementation milestones

Develop locally; commit each working milestone. Review before moving forward. Deploy only after the complete core journey and release checks.

| Milestone | Deliverables | Exit gate |
|---|---|---|
| M0 | Requirements and synthetic assets | Final sign-off and asset QA |
| M1 | Local scaffold, router, styles, test scripts | Local build, lint, typecheck and tests pass |
| M2 | Listing and PDP | AC-1–4 and visual review |
| M3 | TRY flow | AC-5–11, 14–15 |
| M4 | Size and bag | AC-12–13; core journey works |
| M5 | QA, accessibility and visual refinement | AC-16–20; record actual results and untested devices |
| M6 | GitHub and Vercel release | Public URL, incognito smoke test, final sign-off |

**Working agreements for Antigravity**
1. Implement one milestone at a time. Do not start the next without approval.
2. No new dependencies without written approval.
3. TypeScript strict; no `any`; no disabling lint rules without a comment explaining why.
4. Small local commits with descriptive messages after working milestones; PRs optional.
5. All user-visible strings come from `data/copy.ts`.
6. Never add network calls, storage, file inputs, analytics.
7. If a requirement conflicts with the screenshots or this spec, stop and ask. Do not improvise.
8. Never commit anything from `/references`.

## 19. GitHub and Vercel deployment requirements [P]

**GitHub**
- Repo `try-vto`; default branch `main`; local milestone commits; feature branches and PRs optional.
- `.gitignore`: `node_modules`, `dist`, `.vercel`, `.env*`, `/references`, `.DS_Store`.
- README: what it is, "not affiliated with or endorsed by any retailer or brand", the simulated-prototype statement, setup (`npm i`, `npm run dev`), scripts, folder map, asset sources/licences, link to the live URL.
- Repo visibility is your call: public is better for a portfolio; if public, the image-rights questions in §20 R2 apply to the repo as well as the site.

**Vercel (Hobby tier, ₹0)**
- Framework preset: Vite. Build `npm run build`; output `dist`; Node 20 LTS or later.
- `vercel.json`:
  - SPA rewrite: `{ "source": "/(.*)", "destination": "/index.html" }` (static files still served first).
  - Headers: CSP (§15), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, long-cache `immutable` for hashed assets.
- Branch previews enabled; `main` → production.
- No environment variables needed.
- Note: Vercel's Hobby plan is intended for non-commercial use; a portfolio project is fine, but verify current terms yourself.

## 20. Technical risks, assumptions and open questions

### Risks
| ID | Risk | Likelihood / impact | Mitigation |
|----|------|---------------------|------------|
| R1 | **Before/after asset quality** is the critical path; poor consistency undermines the whole concept ("accuracy over attractiveness"). | High / High | Synthetic asset protocol (§11); QA before core implementation. |
| R2 | **Third-party imagery and brand use.** Screenshots/product photos of a real brand on a public URL may breach copyright/trademark regardless of disclaimers. I'm not a lawyer. | Medium / Medium–High | Keep the disclosure, `noindex`, avoid the reference retailer's logo/wordmark where practical, use original synthetic product visuals; no unlicensed crops, share the link selectively, and take down on request. |
| R3 | **Misleading perception:** users may believe it is their photo/AI. | Medium / High | "Sample model" + "Simulated" labels on Screens 3–5; honest copy; no "on you" phrasing (see the copy flag in Screen 3). |
| R4 | **Pixel-matching the reference retailer UI** takes more effort than expected (proprietary fonts, icons, density). | High / Medium | Use system fonts and inline SVG; match hierarchy and spacing, not every glyph; timebox visual polish to M5. |
| R5 | Sticky bar, FAB, safe-area and iOS Safari viewport (`100vh`) bugs. | High / Medium | Use `100dvh`, `env(safe-area-inset-*)`, test on real iOS early (M2). |
| R6 | Slider gesture conflicts with page scroll. | Medium / Medium | `touch-action: pan-y`, pointer events with capture, tested on real phones. |
| R7 | Identity/consent of the sample model on a public site. | Medium / High | Use wholly synthetic adult model; document provenance and strip metadata. |
| R8 | Scope creep from Antigravity (extra libraries, "improvements"). | Medium / Medium | Working agreements (§18); Product Owner reviews milestone output; Claude review when available. |
| R9 | Portfolio reviewers may ask why TRY was chosen despite lower RICE scores. | Medium / Low (for the build) | Out of scope for this spec; your write-up should state the rationale and the unvalidated hypothesis plainly. |

### Assumptions
- A1: Screenshots will include listing, PDP, size selection and bag views; if bag/size views are missing, those screens are designed from the reference patterns I can infer and flagged for your review.
- A2: One sample person, one garment, one result. No multi-garment or multi-colour try-on.
- A3: English only; INR only; one currency format.
- A4: Light theme only.
- A5: Visual fidelity is judged by you against screenshots; no automated visual regression.

### Remaining open questions
- Final Product Owner sign-off and synthetic asset QA are pending.
- Verify TRY overlay clearance against redacted references at target widths.
- Confirm access to real iOS/Android devices; record unavailable devices as untested.
- Confirm asset usage rights and current Vercel Hobby eligibility before public release.

---

# Appendix A — Definition of Done

The prototype is **done** when all of the following are true:

1. All functional acceptance criteria pass; performance/accessibility targets and any exceptions are measured or marked untested, recorded in `/docs/QA.md`.
2. The full journey (Listing → PDP → Photo → Generating → Result → Size → Bag) works on tested mobile and desktop browsers; real Android/iOS checks are targets and any untested devices are explicitly recorded, with no horizontal scroll and no overlapping sticky elements.
3. Every screen from 3 to 5 clearly shows it is **simulated**; nowhere does the UI imply real AI inference, real photo processing, or a fit/size recommendation.
4. The consent acknowledgement gates generation; the failure, retry and cancellation paths are demonstrable on demand.
5. No photo is collected or transmitted; no external runtime requests, application storage, or analytics exist (verified in the Network and Application tabs).
6. No personal information from reference screenshots exists anywhere in the repo or its history; EXIF is stripped from all assets.
7. The disclosure "Independent educational concept. Not affiliated with or endorsed by any retailer or brand." is present and discreet; the hypothesis is stated as unvalidated.
8. The app is deployed on Vercel at a stable URL; `main` is the production branch; the README is complete.
9. Lint, typecheck, unit tests and build pass with zero errors; no dependencies beyond those approved in §4.
10. Synthetic asset provenance and applicable rights are recorded.
11. You (Product Owner) have reviewed the final build against the screenshots and signed off.

# Appendix B — Phase summary

| Phase | Focus | Gate |
|-------|-------|------|
| 0 | Inputs, decisions, assets | Final sign-off, redacted references and asset QA |
| 1 | Scaffold + deploy | Local scaffold passes checks |
| 2 | Listing + PDP | Visual review vs screenshots |
| 3 | Try-on flow (the core) | Disclosure, consent, failure/cancel review |
| 4 | Size + bag | Journey complete end to end |
| 5 | Hardening (a11y, performance, security headers, copy) | AC-16 to AC-19 |
| 6 | QA + release | Definition of Done |


## Appendix C — Revision log

### v1.1 (2026-11-25 — M1–M5 Implementation Sync)
Approved scope updates incorporated across Milestones M1–M5:
- **Catalogue scope:** Five synthetic shirt products (`shirt-01.webp`–`shirt-05.webp`); the sixth catalogue photograph is no longer required.
- **PDP gallery scope:** Three synthetic product photographs (`gallery-01.webp`–`gallery-03.webp`, `810×1080`, 3:4 aspect ratio); `sample-model-01` before/after images are `810×1080` (3:4) and `thumb.webp` is `300×400` (3:4).
- **Shared `SizeSheet`:** Mounted in `AppShell` as a native `<dialog>` so it opens over both `ProductScreen` (missing size on Add To Bag) and `ResultScreen` (`Select Size`), restoring focus to the originating trigger on dismissal.
- **Shopping Bag enhancements:** Added `BagItem.id` (`productId__colourId__size`), `quantity` (`[1..10]`), `+`/`−` quantity adjustment, item removal, subtotal/MRP/savings summary, and a `600ms` rapid-tap duplicate guard while allowing intentional re-additions.
- **Simulated generation timing:** `3500ms` (`GENERATION_MS`) on normal run; `2000ms` (`FAILURE_MS`) when Demo Controls failure toggle is enabled.
- **Session & privacy invariants retained:** All session state remains strictly in memory (`React Context` + `useReducer`, no storage/cookies/persistence); zero real AI inference and zero personal photo collection.

### v1.0 (Baseline)
Revised from Claude v0.1: standardized references folder; removed offline guarantee; synthetic assets and rights safeguards; corrected routing and reducer purity; local-first milestones; no invented reviews; explicit QA limitations. No implementation or testing has occurred.
