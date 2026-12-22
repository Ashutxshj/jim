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

## Phase 3: Scaffold & Assets (Next — ~1.5 hrs)
- [ ] Initialize web app inside this repo (`Vite + React + TypeScript + Tailwind CSS v4` — see `arch.md`).
- [ ] Configure Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `DM Mono`) and CSS custom property tokens (`#F6F1E7`, `#1B4332`, `#D96B27`, `#1F5F8B`, `#1D1B18`).
- [ ] Download 5–8 high-quality royalty-free food photographs from Unsplash/Pexels (links in `context.md`), resize/convert to `.webp`, save in `public/images/`, and track photographer credits for the footer.
- [ ] Create typed `src/data/jimsData.ts` encoding verification status (`verified` / `reported` / `historical` / `conflicting`) directly on menu & hours data.

## Phase 4: Build Responsive UI (Next — ~3–4 hrs)
- [ ] Build slim honest concept banner (`Concept exercise — not the official website`).
- [ ] Build sticky `Navbar` with mobile slide-over drawer.
- [ ] Build `Hero` — expressive serif typography, real Dundee/Delhi micro-deli positioning, warm photography (with subtle illustrative label), dual CTAs.
- [ ] Build editorial `Ticker` strip (`Walk-In Only · ~4 Counter Seats · No Delivery Apps · FSA Pass`).
- [ ] Build `About` section grounded strictly in verified press (James Ferrie, lockdown → 2021, Albert Street).
- [ ] Build `MenuPreview` with category filters (`All`, `Handhelds`, `Curries & Specials`, `Sides & Drinks`) and clear *Past Favourites / Illustrative* banner.
- [ ] Build `HowItWorks` ("Before You Queue") 4-card section highlighting walk-ins, tiny counter, no delivery apps, sells out fast.
- [ ] Build `TrustStrip` (FSA Pass 14 May 2026 + press mentions + hedged Google rating note).
- [ ] Build `VisitUs` (address copy button + Google Maps link + Instagram CTA + hours table flagging Friday conflict).
- [ ] Build deep green `Footer` (navigation, links, concept disclaimer, image attribution).

## Phase 5: Polish, Accessibility & Visual QA (Next — ~1.5 hrs)
- [ ] Check responsive layouts at `375px`, `390px`, `768px`, `1024px`, and `1440px` — fix wrapping, overflow, touch targets, and image cropping.
- [ ] Verify contrast ratios (WCAG AA >= 4.5:1), focus states, keyboard nav, `alt` text, and `prefers-reduced-motion`.
- [ ] Run `npm run build` and inspect for zero TypeScript/console errors.
- [ ] Confirm zero invented facts, zero broken links, zero unattributed photos, zero fake booking/order buttons.

## Phase 6: Deploy & Submit (Final — ~1 hr)
- [ ] Push repository to GitHub (public repo) with updated `README.md` run instructions.
- [ ] Deploy live site to Vercel or Netlify and test the live URL on a real phone + desktop browser.
- [ ] Finalize the Short Build Note in `answer.md` with real tools used, real lessons/bugs, live URL, and next-day improvements.
- [ ] Submit all 3 deliverables via `https://www.logoutspells.com/forms/application-for-tech-intern`:
  1. Live website link
  2. GitHub repository link
  3. Short build note
