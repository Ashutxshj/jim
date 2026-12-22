# AGENT.md — Instructions for Codex & AI Coding Agents

Read this file first before writing or changing any code in this repository.

## Project Summary
We are building a **responsive, original concept website** for **Jim's Delhi Club** (`72 Albert Street, Dundee, DD4 6QH, Scotland`, Instagram `@jims_delhi_club`) as part of the **Logout Spells Tech Intern Assignment**.

## Required Reading (Read Before Coding)
1. **[`context.md`](./context.md)** — Full researched dossier on Jim's Delhi Club (verified facts, press clues, conflicting hours, menu clues, FSA hygiene inspection `14 May 2026`, and verified royalty-free image search links).
2. **[`answer.md`](./answer.md)** — Assignment answers to the 3 "Before You Start Building" prompts + verified vs unverified matrix + short build note draft.
3. **[`arch.md`](./arch.md)** — Technical architecture, recommended stack (`Vite + React + TypeScript + Tailwind CSS v4`), exact folder structure, design tokens, and data schema.
4. **[`plan.md`](./plan.md)** — End-to-end checklist from scaffold → build → QA → deploy → submit.
5. **[`sample/`](./sample/) — MANDATORY UI/UX REFERENCE FOR BUILDING THE FRONTEND:**
   - **[`sample/burmaburma-ui-ux.md`](./sample/burmaburma-ui-ux.md)** — Full UI/UX audit of `https://burmaburma.in/` (color tokens, typography hierarchy, section rhythm, navbar, cards, mobile drawer, plus real UX weaknesses to avoid).
   - **[`sample/burmaburma-desktop-hero.png`](./sample/burmaburma-desktop-hero.png)** — Desktop hero, sticky header, emblem, display headline, and patterned divider strip reference.
   - **[`sample/burmaburma-notice-board.png`](./sample/burmaburma-notice-board.png)** — Tinted editorial marquee / Notice Board highlight band & poster card reference.

> **How Codex must use `/sample`:**
> Inspect **both the screenshots and `sample/burmaburma-ui-ux.md`** before designing components so the website inherits Burma Burma's **editorial warmth, clear visual framing, section pacing, distinctive divider bands, crisp sticky navbar, and refined mobile drawer hierarchy**.
> **CRITICAL:** Do **NOT** clone Burma Burma's brand, copy, mascot, motifs verbatim, images, or code. Reinterpret those UX patterns **originally** for Jim's Delhi Club using Jim's real Dundee storefront palette (`#1B4332` storefront green, `#D96B27` interior orange, `#1F5F8B` subtle blue accent, `#F6F1E7` warm cream ground) and `Fraunces` + `Plus Jakarta Sans` typography.

---

## Non-Negotiable Ground Rules (Honor Always)
1. **Concept disclosure:** Clearly label the site as a *concept exercise for Logout Spells — not the official website of Jim's Delhi Club*. Do not imply affiliation or contact the restaurant.
2. **Never invent facts:**
   - Do **NOT** invent a phone number, email address, Facebook page, Deliveroo/Just Eat/Uber Eats link, or reservation booking form (Jim's has none publicly and intentionally runs walk-in only).
   - Do **NOT** invent customer testimonials, awards, or owner quotes.
   - Do **NOT** state historical press menu clues as guaranteed live dishes — badge them clearly as *"Past favourites / illustrative rotating board — check @jims_delhi_club for this month's live menu"*.
   - Flag the **opening hours conflict** clearly (Staycation lists Fri `12:00–18:00`; Wanderlog cites Fri closing ~`17:00`; older press cites Thu–Sat) and prompt visitors to confirm live on Instagram.
3. **Honest imagery:**
   - Use **royalty-free images** from Unsplash/Pexels (starting from links in `context.md`) or properly licensed local assets stored in `public/images/` as optimized `.webp`.
   - Include a clear micro-caption/footer credit noting imagery is **illustrative photography**, never actual photos of Jim's shop.
4. **Fix the UX pitfalls observed in `/sample`:**
   - No popup/modal blocking content on initial mobile load.
   - Include a genuinely useful, filterable **Menu Preview** (not story-only copy).
   - No fragile Instagram iframe embeds that clip at `390px` — use clean styled cards + direct `@jims_delhi_club` links.
   - Fast load: no heavy autoplay video hero.
5. **Originality & Code Quality:**
   - TypeScript strict mode clean (`npm run build` passes with zero errors).
   - Every section verified responsive at `375px`, `390px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow.
   - Respect `prefers-reduced-motion`, WCAG AA contrast (`>= 4.5:1`), visible focus states, semantic landmarks, and proper image `alt` text.

---

## Codex Build Workflow
1. Read `context.md`, `arch.md`, `plan.md`, and inspect every file in `sample/` (including viewing the `.png` screenshots).
2. Scaffold `Vite + React + TypeScript + Tailwind CSS v4` right inside this repo root (keep existing `.md` files and `sample/` intact!).
3. Put all typed facts and verification badges inside `src/data/jimsData.ts`.
4. Download & optimize royalty-free food photos into `public/images/` and record photographer credits for the footer.
5. Build modular components matching `arch.md` (`Navbar`, `Hero`, `Ticker`, `About`, `MenuPreview`, `HowItWorks`, `TrustStrip`, `VisitUs`, `Footer`).
6. Run `npm run build`, inspect mobile (`390×844`) and desktop (`1440×900`) renders, fix any layout/contrast issues, and tick off completed items in `plan.md`.
7. Update `README.md` with exact deployed URL & final run commands, and update Part C of `answer.md` with your real build notes.
