# TRY — Quality Assurance Report (v1.0 Release)

**Project:** `try-vto` (audited as `try-ajio`) (Virtual Try-On Portfolio Prototype)
**Baseline Specification:** `TECH_SPEC.md` v1.1
**Production URL:** https://try-ajio.vercel.app

> Note (2 Dec 2026): the project was renamed from `try-ajio` to `try-vto` after this audit. The demo brand was also changed from `BUDA JEANS CO` to the invented `MORROW WEAVE` (paths now `/product/morrow-brown-shirt`), and the colour palette was replaced with an original TRY identity. URLs, brand names and paths below describe the original audited deployment and are kept as a historical record.

**Scope:** End-to-end QA, accessibility review, visual refinement, and M6.4 final production verification

---

## 1. Acceptance Criteria Status (`TECH_SPEC.md` §16)

| ID | Criterion | Verification Method | Status |
| --- | --- | --- | --- |
| AC-1 | 2-column listing grid; BUDA card opens PDP; other cards show toast | Automated (`m2Flow.test.tsx`) + Browser (`320`–`1280px`) | **Pass** |
| AC-2 | PDP displays brand, name, ₹380, struck ₹999, computed 62% discount, colours, sizes, info, ratings, non-overlapping sticky bar | Automated (`m2Flow.test.tsx`) + Browser | **Pass** |
| AC-3 | `TRY ON ME` near bottom-right of gallery, clears dots, `>= 44px` height across widths | Browser rect check (`320px`, `390px`) | **Pass** |
| AC-4 | Add To Bag with no size opens `SizeSheet` with prompt and adds nothing | Automated (`m2Flow.test.tsx`, `m4Flow.test.tsx`) + Browser | **Pass** |
| AC-5 | Photo screen gates Continue on photo choice + consent checkbox with visible disabled reason | Automated (`m3Flow.test.tsx`) + Browser | **Pass** |
| AC-6 | Upload option opens simulation dialog, zero `<input type="file">`, states no photo is collected | Automated (`m3Flow.test.tsx`, `privacyGuards.test.ts`) + Browser | **Pass** |
| AC-7 | Simulated prototype wording visible on photo, generating, and result screens | Automated (`m3Flow.test.tsx`) + Browser | **Pass** |
| AC-8 | Generation auto-advances after `3500ms`; Cancel returns without stale timer navigation | Automated fake timers (`m3Flow.test.tsx`) + Browser | **Pass** |
| AC-9 | Failure toggle triggers failure view (`2000ms`), Retry succeeds, flag resets once | Automated (`m3Flow.test.tsx`, `reducer.test.ts`) + Browser | **Pass** |
| AC-10 | Before/after align identically; slider works via mouse, pointer/touch, keyboard, and presets; `Simulated · Sample model` visible | Automated (`m3Flow.test.tsx`, `m5Regression.test.tsx`) + Browser | **Pass** |
| AC-11 | Result shows fit/fabric/colour disclaimer, `Try another photo`, `Select Size`; no size recommended | Automated (`m3Flow.test.tsx`, `m4Flow.test.tsx`) + Browser | **Pass** |
| AC-12 | `SizeSheet` disables unavailable `XXL` and disables `Add To Bag` until valid size chosen | Automated (`m4Flow.test.tsx`) + Browser | **Pass** |
| AC-13 | Bag shows item, colour, size, ₹380, qty/subtotal/remove, Continue shopping, live header count | Automated (`m4Flow.test.tsx`, `reducer.test.ts`, `selectors.test.ts`) + Browser | **Pass** |
| AC-14 | Direct deep-links to `/try/photo`, `/try/generating`, `/try/result` redirect per §6 | Automated (`routes.test.tsx`) + Browser | **Pass** |
| AC-15 | Browser Back from `/try/result` skips `/try/generating`; Back from Bag returns sensibly | Browser navigation check | **Pass** |
| AC-16 | Zero horizontal scroll at `320`, `360`, `390`, `440`, `1280px`; desktop shell centered `480px` | Browser viewport checks | **Pass** |
| AC-17 | Zero external network requests; zero `localStorage`/`sessionStorage`/`indexedDB` entries | Automated (`privacyGuards.test.ts`) + Browser network log | **Pass** |
| AC-18 | Persistent disclosure `"Independent educational concept. Not affiliated with or endorsed by any retailer or brand."` + `AboutSheet` unvalidated hypothesis | Automated (`routes.test.tsx`) + Browser | **Pass** |
| AC-19 | Lighthouse (mobile) Accessibility `>= 95`, Performance `>= 85` on production URL | `lighthouse@12.2.1` mobile audit on `https://try-ajio.vercel.app/` (`Accessibility: 100`, `Performance: 99`, `Best Practices: 100`, `SEO: 50`) | **Pass** |
| AC-20 | `lint`, `typecheck`, `test`, `build` pass with zero errors | Automated CLI verification | **Pass** |

---

## 2. End-to-End Test Scenarios & Actual Results

| Scenario | Description | Result |
| --- | --- | --- |
| **A. Happy Path** | `/` → BUDA PDP → `TRY ON ME` → Sample Photo → Consent → Generation → Result → `Select Size` → `Add To Bag` → `/bag` | **Pass** (Automated + Browser) |
| **B. Failure Recovery** | Toggle `Simulate failure on next try-on` → failure screen → `Retry preview` → `/try/result` | **Pass** (Automated + Browser) |
| **C. Cancellation** | Click `Cancel` during processing → return to `/try/photo`; wait past `3500ms` with no stale navigation | **Pass** (Automated + Browser) |
| **D. Standard Shopping** | PDP → select size `S` → `Add To Bag` without using TRY → `/bag` | **Pass** (Automated `m5Regression.test.tsx`) |
| **E. Shopping Bag** | Quantity `+`/`−`, subtotal/MRP/savings math, rapid double-tap debounce (`< 600ms`), intentional re-add (`>= 600ms`), item removal, empty state | **Pass** (Automated `reducer.test.ts`, `m4Flow.test.tsx` + Browser) |
| **F. Navigation & Reset** | Browser Back, deep-link route guards, unknown product `NotFound`, `Reset demo` clearing bag & failure flag | **Pass** (Automated `routes.test.tsx`, `m5Regression.test.tsx` + Browser) |
| **G. Privacy & Security** | Static scan for `type="file"`, `FileReader`, `getUserMedia`, `fetch(`, `localStorage`, `sessionStorage`, `indexedDB`; network audit | **Pass** (Automated `privacyGuards.test.ts` + Browser `0` external requests) |

---

## 3. Defects Identified & Corrections Implemented in M5

1. **Sticky header overlap & scroll positioning:**
   - `--z-fab` (`25`) previously exceeded `--z-topbar` (`20`), allowing `TRY ON ME` to float over the sticky `TopBar` during PDP scroll. Lowered `--z-fab` to `5`.
   - Added `scroll-padding-top` and `[id] { scroll-margin-top }` in `src/styles/base.css` and synchronous `useLayoutEffect` scroll reset in `AppShell.tsx` so headings and `ProductContextStrip` are never tucked beneath the sticky header on navigation or keyboard focus.
2. **Comparison slider handle clipping at `0%` and `100%`:**
   - Moving `.compare-slider__images` into its own `overflow: hidden` container and positioning `.compare-slider__handle` with `22px` edge clamping (`22px` at `0%`, `calc(100% - 22px)` at `100%`, `clamp(...)` between) keeps the entire `44×44px` circular handle visible and unclipped at both extremes while preserving exact `clip-path` comparison boundaries.
3. **Catalogue visual hierarchy:**
   - Removed the `DEMO ·` prefix from non-demo brands (`NORTHLINE`, `VERDANT`, `LINENCO`, `COASTAL`), toned down the `TRY ON` / `Demo` corner tags, and tightened the listing notice to a single unobtrusive line (`Demo catalogue · Interactive product: BUDA JEANS CO`).
4. **Accessibility & contrast refinements:**
   - Replaced `role="tablist"`/`role="tab"` without `tabpanel` in `Gallery.tsx` with `role="group"` + `aria-current="true"` and increased pagination indicator hit height to `44px` while preserving `320px` clearance from `TRY ON ME`.
   - Increased `.bag-item-card__name` link height to `44px` minimum.
   - Darkened `--color-ink-muted` from `#6e727a` to `#5f636b` for stronger WCAG AA contrast across `#ffffff` and `#f5f7f9` surfaces.
   - Added explicit `previousFocusRef` restoration on close to `AboutSheet` and `UploadSimulationSheet`.
5. **Disclosure conciseness:**
   - Tightened repetitive copy on `PhotoSelectScreen` while keeping all educational concept, simulated-generation, synthetic-model, and non-guaranteed-fit disclosures prominent.

---

## 4. Remaining Limitations & Deferred Improvements

- **Embedded image labels:** `before.webp` and `after-buda-brown.webp` have baked-in top-left `Before` and `After (TRY)` labels; removing or standardizing them requires regenerating clean synthetic `.webp` assets in a future asset pass (existing images were preserved undamaged).
- **Minor accessory/colour variance:** `gallery-01.webp` shows a silver watch whereas `gallery-02.webp`/`03.webp` show a dark-strap watch; deferred as synthetic asset polish.
- **Screen-reader hardware pass:** Full VoiceOver/TalkBack screen-reader testing on real mobile devices has not been executed locally.
- **Accessibility scope note:** Accessibility targets WCAG 2.2 AA practices (semantic landmarks, keyboard operability, focus restoration, reduced motion, contrast, 44px primary targets) and scored `100` in automated mobile Lighthouse Accessibility, but full formal WCAG certification has not been conducted without an external audit and assistive-technology hardware pass.

---

## 5. Production Verification & Lighthouse Audit (M6.4)

Verified against the live production site **https://try-ajio.vercel.app** (deployed from commit `8aef7ae`, matching asset hashes `/assets/index-B7yWgmTF.js` and `/assets/index-D-AL8k6d.css`):

- **Public access & security headers:** Unauthenticated HTTP `200` on `/`, `/product/buda-brown-shirt`, `/bag`, and `/robots.txt` (`Disallow: /`); `<meta name="robots" content="noindex, nofollow" />`, `Content-Security-Policy` (`connect-src 'none'`), `X-Content-Type-Options: nosniff`, and `Referrer-Policy: no-referrer` verified.
- **Mobile Lighthouse audit (`lighthouse@12.2.1`, headless Chrome, `formFactor: mobile`, `https://try-ajio.vercel.app/`):**
  - **Performance:** `99` (`FCP: 1.2 s`, `LCP: 1.3 s`, `TBT: 110 ms`, `CLS: 0`)
  - **Accessibility:** `100`
  - **Best Practices:** `100`
  - **SEO:** `50` (expected per NFR-9 due to `noindex`, `robots.txt` `Disallow: /`, and omitted `meta-description`)
- **Production browser E2E verification:** Completed Catalogue → BUDA PDP → `TRY ON ME` → Photo Selection (`0` file inputs, simulated upload sheet, consent gating) → Simulated Generation (including cancellation with `4.2s` no-stale-timer check, and Demo Controls failure toggle + retry) → Before/After Result (`Before`/`50 / 50`/`After` presets, keyboard `ArrowRight`/`Home`/`End`, mouse drag) → `SizeSheet` → `/bag` (quantity `+`/`−`, subtotal, remove, empty state) → `Continue shopping`. Direct route navigation and page reloads on `/product/buda-brown-shirt` and `/bag` returned HTTP `200`; fresh-session `/try/result` redirected to `/`. `0` console errors, `0` failed requests, `0` external runtime requests.

---

## 6. Browser Emulation vs Physical-Device Testing Status

- **Desktop browser emulation (Headless Chromium):** Verified on production across `320×568`, `360×640`, `390×844`, `440×932`, and `1280×800` (`0` horizontal overflow, centered `480px` shell on `1280×800`).
- **Physical Android Chrome hardware:** **Untested locally.**
- **Physical iOS Safari hardware:** **Untested locally** (`100dvh`, safe-area insets, and touch gestures on real iOS hardware remain unverified).

---

## 7. Release Status

**TRY v1.0 Released** at **https://try-ajio.vercel.app** (code freeze in effect). All functional, privacy/security, responsive, automated test (`9` files, `41` tests), production build, and mobile Lighthouse checks pass at **₹0** hosting/API cost; physical Android/iOS device checks are documented as untested locally.
