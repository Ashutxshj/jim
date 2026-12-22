# Architecture: Jim's Delhi Club Concept Website

> **Principle:** Simple, fast, honest, mobile-first, flat editorial craft. Zero fake backend features, zero generic AI-template aesthetics, and 100% aligned with `rules/`.

---

## 1. Recommended Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| **Framework** | **Next.js (App Router, TypeScript)** | Built-in file-based routing for `/`, `/terms`, and `/privacy`, `next/font/google` optimization, `next/image` aspect-ratio handling, fast static/edge deploy on Vercel. |
| **Routing** | **Next.js App Router** (`src/app/page.tsx`, `src/app/terms/page.tsx`, `src/app/privacy/page.tsx`) | Real Terms of Service and Privacy Policy pages (Anti-AI Rules #28 and #29) with zero extra router dependency or SPA rewrite hacks. |
| **Styling** | **Tailwind CSS v4** (semantic CSS tokens in `src/app/globals.css`) | Crisp design tokens, flat hairline borders, zero heavy shadows, sharp/tight radii (`0px to 4px`). |
| **Motion** | Lightweight CSS transitions + calm CSS **picture marquee** (`prefers-reduced-motion` pauses it) | Smooth, lightweight editorial motion without heavy autoplay video risk, zero gratuitous hover lifts, scales, or animated arrows (Anti-AI Rules #17 and #18). |
| **Icons** | **Minimal bespoke inline SVG only** (hamburger, close) or clean text labels | **NO `lucide-react`**, NO sparkle icons, NO emojis, NO checkmark bullets (Anti-AI Rules #13 to #16). |
| **Typography** | **`next/font/google`: `Source Serif 4` + `Source Sans 3`** *(or `Fraunces` + `Figtree`)* | Zero `Inter`, `Geist`, or `Space Grotesk` (Anti-AI Rule #27). Explicitly endorsed by `rules/ui-design-rules.md` Rule #11. Slight negative tracking (`-0.015em`) on large headings. |
| **Data** | Static typed module (`src/data/jimsData.ts`) | One source of truth for facts, verification statuses, menu clues, and conflicting hours. |
| **Hero Media** | **Option A (Preferred): Pictures with smooth CSS marquee** (`SkeletonImage` + `.webp`)<br>**Option B (Optional): Royalty-free muted loop video** (Pexels free Indian restaurant/curry/naan clips) with poster image, skeleton fallback, and `prefers-reduced-motion` static fallback | Fast LCP, reliable across mobile networks, honestly labelled as *illustrative imagery/footage*, never passed off as Jim's actual shop. |
| **Hosting** | **Vercel** (first-class Next.js support) or **Netlify** | HTTPS, instant preview URLs, zero-config App Router deploy. |

---

## 2. Target Project Structure

```text
jims-delhi-club/
├── README.md                  # Summary, setup, run, build, deploy & repo guide
├── plan.md                    # End-to-end execution roadmap
├── agent.md                   # Binding instructions for Codex / AI coding agents
├── arch.md                    # This file (architecture, tokens, routes, data schema)
├── answer.md                  # Assignment answers & build note draft
├── context.md                 # Full verified research dossier & image/video sources
├── rules/                     # Enforceable design & anti-AI-look rule sets
│   ├── anti-ai-look-rules.md  # 30 banned AI tells (highest visual veto)
│   ├── ux-design-rules.md     # Laws of UX constraints (Fitts, Hick, etc.)
│   └── ui-design-rules.md     # Erik D. Kennedy's 14 UI craft rules
├── sample/                    # Burma Burma UI/UX reference (inspiration ONLY)
│   ├── burmaburma-ui-ux.md
│   ├── burmaburma-desktop-hero.png
│   └── burmaburma-notice-board.png
├── assets/                    # Staging folder for royalty-free images / video / favicon
└── (Next.js App Router files created during Build phase)
    ├── next.config.ts
    ├── package.json
    ├── tsconfig.json
    ├── public/
    │   ├── images/            # Optimized royalty-free food imagery (.webp)
    │   └── videos/            # Optional short compressed .mp4 loop (if Option B chosen)
    └── src/
        ├── app/
        │   ├── layout.tsx     # next/font/google, metadata, skip link, Navbar + Footer
        │   ├── globals.css    # HSB-derived tokens, typography, marquee, skeletons
        │   ├── loading.tsx    # App Router route skeleton fallback (Anti-AI Rule #30)
        │   ├── page.tsx       # Main editorial homepage (/)
        │   ├── terms/
        │   │   └── page.tsx   # Real Terms of Service (/terms, Anti-AI Rule #28)
        │   └── privacy/
        │       └── page.tsx   # Real Privacy Policy (/privacy, Anti-AI Rule #29)
        ├── data/
        │   └── jimsData.ts    # Typed facts, hours (conflict flagged), menu clues, sources
        └── components/
            ├── Navbar.tsx        # Minimal sticky header (Home, About, Menu, Visit, Contact)
            ├── Footer.tsx        # Deep green footer with /terms, /privacy, credit, disclaimer
            ├── SkeletonImage.tsx # Aspect-locked image wrapper with calm skeleton loader
            ├── PhotoMarquee.tsx  # Smooth picture marquee strip (pauses on hover & reduced motion)
            ├── Hero.tsx          # 1. HOME / HERO (PhotoMarquee OR optional muted loop video)
            ├── About.tsx         # 2. ABOUT (short grounded story + walk-in/FSA Pass facts)
            ├── MenuPreview.tsx   # 3. MENU (filterable hairline ledger, labelled illustrative)
            ├── VisitUs.tsx       # 4. VISIT US (address, directions, hours + conflict note)
            └── ContactAction.tsx # 5. CONTACT & ACTION (Instagram, Maps, copy address; no fake phone/apps)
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

## 5. Exact Assignment Scope (Lean Single-Page + Legal Routes Only)

Keep the build **strictly scoped to the Logout Spells assignment brief**. Do **NOT** invent extra marketing pages (no Blog, Recipes, Shop, Press page, Catering, Careers, Newsletter band, or Locations directory) and do **NOT** pad the homepage with filler sections.

The main page (`/`) has **exactly the 5 content sections asked for in Step 2** (plus minimal header and footer, and subtle concept disclosure):

1. **Navbar (`64px` desktop / `56px` mobile):** Wordmark top-left linking to `/`, anchor links (`About`, `Menu`, `Visit`, `Contact`), and single primary CTA (`@jims_delhi_club`, `>= 44px`). Mobile collapses to a standard hamburger drawer (`>= 48px` targets, `Escape` closes).
2. **HOME / HERO (`#home`):** Single all-out `<h1>`, concise identity line, 1 solid primary CTA (`Visit Us`) + 1 quiet secondary link (`View Menu`), paired with a **smooth horizontal picture marquee** (`PhotoMarquee` of royalty-free Indian street-food `.webp` photos with `SkeletonImage` loaders) **or** an optional muted compressed royalty-free Indian restaurant loop video with poster fallback. Always include a quiet caption noting *"Illustrative imagery"*.
3. **ABOUT (`#about`):** Short, research-grounded 50/50 split introducing James Ferrie, lockdown meal kits, late-2021 Albert Street opening, green exterior, orange and blue interior, and essential real-world context woven in naturally (walk-in only, around 4 counter seats, no delivery apps, FSA / Dundee City Council Pass on 14 May 2026). Optional `<details>` accordion for the verified vs. needs-checking source notes (Progressive Disclosure).
4. **MENU (`#menu`):** Clear flat disclosure banner stating menus rotate and items below are historical/illustrative clues, simple filter tabs (`All`, `Handhelds`, `Curries`, `Sides and Drinks`, identical footprint across states), and a **hairline editorial ledger list** (no 3-card row, no bento grid).
5. **VISIT US (`#visit`):** 2-column split with address (`72 Albert Street, Dundee, DD4 6QH`), Google Maps directions link, and ruled opening hours table flagging the **Friday 17:00 vs 18:00 directory conflict** plus a reminder to check Instagram before travelling.
6. **CONTACT & ACTION (`#contact`):** Clean, honest action band featuring only verified channels: **`@jims_delhi_club` on Instagram**, **Get Directions (Google Maps)**, and **Copy Address** (inline confirmation). Explicitly states no public phone number, email, booking form, or delivery app ordering is listed.
7. **Footer (`#102A1F`):** Wordmark, anchor links (`About`, `Menu`, `Visit`, `Contact`), minimal legal links (`Terms of Service`, `Privacy Policy`), concept disclaimer, and Unsplash/Pexels attribution.

*Minimal separate routes kept solely for Anti-AI-Look Rules #28 and #29:* **`/terms`** and **`/privacy`** (linked quietly in the footer only, never cluttering the top nav).

---

## 6. Legal Pages & Skeleton Loaders

- **`/terms` (`src/app/terms/page.tsx`):** Clean editorial legal page covering concept/non-affiliation status, accuracy disclaimer for menu/hours, intellectual property (original code, third-party trademarks belong to Jim's Delhi Club), and external links disclaimer.
- **`/privacy` (`src/app/privacy/page.tsx`):** Clean editorial privacy page confirming zero cookies, zero analytics trackers, zero user accounts, zero form submissions stored, and noting external links (Instagram, Google Maps) apply their own privacy policies.
- **`loading.tsx` + `SkeletonImage.tsx`:** Locks exact aspect ratio (`aspect-[4/3]`, `aspect-[4/5]`), displays a muted `#E2D9C6` skeleton block while downloading, and swaps smoothly once `onLoad` fires so pages never suffer layout shift or blank flashes.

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
