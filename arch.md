# Architecture: Jim's Delhi Club Concept Website

> **Principle:** Simple, fast, honest, mobile-first, flat editorial craft. Zero fake backend features, zero generic AI-template aesthetics, and 100% aligned with `rules/`.

---

## 1. Recommended Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| **Framework** | **Vite + React + TypeScript** | Fast builds, strict typing, effortless static hosting on Vercel/Netlify. |
| **Routing** | **React Router** (`/` + `/terms` + `/privacy`) | Required for real Terms of Service and Privacy Policy pages (Anti-AI Rules #28 and #29). Use SPA fallback rewrite on host (`vercel.json` / `_redirects`). |
| **Styling** | **Tailwind CSS v4** (semantic CSS tokens in `src/index.css`) | Crisp design tokens, flat hairline borders, zero heavy shadows, sharp/tight radii (`0px to 4px`). |
| **Motion** | Lightweight CSS transitions (minimal color/underline only) | Respects `prefers-reduced-motion`, zero gratuitous hover lifts, scales, or animated arrows (Anti-AI Rules #17 and #18). |
| **Icons** | **Minimal bespoke inline SVG only** (hamburger, close) or clean text labels | **NO `lucide-react`**, NO sparkle icons, NO emojis, NO checkmark bullets (Anti-AI Rules #13 to #16). |
| **Typography** | **Google Fonts: `Source Serif 4` + `Source Sans 3`** *(or `Fraunces` + `Figtree`)* | Zero `Inter`, `Geist`, or `Space Grotesk` (Anti-AI Rule #27). Explicitly endorsed by `rules/ui-design-rules.md` Rule #11. Slight negative tracking (`-0.015em`) on large headings. |
| **Data** | Static typed module (`src/data/jimsData.ts`) | One source of truth for facts, verification statuses, menu clues, and conflicting hours. |
| **Images** | Local optimized `.webp` in `public/images/` (Unsplash / Pexels royalty-free) + **skeleton placeholders** | Explicit `width`/`height` prevents CLS, skeleton loaders handle loading smoothly (Anti-AI Rule #30). |
| **Hosting** | **Vercel** or **Netlify** | HTTPS, instant preview URLs, easy SPA rewrites for `/terms` and `/privacy`. |

---

## 2. Target Project Structure

```text
jims-delhi-club/
├── README.md                  # Summary, setup, run, build, deploy & repo guide
├── plan.md                    # End-to-end execution roadmap
├── agent.md                   # Binding instructions for Codex / AI coding agents
├── arch.md                    # This file (architecture, tokens, routes, data schema)
├── answer.md                  # Assignment answers & build note draft
├── context.md                 # Full verified research dossier & image sources
├── rules/                     # Enforceable design & anti-AI-look rule sets
│   ├── anti-ai-look-rules.md  # 30 banned AI tells (highest visual veto)
│   ├── ux-design-rules.md     # Laws of UX constraints (Fitts, Hick, etc.)
│   └── ui-design-rules.md     # Erik D. Kennedy's 14 UI craft rules
├── sample/                    # Burma Burma UI/UX reference (inspiration ONLY)
│   ├── burmaburma-ui-ux.md
│   ├── burmaburma-desktop-hero.png
│   └── burmaburma-notice-board.png
├── assets/                    # Staging folder for royalty-free images / favicon
└── (web app created during Build phase)
    ├── index.html
    ├── package.json
    ├── vercel.json            # SPA rewrite for /terms and /privacy
    ├── public/
    │   ├── _redirects         # Netlify SPA rewrite fallback
    │   └── images/            # Optimized royalty-free food imagery (.webp)
    └── src/
        ├── main.tsx
        ├── index.css          # HSB-derived tokens, typography, flat rules, skeletons
        ├── data/
        │   └── jimsData.ts    # Typed facts, hours (conflict flagged), menu clues, sources
        ├── components/
        │   ├── Layout.tsx     # Notice strip + sticky Navbar + Footer + skip link
        │   ├── Navbar.tsx     # Standard top nav (<=5 links, logo top-left -> /, mobile drawer)
        │   ├── Footer.tsx     # Deep green footer with /terms, /privacy, credit, disclaimer
        │   ├── SkeletonImage.tsx # Aspect-locked image wrapper with calm skeleton loader
        │   ├── Hero.tsx       # Asymmetric editorial hero with dark scrim/overlay on photo
        │   ├── Ticker.tsx     # Subtle flat text strip (no dot grids, no emojis, no icons)
        │   ├── About.tsx      # 50/50 split story (James Ferrie, 2021, Stobswell)
        │   ├── MenuPreview.tsx# Filterable hairline ledger list (no 3-card row / no bento)
        │   ├── HowItWorks.tsx # 2x2 hairline grid or 4-row ledger (no 3-card row, no left stripes)
        │   ├── TrustStrip.tsx # Editorial press ledger + FSA Pass (14 May 2026) + accordion notes
        │   └── VisitUs.tsx    # Address, copy button, Maps link, hours table, conflict note
        ├── pages/
        │   ├── HomePage.tsx
        │   ├── TermsPage.tsx  # Real Terms of Service (Anti-AI Rule #28)
        │   └── PrivacyPage.tsx# Real Privacy Policy (Anti-AI Rule #29)
        └── App.tsx
```

---

## 3. HSB-Derived Color System & Flat Surface Rules

Honouring both **Jim's real Albert Street storefront colours** and **rules/ui-design-rules.md Rule #4 (single primary hue in HSB + restrained action accent)** plus **rules/anti-ai-look-rules.md Rules #1 to #12**:

| Token | Role | Value | HSB Rationale / Constraint |
| --- | --- | --- | --- |
| `--bg-paper` | Primary page canvas | `#F6F1E7` | Warm paper off-white (never flat `#FFFFFF`) |
| `--bg-surface` | Alternate band / subtle fill | `#ECE5D6` | Desaturated warm tint for tonal separation |
| `--bg-skeleton` | Skeleton loader base | `#E2D9C6` | Low-contrast pulse (respects `prefers-reduced-motion`) |
| `--brand-green-900` | Footer, deepest dark ink | `#102A1F` | Storefront green hue (`154°`), high contrast |
| `--brand-green-700` | Primary storefront green | `#1B4332` | Core hue (`154°`) matching Jim's green exterior |
| `--brand-green-100` | Quiet subtle band / tag bg | `#DDE6E0` | Desaturated green tint (never washed-out pastel) |
| `--accent-orange` | Primary action CTA highlight | `#C85A17` | Restrained warm burnt orange (`23°`), Jim's interior nod; used sparingly on key actions |
| `--accent-orange-hover` | Action hover state | `#A94910` | Darker brightness only, zero glow or scale |
| `--ink-primary` | Body & heading ink | `#1D1C19` | Warm charcoal (`>= 12:1` on `#F6F1E7`) |
| `--ink-muted` | Captions, metadata, labels | `#57524A` | `>= 6.5:1` on `#F6F1E7` (WCAG AA+) |
| `--border-hairline` | Structural lines & card edges | `#CFC5B2` | `1px solid`, flat elevation (no heavy drop shadows) |

**Strict Surface Rules:**
- **Elevation:** Flat surfaces separated by `1px solid var(--border-hairline)` and tonal background shifts. Zero blurred drop shadows on cards.
- **Border Radius:** Consistent sharp/tight editorial geometry (`0px` on full bands, `2px` to `4px` on buttons, inputs, image frames). Never `12px` to `24px` pill/blob cards everywhere.
- **No Forbidden Effects:** Zero gradients on buttons/text, zero radial orbs, zero glassmorphism, zero dot grids, zero colored `border-left` accent stripes.
- **Text on Images:** Always apply a full-image dark overlay (`rgba(16, 42, 31, 0.45)`), an opaque solid box, or a clean bottom floor fade (`0% -> 55%` dark scrim). Never raw text over busy photos and never frosted blur.

---

## 4. Typography & Hierarchy (`rules/ui-design-rules.md` Rules #9 and #11)

- **Display Serif:** `Source Serif 4` (weights `500`, `600`, `700`; optical size; `-0.015em` tracking on `<h1>`).
- **Body & UI Sans:** `Source Sans 3` (weights `400`, `500`, `600`, `700`; matching Adobe Source family; `line-height: 1.6` body).
- **Hierarchy Discipline:**
  - Only **one** all-out "up-pop" element per page (`<h1>` in the Hero).
  - Secondary headings and labels pair up-pop with down-pop (e.g., small uppercase bold wide-tracked eyebrow in muted ink above a calm serif `<h2>`).
  - Underline reserved strictly for text links.
  - Resting, hover, and selected states keep **identical** font-size, weight, and case (zero layout jump!).
  - Copy contains **zero em dashes**, **zero emojis**, and **zero `"It's not X, it's Y"`** phrasing.

---

## 5. Layout Architecture (Anti-AI Compliant)

Avoid 3-cards-in-a-row and bento mosaics. Use calm, asymmetric editorial layouts inspired by Burma Burma's pacing while chunking groups to `3 to 5` items (Miller's Law):

1. **Slim Concept Notice Bar:** Plain tonal bar (`Concept project for Logout Spells. Not the official Jim's Delhi Club website.`).
2. **Sticky Navbar (`64px` desktop / `56px` mobile, `<= 5` controls):**
   - Left: Wordmark linking to `/` (`Jakob's Law`).
   - Center (desktop): `Story`, `Menu`, `Visit`.
   - Right: Single primary CTA button (`Plan Your Visit` or `@jims_delhi_club`, `>= 44px` tall, `Hick's Law`).
   - Mobile: Standard hamburger button (`48x48px`) opening a full-height green drawer with `Escape` close support.
3. **Hero (`/`):** Asymmetric 2-column split on desktop (left: single all-out `<h1>`, concise copy, 1 solid primary CTA + 1 quiet underline secondary link; right: `SkeletonImage` food photo with subtle caption *"Illustrative photography"*).
4. **Fact Strip:** Hairline-bordered horizontal strip separated by middle dots (`Walk-in only`, `Around 4 counter seats`, `No delivery apps`, `FSA Pass: 14 May 2026`).
5. **Story (`#story`):** 50/50 split grounded strictly in verified press (James Ferrie, lockdown meal kits, late-2021 Albert Street shop, green exterior, orange and blue interior).
6. **Rotating Menu Preview (`#menu`):**
   - Honest disclosure banner (flat bordered band, no left stripe) explaining menus rotate and items below are past press clues.
   - Filter tabs (`All`, `Handhelds`, `Curries`, `Sides and Drinks`, `48px` mobile height, identical footprint across states).
   - **Hairline Editorial Ledger List** (single column on mobile, clean 2-column tabular ledger on desktop, `1px` bottom borders) showing dish name, clue description, price note, dietary note, and verification tag.
7. **Before You Queue (`#how-it-works`):** Structured **2-row × 2-column ruled ledger** (4 facts: *Walk-ins only*, *Tiny counter*, *No delivery apps*, *Sells out fast*) separated by thin `1px` lines. Zero icon clutter, zero 3-card row.
8. **Press and Hygiene Verification:** Clean horizontal typographic ledger citing *The Courier*, *The Skinny*, *Harden's*, and **FSA / Dundee City Council Pass (14 May 2026)**, plus a progressive-disclosure `<details>` accordion for the full *"Verified vs. needs checking"* source breakdown.
9. **Visit Us (`#visit`):** 2-column split:
   - Left: Address (`72 Albert Street, Dundee, DD4 6QH`), `Copy Address` button (with clean inline confirmation), `Open in Google Maps` link, `@jims_delhi_club` link, and explicit *no phone or email publicly listed* note.
   - Right: Ruled opening hours table clearly flagging the **Friday 17:00 vs 18:00 directory conflict** and advising visitors to check Instagram before travelling.
10. **Footer (`#102A1F`):** Wordmark, short navigation (`Story`, `Menu`, `Visit`, `Terms of Service`, `Privacy Policy`), concept disclaimer, and Unsplash/Pexels photography attribution.

---

## 6. Legal Pages & Skeleton Loaders

- **`/terms` (`TermsPage.tsx`):** Clean editorial legal page covering concept/non-affiliation status, accuracy disclaimer for menu/hours, intellectual property (original code, third-party trademarks belong to Jim's Delhi Club), and external links disclaimer.
- **`/privacy` (`PrivacyPage.tsx`):** Clean editorial privacy page confirming zero cookies, zero analytics trackers, zero user accounts, zero form submissions stored, and noting external links (Instagram, Google Maps) apply their own privacy policies.
- **`SkeletonImage.tsx`:** Locks exact aspect ratio (`aspect-[4/3]`, `aspect-[4/5]`), displays a muted `#E2D9C6` skeleton block while downloading, and swaps smoothly once `onLoad` fires so pages never suffer layout shift or blank flashes.

---

## 7. Data Schema (`src/data/jimsData.ts`)

```ts
export type VerificationStatus = 'verified' | 'reported' | 'historical' | 'conflicting';

export interface MenuItem {
  id: string;
  name: string;
  category: 'handhelds' | 'curries' | 'sides-drinks';
  description: string;
  priceNote?: string;
  dietaryNote?: string;
  status: VerificationStatus;
}

export interface HoursRow {
  day: string;
  hours: string;
  status: VerificationStatus;
  note?: string;
}
```
