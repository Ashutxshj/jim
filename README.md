# Jim's Delhi Club — Concept Website Repo (Logout Spells Tech Intern Assignment)

> **Disclaimer:** This is an **unofficial concept website project** created for the **Logout Spells Tech Intern Assignment**. It is not affiliated with, endorsed by, or published as the official website of Jim's Delhi Club.

A research-first repository and architecture blueprint for building a responsive, honest, editorial street-food website for **Jim's Delhi Club** — an independent Indian-Scottish micro-delicatessen at **72 Albert Street, Stobswell, Dundee, DD4 6QH** (`@jims_delhi_club`).

---

## Repository Contents

| File / Folder | Purpose |
| --- | --- |
| [`plan.md`](./plan.md) | Complete phased roadmap (research → UI/UX inspiration → build → QA → deploy → submit) |
| [`agent.md`](./agent.md) | Instructions & ground rules for **Codex / AI coding agents** (points to `/sample` for UI/UX reference) |
| [`arch.md`](./arch.md) | Technical architecture, recommended stack, HSB tokens, `/terms` & `/privacy` routes, skeletons & data schema |
| [`answer.md`](./answer.md) | Answers to every prompt in the Logout Spells brief (the 3 "Before You Start Building" questions, verification matrix & build note draft) |
| [`context.md`](./context.md) | Full research dossier on Jim's Delhi Club (verified facts, press clues, conflicting hours, FSA inspection `14 May 2026`, copyright-free image links) |
| [`rules/`](./rules/) | Enforceable design & craft rules: [`anti-ai-look-rules.md`](./rules/anti-ai-look-rules.md), [`ux-design-rules.md`](./rules/ux-design-rules.md), [`ui-design-rules.md`](./rules/ui-design-rules.md) |
| [`sample/`](./sample/) | UI/UX inspiration reference screenshots & design audit of [`burmaburma.in`](https://burmaburma.in/) (**for design inspiration only, never to copy**) |
| `assets/` | Staging folder for royalty-free images / favicon assets during the build |

---

## Verified Snapshot: Jim's Delhi Club
- **Address:** 72 Albert Street, Dundee, DD4 6QH, Scotland (Stobswell)
- **Instagram:** [`@jims_delhi_club`](https://www.instagram.com/jims_delhi_club/) *(primary live channel for menus, hours & sell-outs)*
- **Concept:** Walk-in Indian-Scottish street-food micro-deli founded by James ("Jim") Ferrie (lockdown meal kits → late 2021 shop)
- **Vibe:** Green storefront exterior, vibrant orange & blue interior, ~4 wooden counter seats, takeaway-heavy, no bookings, no Deliveroo/Just Eat/Uber Eats
- **Food Hygiene:** **Pass** — Food Standards Agency / Dundee City Council (inspected **14 May 2026**)
- **Menu & Hours:** Concise rotating (often monthly) board & variable hours — see [`context.md`](./context.md) and [`answer.md`](./answer.md) for what is verified vs. what still needs live checking.

---

## How to Start Building (Local Setup)

This repo currently holds the **research, plan, architecture, answers, agent guide, and UI/UX reference bundle** ready for **Codex** (or any AI coding tool) to scaffold and build the site.

### Option 1: Build with Codex / AI Agent
1. Open this folder (`jims-delhi-club`) in Codex / Cursor / Antigravity.
2. Prompt:
   > *"Read `agent.md`, `context.md`, `arch.md`, `plan.md`, all 3 files in `rules/`, and inspect all screenshots and notes in `sample/`. Build the responsive Jim's Delhi Club website following every anti-AI-look rule, UX law, UI rule, and honest verification label."*

### Option 2: Scaffold Manually (Next.js App Router from `arch.md`)
```bash
# Scaffold Next.js App Router (TypeScript + Tailwind CSS v4 + src/) into a temp folder if needed, then move files here so docs/rules/sample stay intact
npx create-next-app@latest jims-web --ts --tailwind --app --src-dir --eslint --no-import-alias
npm run dev
```

Once scaffolded:
- **`npm run dev`**: Start local dev server (`http://localhost:3000`)
- **`npm run build`**: Production build into `.next/`
- **`npm run start`**: Serve production build locally

### Deployment
Push to GitHub and connect to **Vercel** (zero-config Next.js App Router) or **Netlify**:
- Framework preset: `Next.js`
- Build command: `npm run build`

*(Update this section with your live URL once deployed.)*

---

## Assignment Submission Checklist
- [ ] **01 Live website link** (tested on mobile `390px` & desktop `1440px`)
- [ ] **02 GitHub repository** with source code & run instructions
- [ ] **03 Short build note** (finalize Part C in [`answer.md`](./answer.md))
- [ ] Submit via [`logoutspells.com/forms/application-for-tech-intern`](https://www.logoutspells.com/forms/application-for-tech-intern)

---

## Attribution & Ground Rules
- UI/UX reference in [`sample/`](./sample/) is inspired by [`burmaburma.in`](https://burmaburma.in/) strictly for studying layout rhythm, warmth, and hierarchy — **not** for cloning brand assets, copy, or code.
- Food imagery during build must use **royalty-free Unsplash/Pexels photos** (see links in [`context.md`](./context.md)) clearly marked as illustrative, never presented as actual photographs of Jim's Delhi Club.
