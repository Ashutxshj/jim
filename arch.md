# Architecture — Jim's Delhi Club Concept Website

> **Principle:** Simple, fast, honest, mobile-first, zero fake backend features. This is an editorial hospitality showcase for a small walk-in street-food counter in Dundee — not an e-commerce app.

---

## 1. Recommended Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| **Framework** | **Next.js (App Router)** *or* **Vite + React + TypeScript** | Vite + React + TypeScript + Tailwind gives ultra-fast builds, zero SSR headaches, and effortless static hosting on Vercel/Netlify (ideal for a 24-hour intern challenge). Next.js is also fine if preferred — stick to **one** cleanly. |
| **Styling** | **Tailwind CSS v4** (with semantic CSS custom properties in `src/index.css`) | Fast iteration, crisp design tokens, responsive utilities, clean print/focus styles. |
| **Motion** | **Framer Motion** (subtle reveals + drawer transitions) or lightweight CSS transitions | Respects `prefers-reduced-motion`, mirrors the refined calm pacing inspired by `/sample`. |
| **Icons** | **lucide-react** | Consistent thin-stroke icons (`MapPin`, `Clock`, `Instagram`, `ArrowUpRight`, `ShieldCheck`, `Utensils`, `X`, `Menu`). |
| **Typography** | **Google Fonts** — editorial display serif (e.g., `Fraunces` or `Playfair Display`) + clean geometric/humanist sans (e.g., `Plus Jakarta Sans` or `DM Sans`) | Pairs Burma Burma-inspired editorial warmth with sharp modern legibility on mobile. |
| **Data** | Static typed TypeScript module (`src/data/jimsData.ts`) | Easy to update monthly menu items, hours, and verification flags in one place without touching UI components. |
| **Images** | Local optimized `.webp` files in `public/images/` sourced from **Unsplash / Pexels** (royalty-free) | Zero broken hotlinks, predictable aspect ratios, fast LCP, honest "illustrative imagery" captions. |
| **Hosting** | **Vercel** or **Netlify** | One-click GitHub deploy, HTTPS, instant preview URLs for mobile QA & submission. |

---

## 2. Target Project Structure

```text
jims-delhi-club/
├── README.md                  # Summary, setup, run, build, deploy & repo guide
├── plan.md                    # End-to-end execution roadmap (24h timeline)
├── agent.md                   # Instructions for Codex / AI coding agents
├── arch.md                    # This file (architecture, tokens, components, data)
├── answer.md                  # Assignment answers & build note draft
├── context.md                 # Full verified research dossier & image sources
├── sample/                    # Burma Burma UI/UX reference screenshots & audit
│   ├── burmaburma-ui-ux.md    # Structured UI/UX breakdown & adaptation guide
│   └── *.png                  # Reference screenshots (for inspiration ONLY)
├── assets/                    # Optional downloaded royalty-free images / favicon drafts
└── (web app — created during Build phase)
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    ├── public/
    │   └── images/            # Optimized royalty-free food imagery (.webp)
    └── src/
        ├── main.tsx
        ├── index.css          # Theme variables, typography scale, grain/utilities
        ├── data/
        │   └── jimsData.ts    # Typed facts, hours (with conflict note), menu clues, sources
        ├── components/
        │   ├── Navbar.tsx     # Minimal sticky header + mobile slide-over drawer
        │   ├── Hero.tsx       # Full-bleed warm editorial hero + honest status pill
        │   ├── Ticker.tsx     # Subtle marquee / strip: Walk-In Only · Stobswell · FSA Pass
        │   ├── About.tsx      # Split editorial story (Jim Ferrie, 2021, Albert St vibe)
        │   ├── MenuPreview.tsx# Filterable rotating board preview (Clearly labelled illustrative)
        │   ├── HowItWorks.tsx # 3–4 crisp cards (No bookings, ~4 seats, No apps, Sells out fast)
        │   ├── VisitUs.tsx    # Address, copy-address, Maps link, hours + Instagram alert
        │   ├── TrustStrip.tsx # FSA Pass (14 May 2026), Press mentions (Courier/Skinny/Harden's)
        │   ├── Footer.tsx     # Clean multi-column footer + concept disclaimer + photo credit
        │   └── ConceptBadge.tsx # Unobtrusive "Concept site — not official" disclosure modal/bar
        └── App.tsx
```

---

## 3. Visual Design System (Original — Inspired by `/sample` + Real Shop Colours)

Burma Burma's **editorial elegance, cream warmth, framed photography, thin dividers, and calm pacing** meet Jim's Delhi Club's **actual Dundee storefront personality** (green exterior, orange & blue interior):

| Token | Role | Suggested Hex | Notes |
| --- | --- | --- | --- |
| `--bg-cream` | Primary page canvas | `#F6F1E7` | Warm paper ground (editorial calm) |
| `--bg-surface` | Cards / subtle bands | `#EFE7D8` | Tonal elevation instead of heavy drop shadows |
| `--brand-green` | Storefront primary accent (hero, dark bands, footer) | `#1B4332` | Honours Jim's real **green exterior** on Albert Street |
| `--brand-green-deep` | Dark ink/deep band | `#102A1F` | High-contrast dark anchor |
| `--brand-orange` | Warmth & spice highlight (badges, active pills, underlines) | `#D96B27` | Honours Jim's **orange interior** + Delhi street heat |
| `--brand-blue` | Secondary playful pop (verification tag, subtle border/chip) | `#1F5F8B` | Honours Jim's **blue interior** (use sparingly) |
| `--ink-primary` | Body & heading text on cream | `#1D1B18` | Warm charcoal, WCAG AA+ contrast |
| `--ink-muted` | Captions, disclaimers, metadata | `#5A554C` | >= 4.5:1 contrast on `#F6F1E7` |
| `--border-hairline` | Editorial rules & card dividers | `#D9CEBA` | Thin `1px` architectural lines |

**Typography:**
- **Display Serif:** `Fraunces` (optical size, expressive editorial curves for hero & section titles) — gives warmth and personality without feeling stiff or corporate.
- **Body / UI Sans:** `Plus Jakarta Sans` (weights 400, 500, 600, 700) — ultra-readable on phone screens for hours, prices, and disclaimers.
- **Optional Mono/Label Accent:** `DM Mono` or uppercase tracked sans (`tracking-[0.14em] text-xs`) for small editorial eyebrows (`72 ALBERT STREET · STOBSWELL`), verification tags, and dates.

---

## 4. Page Information Architecture & Scroll Rhythm

Single-page responsive scroll (with clean anchor links `#story`, `#menu`, `#how-it-works`, `#visit`) — ideal for a compact single-location deli where every visitor needs the same core facts quickly:

1. **Top Notice Strip (subtle, slim):** `Concept website for Logout Spells · Not affiliated with Jim's Delhi Club` (honest ground rule).
2. **Sticky Navbar:** Wordmark (`Jim's Delhi Club`), 3–4 links (`Story`, `Menu`, `How It Works`, `Visit`), and single high-contrast CTA button (`@jims_delhi_club ↗`). Mobile collapses into a clean full-height drawer.
3. **Hero (Above the Fold):** Full-bleed or asymmetric editorial split — rich food photography (with subtle caption: *Illustrative photo*), expressive serif headline capturing Indian-Scottish street food in Stobswell, concise subcopy (`Walk-in micro-deli · Green shopfront, big Delhi-Dundee flavour`), two CTAs (`Plan Your Visit` primary, `Past Menu Clues` secondary), and honest metadata line (`72 Albert St, DD4 6QH · Walk-in only`).
4. **Editorial Ticker / Fact Ribbon:** `WALK-IN ONLY` · `~4 COUNTER SEATS` · `NO DELIVERY APPS` · `ROTATING MONTHLY BOARD` · `FSA PASS · MAY 2026`.
5. **Our Story (`#story`):** Grounded in verified press — James Ferrie, lockdown meal kits → late-2021 Albert Street shop, Stobswell community spirit, green storefront / orange & blue interior. Zero invented anecdotes!
6. **Signature Formats & Rotating Menu Preview (`#menu`):**
   - Clear banner: **`Past Favourites & Illustrative Board`** — *"Jim rotates his concise menu regularly (often monthly). Check @jims_delhi_club for today's live dishes & prices."*
   - Filter tabs (`All`, `Handhelds`, `Curries & Specials`, `Sides & Drinks`) with smooth layout transition.
   - Editorial menu list/cards with thin hairline dividers (name, honest description clue, `Historical clue` or `~£6.50 reported` badge, dietary hint).
7. **Before You Queue (`#how-it-works`):** 4 clean tactile cards answering first-timer friction points:
   - *Walk-ins Only* (no reservations)
   - *Tiny Counter* (~4 wooden stools, mostly takeaway)
   - *No Delivery Apps* (not on Deliveroo / Just Eat / Uber Eats)
   - *Sells Out Fast* (turn up early, watch Instagram)
8. **Press & Trust Band:** Clean typographic citations (*The Courier*, *The Skinny*, *Harden's*) + verified **Food Standards Agency / Dundee City Council "Pass"** badge (inspected **14 May 2026**) + carefully hedged Google rating note (*~5.0 reported — verify live on Maps*).
9. **Visit Us (`#visit`):** Two-column layout:
   - Left: Address (`72 Albert Street, Dundee, DD4 6QH`), **Copy Address** button with toast feedback, **Open in Google Maps ↗** button, **Follow @jims_delhi_club ↗** button, and explicit *No phone/email publicly listed* note.
   - Right: **Typically Reported Opening Hours** table (Wed–Sat open, Sun–Tue closed) with clear warning badge noting the **Fri 5pm vs 6pm directory conflict** and a prompt to check Instagram before travelling.
10. **Footer:** Deep storefront green (`#102A1F`) — wordmark, quick links, Stobswell address, `@jims_delhi_club`, concept exercise disclaimer, and royalty-free photo attribution (Unsplash/Pexels).

---

## 5. Data Schema (`src/data/jimsData.ts`)

Every claim carries a `status` field so honesty is built into the code itself:

```ts
export type VerificationStatus = 'verified' | 'reported' | 'historical' | 'conflicting';

export interface MenuItem {
  id: string;
  name: string;
  category: 'handhelds' | 'curries' | 'sides-drinks';
  description: string;
  priceNote?: string;        // e.g. "~£6.50 (reported)"
  dietaryNote?: string;      // e.g. "Veg option reported"
  status: VerificationStatus;
  image?: string;
}

export interface HoursRow {
  day: string;
  hours: string;
  status: VerificationStatus;
  note?: string;
}
```

---

## 6. Quality, Performance & Accessibility Targets

- **Responsive Breakpoints:** Verify cleanly at `375px` (iPhone SE), `390px` (iPhone 14), `768px` (tablet), `1024px` (laptop), and `1440px` (desktop). Zero horizontal scroll (`overflow-x-clip`).
- **Accessibility:** Semantic HTML landmarks (`header`, `main`, `nav`, `section`, `footer`), `skip to content` link, >= 4.5:1 contrast, visible focus rings, `aria-label` on icon buttons, `prefers-reduced-motion` support, descriptive image `alt` text.
- **SEO & Social Meta:** Proper `<title>`, `<meta name="description">`, Open Graph tags, clean favicon (SVG monogram `JDC` in storefront green & orange).
- **Performance:** Local optimized WebP images with explicit `width`/`height` (zero CLS), font `display=swap`, zero bloated libraries.
