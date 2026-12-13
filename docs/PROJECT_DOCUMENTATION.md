# AUTO SPEEDZ — Master Project Documentation & Architecture Plan

**Project Path:** `d:\rahul nekrappady\...RAHUL PROJECT\auto speedz`  
**Brand:** AUTO SPEEDZ — *"DRIVEN BY PASSION. BUILT FOR SPEED."* / *"FUEL YOUR PASSION. SMALL CARS. BIG PASSION."*  
**Primary Contact (Confirmed):** WhatsApp `+91 96328 61086`  
**Document Date:** 2026-12-12

---

## 1. Visual Identity & Design Tokens

- **Mood:** Night street drift, wet road, tyre smoke, luxury automotive studio showroom (not a generic template).
- **Colour Palette:**
  - Asphalt (Primary Dark Surface): `#171B21` (plus deep studio black `#000000` / `#0B0D10` for intro/spotlight contrast)
  - Tyre Smoke (Muted Neutral / Secondary Surface & Text): `#D9DDE1`
  - Indicator Orange (Warm Accent / Highlights): `#FF9F1C`
  - Racing Red (Primary Brand CTA / Light Sweep Accent): `#D7141A`
  - Pure White (Primary Headings / High-Contrast Text): `#F7FAFC`
- **Typography:**
  - **Headings:** `Saira` (Heavy Italic, tight tracking, bold automotive display presence)
  - **Body / Specs / UI:** `Barlow` (clean, legible weights for specifications, pricing, and descriptions)
- **Brand Logo:** Existing monochrome car-silhouette wordmark at `Car/logo/IMG-20261212-WA0018.jpg` (also used for branded loading screen and favicon).

---

## 2. Verified Asset Inventory (As Inspected on Disk)

All existing visual assets live under `d:\rahul nekrappady\...RAHUL PROJECT\auto speedz\Car\`:

| Folder | Files | Total Size | Extensions | Intended Role / Collection |
| :--- | :---: | :---: | :--- | :--- |
| `bmw` | 7 | 3,808.8 KB | `.jpg` | BMW product/gallery images |
| `bmwdrift` | 21 | 14,880.3 KB | `.png` (13), `.jpg` (8) | Signature `88RC BMW M4 RC Drift Car` (`Main image.jpg`, `Main2.jpg`, `M.jpg`–`Mmmmmm.jpg`, cutouts) |
| `Car1` | 6 | 1,885.9 KB | `.jpg` | Die-cast / miniature car product 1 |
| `Car2` | 3 | 1,039.7 KB | `.jpg` | Die-cast / miniature car product 2 |
| `Car3` | 5 | 2,563.1 KB | `.jpg` | Die-cast / miniature car product 3 |
| `Car4` | 4 | 1,749.4 KB | `.jpg` | Die-cast / miniature car product 4 |
| `Car5` | 3 | 1,425.7 KB | `.jpg` | Die-cast / miniature car product 5 |
| `Car6` | 5 | 2,731.9 KB | `.jpg` | Die-cast / miniature car product 6 |
| `Drift1` | 4 | 2,010.6 KB | `.jpg` | Mini RC Drift Car 1 |
| `Drift2` | 3 | 1,522.0 KB | `.jpg` | Mini RC Drift Car 2 |
| `Drift3` | 4 | 1,713.3 KB | `.jpg` | Mini RC Drift Car 3 |
| `F1` | 6 | 2,613.0 KB | `.jpg` | Formula Racing / Formula 1 collection |
| `Frame your wheels` | 6 | 3,011.0 KB | `.jpg` | 3D Wall Display Frame (`Frame your wheels`) |
| `Hot1` | 2 | 803.5 KB | `.jpg` | Hot Wheels / Multi-car or miniature set 1 |
| `Hot2` | 0 | 0 KB | *(empty)* | Placeholder folder — currently empty |
| `logo` | 1 | 11.6 KB | `.jpg` | `IMG-20261212-WA0018.jpg` — Official brand logo |

**Related files located outside `auto speedz/` in `d:\rahul nekrappady\...RAHUL PROJECT\`:**
- `A.S Car Clip (1).mp4` (20.4 MB) — Potential video fallback / intro reference clip.
- `bmw small edit.aep` (98.9 KB) — After Effects project file.

---

## 3. Confirmed Product & Business Rules (Strict No-Fabrication Policy)

1. **Verified Featured Product (`P1`):**
   - **Name:** `88RC BMW M4 RC Drift Car`
   - **Product ID:** `P1`
   - **MRP:** `₹3,199`
   - **Verified Specs:** 4WD system, gyro stabilization, alloy body, 18 km/h speed.
   - **Badges:** `FEATURED`, `TRENDING` (main featured treatment).
2. **Pack Rules:**
   - `Ferrari Pack of 5` and `Formula 1 Pack of 5` must ONLY be selectable/orderable as complete packs (`PACK OF 5 ONLY` badge). Never allow individual car ordering from these packs.
3. **Strict Honesty & Anti-Fabrication Rules:**
   - Do **not** invent prices, discounts, stock numbers, countdown dates, customer reviews, ratings, testimonials, official licensing claims, shipping/return/warranty policies, or payment completion screens.
   - Products without a confirmed price must display **ENQUIRE FOR PRICE** and remain separated in the shopping bag as enquiry-only items (never fabricated into the known-price subtotal).
   - Products without confirmed stock status must use a neutral **Enquire for availability** status until configured by the owner.
   - All editable stock numbers, prices, launch dates, and promos must come from **one central configuration/data file** (e.g., `src/data/catalog.ts` or `src/config/inventory.ts`) with no hardcoded fake counts or timers.
   - Never claim an order or payment is confirmed after opening WhatsApp.

---

## 4. Planned Technical Stack & Performance Architecture

- **Framework:** Inspect existing codebase first if provided by the user; otherwise initialize a modern React + TypeScript + Vite application (with clean URL routing via `react-router-dom` or framework equivalent) inside the chosen workspace without altering `Car/`.
- **Motion & 3D:**
  - `three` (Three.js) — Used strictly for the interactive 3D BMW M4 intro & landing showcase when a real compressed `.glb` (Draco/Meshopt) model is supplied, with automatic fallback to `A.S Car Clip (1).mp4` / high-res studio `bmwdrift` image sequence on low-power devices, reduced motion, or when 3D assets are absent.
  - `gsap` + `ScrollTrigger` — Timeline orchestration for the ~6s intro sequence, red light sweep, metallic text reveals, and GPU-friendly (`transform`, `opacity`) scroll-driven showroom stages.
- **3-Tier Adaptive Performance System:**
  - **HIGH (Desktop / Dedicated GPU):** Full Three.js 3D M4 scene, tyre smoke particles, wet-road reflections, desktop magnetic buttons, subtle 3D card tilt.
  - **BALANCED (Standard Laptops / Modern Phones):** Lightweight GPU transforms, crisp studio imagery, paused off-screen effects, lazy-loaded routes/images.
  - **LITE / `prefers-reduced-motion: reduce`:** Static high-impact studio imagery or short video fallback, zero parallax/camera shake, instant transitions, full usability preserved.

---

## 5. Phased Implementation Plan

### Phase 1 — Codebase Confirmation & Intro Gate (FIRST BUILD TARGET — Wait for User OK)
1. Confirm whether an existing website codebase exists elsewhere on disk or if a fresh project scaffold should be initialized in `auto speedz/`.
2. Scaffold/integrate central design tokens (`#171B21`, `#D9DDE1`, `#FF9F1C`, `#D7141A`, `#F7FAFC`; `Saira` + `Barlow`) and branded preloader with `Car/logo/IMG-20261212-WA0018.jpg` + loading progress bar.
3. Build the **~6-second Cinematic Intro** (only once per `sessionStorage` visit, plus Replay button):
   - Sequence: Dark screen → engine start + headlights turn on → BMW M4 speeds in → sideways drift (spinning rear wheels, smoke, tyre marks, low camera, subtle shake) → stops, driver door opens, camera flies inside → smooth transition into Landing Page.
   - Controls: `Skip Intro` button and `Sound On/Off` toggle (**muted by default**, never autoplays unmuted audio).
   - Graceful fallback: Uses supplied 3D `.glb` + audio when present; falls back cleanly to video (`A.S Car Clip (1).mp4`) or layered `bmwdrift` studio sequence on weak devices / `prefers-reduced-motion` / missing 3D files.
4. **STOP & WAIT FOR USER OK** before building Phases 2–6.

### Phase 2 — Landing Page & Signature BMW M4 Showcase
- Interactive 3D M4 viewer (drag to rotate, colour switch, headlight toggle, Rev button with sound + exhaust flame) when `.glb` + audio are provided; otherwise studio interactive multi-angle image showcase (without distorting flat images).
- Hero headline (`FUEL YOUR PASSION.` / `SMALL CARS. BIG PASSION.`), `SHOP CARS` / `EXPLORE COLLECTION` / `DISCOVER THE MACHINES` CTAs.
- Dedicated `88RC BMW M4 RC Drift Car` (`P1`, `₹3,199`) scroll-driven feature breakdown (4WD, gyro stabilization, alloy body, 18 km/h speed, package contents, WhatsApp Buy Now).

### Phase 3 — Collections, Garage, Limited Stock & Coming Soon
- **Garage / Collections:** Distinct visual identities for each real category (`Mini RC Drift`, `Premium Die-Cast`, `Formula RC`, `Multi-Car Packs`, `3D Frame`, `25-Model Collection` — adapted to confirmed categories), mobile-friendly swipeable carousels, tap interactions, specs, price, Add to Bag.
- **Limited Stock & Coming Soon (Data-Driven Only):** Single editable config file driving `"Only X left"` stock bar, `Reserve Now` / `Sold Out` + `Notify Me`, and Coming Soon silk-cover tap-to-peek cards with real launch countdowns (rendered only for items with real owner-configured dates/counts; never fabricated).

### Phase 4 — Discovery Engine, Product Detail Pages & Comparison
- Live instant search with suggestions (by brand, model, colour, category, product ID `P1`, etc.), multi-facet filters (category, known price range, sort, clear all, active filter pills, empty/no-results states).
- High-converting Product Detail Page (gallery with fullscreen zoom + thumbnails, name, MRP/price or `ENQUIRE FOR PRICE`, availability status, prominent `BUY NOW`, highlights, specs, package contents, description, colour variants, share API + copy fallback, related/similar cars, WhatsApp support, mobile sticky action bar).
- Product Comparison tool (side-by-side verified specs only: e.g., BMW RC Drift vs Mini RC Drift, RC vs Die-cast, 1:64 models).

### Phase 5 — Shopping Bag, "My Dream Garage" & WhatsApp Enquiry System
- **Persistent Shopping Bag (`localStorage`):** Add/remove, quantity controls, thumbnails, subtotal for known-price items, separate section for enquiry-only items, clear all, pack-of-5 enforcement.
- **My Dream Garage:** Save favourite cars locally without login, pick colour variants, share garage, and send entire garage as one structured WhatsApp enquiry.
- **WhatsApp Enquiry Preview & Generator (`+91 96328 61086`):** Modal preview showing product photo, ID, name, quantity, known price, colour, optional customer note, and disclaimer that order/payment is confirmed only by AUTO SPEEDZ.

### Phase 6 — Trust, SEO, Accessibility & Final Audit
- Sections: `Why AUTO SPEEDZ?`, `About AUTO SPEEDZ`, `FAQ`, `Contact AUTO SPEEDZ` (WhatsApp, Instagram, Email), floating WhatsApp button.
- Secondary UI states: Skeletons, broken-image fallbacks, empty bag/wishlist/category states, offline notice.
- SEO & Reliability: Unique titles/meta, Open Graph, clean product URLs, `sitemap.xml`, `robots.txt`, accurate JSON-LD `Product` schema (no fake ratings), keyboard focus rings, ARIA labels, cross-device & Lighthouse performance audit.
