# AGENT.md: Instructions for Codex and AI Coding Agents

Read this file first before writing or changing any code in this repository.

## Client Identity vs. Inspiration Boundary (READ FIRST)
- **THE WEBSITE YOU ARE BUILDING IS 100% FOR:** **Jim's Delhi Club** (Dundee, Scotland)
  - Address: `72 Albert Street, Dundee, DD4 6QH, Scotland` (Stobswell)
  - Instagram: `https://www.instagram.com/jims_delhi_club/` (`@jims_delhi_club`)
  - Research sources to rely on: [`context.md`](./context.md) (synthesizing Instagram lead, *The Courier* review, *The Skinny*, *Harden's*, Food Standards Agency Pass `14 May 2026`, and local directories)
- **BURMA BURMA (`sample/`) IS UI/UX INSPIRATION ONLY:**
  - Study only its **layout rhythm, warm hospitality pacing, clear navigation, divider strips, and mobile drawer hierarchy**.
  - **NEVER** include any Burma Burma name, mascot, Burmese/tea-room copy, Khow Suey references, Indian city names, newsletter popup, reservation modal, images, or code anywhere in the Jim's Delhi Club website.
  - Every headline, dish clue, link, address, color choice (storefront green + restrained burnt orange), and CTA on the finished site must belong **exclusively to Jim's Delhi Club in Dundee**.

## Project Summary
We are building a **responsive, original concept website** for **Jim's Delhi Club** (`72 Albert Street, Dundee, DD4 6QH, Scotland`, Instagram `@jims_delhi_club`) as part of the **Logout Spells Tech Intern Assignment**.

## Required Reading (Read Before Coding)
1. **[`context.md`](./context.md)**: Full researched dossier on Jim's Delhi Club (verified facts, press clues, conflicting hours, menu clues, FSA hygiene inspection `14 May 2026`, and verified royalty-free image search links).
2. **[`answer.md`](./answer.md)**: Assignment answers to the 3 "Before You Start Building" prompts, verified vs unverified matrix, and short build note draft.
3. **[`arch.md`](./arch.md)**: Technical architecture, **Next.js (App Router, TypeScript) + Tailwind CSS v4**, exact folder structure, HSB-derived design tokens, routes (`/`, `/terms`, `/privacy`), picture marquee / optional royalty-free video hero, skeleton loaders, and data schema.
4. **[`plan.md`](./plan.md)**: End-to-end checklist from scaffold through build, QA, deploy, and submit.
5. **[`rules/`](./rules/) (BINDING DESIGN AND ANTI-AI-LOOK CONSTRAINTS):**
   - **[`rules/anti-ai-look-rules.md`](./rules/anti-ai-look-rules.md)**: 30-item checklist of banned AI template tells. **Zero exceptions.**
   - **[`rules/ux-design-rules.md`](./rules/ux-design-rules.md)**: Laws of UX constraints (Fitts's Law, Hick's Law, Progressive Disclosure, Jakob's Law, Miller's Law).
   - **[`rules/ui-design-rules.md`](./rules/ui-design-rules.md)**: Erik D. Kennedy's 14-point UI craft pass (grayscale first, double whitespace, HSB single hue, text-on-image safety, paired up-pop/down-pop hierarchy, zero-reflow states).
6. **[`sample/`](./sample/) (MANDATORY UI/UX INSPIRATION REFERENCE):**
   - **[`sample/burmaburma-ui-ux.md`](./sample/burmaburma-ui-ux.md)**: Audit of `https://burmaburma.in/` (color tokens, typography hierarchy, section rhythm, navbar, mobile drawer, plus real UX weaknesses to avoid).
   - **[`sample/burmaburma-desktop-hero.png`](./sample/burmaburma-desktop-hero.png)**: Desktop hero, sticky header, emblem, display headline, and patterned divider strip reference.
   - **[`sample/burmaburma-notice-board.png`](./sample/burmaburma-notice-board.png)**: Tinted editorial marquee / Notice Board highlight band reference.

> **How Codex must use `/sample` alongside `/rules`:**
> Inspect **both the screenshots and `sample/burmaburma-ui-ux.md`** for layout warmth, clear visual framing, section pacing, divider bands, sticky header clarity, and mobile drawer hierarchy.
> **Whenever `/sample` conflicts with `/rules`, `/rules` ALWAYS wins.** Specifically:
> - **Do NOT copy Burma Burma's 3-poster-cards-in-a-row layout** (violates Anti-AI Rule #19). Use an asymmetric layout, 2-column split, or hairline ledger list instead.
> - **Do NOT copy Burma Burma's brand, copy, mascot, motifs verbatim, images, or code.**
> - **Do NOT copy Burma Burma's heavy drop shadows, `20px` soft rounding on every card, multi-hue rainbow accents, or intrusive mobile popup.**

---

## Non-Negotiable Ground Rules (Business Honesty + Anti-AI Look)

### A. Business Honesty (Logout Spells Assignment)
1. Clearly disclose the site is a **concept exercise for Logout Spells and not the official website of Jim's Delhi Club**. Do not contact the restaurant or imply affiliation.
2. Never invent facts: no fake phone number, email, Facebook page, Deliveroo/Just Eat/Uber Eats link, reservation form, testimonials, awards, or owner quotes.
3. Label historical menu clues clearly as *"Past favourites / illustrative rotating board (check @jims_delhi_club for this month's live menu)"*.
4. Flag the opening hours conflict openly (Staycation lists Friday `12:00 to 18:00`; Wanderlog cites Friday closing around `17:00`; older press cites Thursday to Saturday).
5. Use **royalty-free Unsplash/Pexels photos** stored locally in `public/images/` as `.webp`, with a clear caption noting they are **illustrative photography**, never actual shop photos.

### B. Strict Anti-AI-Look Rules (Quick Gate from `rules/anti-ai-look-rules.md`)
- **NO** harsh gradients, **NO** pure `#FFFFFF` page background (use warm `#F6F1E7`), **NO** rainbow coloring, **NO** purple/black, **NO** neon, **NO** basic pastels, **NO** radial glowing orbs, **NO** glassmorphism / `backdrop-blur`, **NO** dot-grid backgrounds.
- **NO** heavy/soft drop shadows on cards (keep cards flat with crisp `1px` hairline borders), **NO** uniform `12 to 24px` rounded corners everywhere (use sharp `0px` or tight `2px to 4px` deliberate radii), **NO** colored `border-left` accent stripes.
- **NO** `lucide-react` or generic icon packs, **NO** sparkle SVGs, **NO** emojis anywhere in UI copy/headings/lists, **NO** checkmark bullets, **NO** animated bouncing/sliding arrows, **NO** lift/scale/glow hover animations (minimal color/underline only, zero layout reflow!).
- **NO** 3 feature cards in a row, **NO** bento grids, **NO** 3 pricing tiers, **NO** terminal/code window mockups.
- **NO** em dashes (`—`) anywhere in website copy! Restructure sentences with periods, commas, colons, or parentheses instead.
- **NO** `"It's not X, it's Y"`, `"X. Reimagined."`, or `"X, but Y"` copywriting formulas.
- **NO** `Inter`, `Geist`, or `Space Grotesk` fonts! Use **`Source Serif 4` + `Source Sans 3`** (or **`Fraunces` + `Figtree`**) with `-0.01em` to `-0.02em` tracking on large bold headings.
- **MUST include:** real **Terms of Service** (`/terms`), real **Privacy Policy** (`/privacy`), and **skeleton loaders** for loading images/data states (no spinners-only, no layout jumps).

### C. UX & UI Craft Gate (`rules/ux-design-rules.md` + `rules/ui-design-rules.md`)
- **Fitts's Law:** Touch targets `>= 44x44px` (`>= 48x48px` on mobile); `>= 8 to 12px` spacing (`16px` mobile) between clickable items.
- **Hick's Law:** Exactly 1 primary CTA per screen state (`Plan Your Visit` or `@jims_delhi_club`).
- **Progressive Disclosure:** Keep main view calm; reveal extra verification notes, press citations, and allergen details via clean accordions/expandables or tabs.
- **Jakob's Law:** Standard top nav (logo top-left links to `/`), standard hamburger drawer on mobile, `Escape` closes drawers, standard underline links, visible focus rings.
- **Miller's Law:** Chunk nav and lists into `3 to 5` items (strict ceiling `7`).
- **Grayscale + Double Whitespace + HSB:** Build layout hierarchy in grayscale first, double vertical padding/margins (`line-height: 1.5 to 1.75`), restrict palette to warm neutrals + **one storefront green hue (`#1B4332`) in HSB-derived shades**, plus one restrained burnt-orange action accent (`#C85A17`, honoring Jim's real orange interior) used sparingly.
- **Text on Images:** Never use raw text directly over busy photography and never use frosted-glass blur. Use a full-image dark overlay (`rgba(16, 42, 31, 0.45)`), an opaque solid box, or a subtle floor fade.
- **Paired Hierarchy:** Only ONE all-out "up-pop" title per page (`<h1>`); balance all other headings/labels with up-pop + down-pop levers.

---

## Strict Scope: Assignment Pages & Sections ONLY
Build **only what the Logout Spells brief asks for**. Do **NOT** add extra pages or filler sections (no Blog, Recipes, Shop, Press page, Catering, Careers, Newsletter band, Locations page, or Notice Board poster cards).
- Main homepage (`/`) contains **only the 5 required sections**:
  1. **Home / Hero** (`#home`)
  2. **About** (`#about`, including natural mention of walk-in only, ~4 seats, no delivery apps, FSA Pass `14 May 2026`, and an optional `<details>` source note)
  3. **Menu** (`#menu`, filterable hairline ledger, clearly labelled illustrative/historical)
  4. **Visit Us** (`#visit`, address, directions, reported hours + Friday conflict warning)
  5. **Contact & Action** (`#contact`, verified links only: `@jims_delhi_club`, Google Maps directions, copy address)
- Minimal footer-only legal routes (to satisfy `rules/anti-ai-look-rules.md` Rules #28 and #29 without adding nav clutter): **`/terms`** and **`/privacy`**.

## Codex Build Workflow
1. Read `context.md`, `arch.md`, `plan.md`, all 3 files in `rules/`, and inspect every file in `sample/` (including both `.png` screenshots).
2. Scaffold **Next.js (App Router, TypeScript, Tailwind CSS v4, `src/` directory)** in this repo root (keep `.md` docs, `rules/`, and `sample/` intact). Do **NOT** install `lucide-react`. Load `Source Serif 4` and `Source Sans 3` via `next/font/google`.
3. Create typed data in `src/data/jimsData.ts` with verification status tags (`verified` / `reported` / `historical` / `conflicting`).
4. Download royalty-free food photos from the verified links in `context.md`, convert to `.webp` inside `public/images/`, and build a smooth **`PhotoMarquee`** hero strip (preferred) OR optionally add a compressed, muted, royalty-free Indian restaurant loop video from Pexels (`public/videos/`) with poster + skeleton fallback + `prefers-reduced-motion` static fallback. Always label media as illustrative.
5. Build clean App Router routes: **`/`** (`src/app/page.tsx`), **`/terms`** (`src/app/terms/page.tsx`), **`/privacy`** (`src/app/privacy/page.tsx`), plus **`src/app/loading.tsx`** and **`SkeletonImage`**.
6. Run the **30-item Anti-AI audit**, **5 UX Laws checklist**, and **UI Design 10-step checklist** from `rules/` before finishing.
7. Run `npm run build`, visually verify `375px`, `390px`, `768px`, `1024px`, and `1440px` viewports, tick off `plan.md`, and update `README.md` + Part C of `answer.md`.
