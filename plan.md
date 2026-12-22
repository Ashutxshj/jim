# Project Plan — Jim's Delhi Club Website (Logout Spells 24h Challenge)

> **Goal:** Deliver a polished, honest, mobile-first concept website for **Jim's Delhi Club** (72 Albert Street, Dundee, DD4 6QH) — complete with live link, GitHub repo, and thoughtful build note — within the 24-hour Logout Spells deadline.

---

## Phase 1: Research & Verification (Done)
- [x] Read Logout Spells brief carefully and extract every requirement & ground rule.
- [x] Research Jim's Delhi Club across FSA / Dundee City Council, *The Courier*, *The Skinny*, *Harden's*, and local directories.
- [x] Separate **verified facts** (address, `@jims_delhi_club`, FSA Pass 14 May 2026, green exterior, orange/blue interior, walk-in only, no delivery apps) from **historical clues** (menu items/prices) and **conflicting details** (Friday 5pm vs 6pm closing).
- [x] Record everything in [`context.md`](./context.md) and answer all 3 "Before You Start Building" prompts in [`answer.md`](./answer.md).
- [x] Source verified royalty-free image search & photo links (Unsplash / Pexels) — never invent URLs or pass stock off as real restaurant photos.

## Phase 2: UI/UX Inspiration & Reference Capture (Done / Saving)
- [x] Audit `https://burmaburma.in/` for layout rhythm, typography, spacing, warmth, hospitality cues, nav, and footer patterns.
- [x] Store reference screenshots and structured UI/UX analysis inside [`sample/`](./sample/) strictly as **design inspiration** (original design required — no copying Burma Burma's brand, code, copy, or assets).
- [x] Document architecture (`arch.md`), agent workflow (`agent.md`), and setup guide (`README.md`).

## Phase 3: Scaffold & Assets (Next, ~1.5 hrs)
- [ ] Initialize **Next.js (App Router, TypeScript, Tailwind CSS v4, `src/` dir)** inside this repo. **Do NOT install `lucide-react`.**
- [ ] Configure `next/font/google` (`Source Serif 4` and `Source Sans 3`, zero `Inter`/`Geist`/`Space Grotesk`) and HSB-derived CSS custom properties (`#F6F1E7`, `#ECE5D6`, `#1B4332`, `#102A1F`, `#C85A17`, `#1D1C19`) in `src/app/globals.css`.
- [ ] Download 5 to 8 high-quality royalty-free food photographs from Unsplash/Pexels (links in `context.md`), resize/convert to `.webp`, save in `public/images/` (and optionally grab a short muted royalty-free Indian food video clip from Pexels for `public/videos/` if not using the picture marquee). Track credits for the footer.
- [ ] Create typed `src/data/jimsData.ts` encoding verification status (`verified` / `reported` / `historical` / `conflicting`) directly on menu and hours data.

## Phase 4: Build Responsive UI (Lean Assignment Scope, ~3 to 4 hrs)
> **Scope rule:** Build **only the 5 homepage sections asked for in Step 2** (Home/Hero, About, Menu, Visit Us, Contact & Action) plus minimal footer-only `/terms` and `/privacy` routes. No extra pages or filler sections.

- [ ] Build `src/app/loading.tsx` and `SkeletonImage` component (aspect-ratio locked `#E2D9C6` skeleton loader, zero CLS, respects `prefers-reduced-motion`).
- [ ] Build slim honest concept notice strip (`Concept project for Logout Spells. Not the official Jim's Delhi Club website.`).
- [ ] Build sticky `Navbar` (logo top-left links to `/`, anchors `About`, `Menu`, `Visit`, `Contact`, 1 primary CTA, `>= 48px` mobile drawer targets, `Escape` closes drawer).
- [ ] Build **1. Home / Hero** (`#home`): single all-out `<h1>`, dark overlay/box/floor fade where text overlays imagery, 1 primary solid button + 1 quiet link, paired with **`PhotoMarquee`** of illustrative food photos or optional compressed muted royalty-free video loop.
- [ ] Build **2. About** (`#about`): short 50/50 split grounded strictly in verified press (James Ferrie, lockdown meal kits, late-2021 Albert Street, walk-in only, ~4 seats, no delivery apps, FSA Pass 14 May 2026) + optional `<details>` source note accordion.
- [ ] Build **3. Menu** (`#menu`): filterable **hairline editorial ledger** (NOT 3 cards in a row, NOT bento grid) with clear *Past Favourites / Illustrative* banner.
- [ ] Build **4. Visit Us** (`#visit`): address (`72 Albert Street, Dundee, DD4 6QH`), Google Maps directions link, and ruled hours table flagging the Friday 17:00 vs 18:00 conflict.
- [ ] Build **5. Contact & Action** (`#contact`): verified links only (`@jims_delhi_club` Instagram, Google Maps directions, copy address with inline confirmation) and honest note that no public phone, email, or delivery apps are listed.
- [ ] Build minimal footer-only **`/terms` (`src/app/terms/page.tsx`)** and **`/privacy` (`src/app/privacy/page.tsx`)** legal pages (required by Anti-AI Rules #28 and #29).
- [ ] Build deep green `Footer` (navigation, `/terms`, `/privacy`, concept disclaimer, photo/video attribution).

## Phase 5: Polish, Rule Audits & Visual QA (Next, ~1.5 hrs)
- [ ] Audit against all **30 items in `rules/anti-ai-look-rules.md`** (zero em dashes, zero `"It's not X, it's Y"`, zero emojis/icons/glow/glass/shadows/3-card rows/bento, `/terms` + `/privacy` + skeletons present).
- [ ] Audit against **`rules/ux-design-rules.md`** (Fitts `>=48px` mobile targets + `>=8px` gap, Hick 1 primary CTA, Progressive Disclosure, Jakob conventions, Miller `<=5` items per group).
- [ ] Audit against **`rules/ui-design-rules.md`** ¶13 (grayscale pass, doubled whitespace, paired hierarchy, HSB single hue, text-on-image safety, zero-reflow hover/selected states).
- [ ] Check responsive layouts at `375px`, `390px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow.
- [ ] Run `npm run build` and inspect for zero TypeScript/console errors.

## Phase 6: Deploy & Submit (Final — ~1 hr)
- [ ] Push repository to GitHub (public repo) with updated `README.md` run instructions.
- [ ] Deploy live site to Vercel or Netlify and test the live URL on a real phone + desktop browser.
- [ ] Finalize the Short Build Note in `answer.md` with real tools used, real lessons/bugs, live URL, and next-day improvements.
- [ ] Submit all 3 deliverables via `https://www.logoutspells.com/forms/application-for-tech-intern`:
  1. Live website link
  2. GitHub repository link
  3. Short build note
