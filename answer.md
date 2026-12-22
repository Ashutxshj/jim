# Assignment Answers — Jim's Delhi Club (Logout Spells Tech Intern Challenge)

This document answers every prompt in the Logout Spells brief directly, clearly, and honestly — ready to copy/adapt into the submission form's build note and walkthrough.

---

## Part A: "Before You Start Building" (The 3 Required Questions)

### 01. What makes Jim's Delhi Club feel different?

Most Indian restaurants in UK cities compete on sprawling 80-item menus, plush tablecloths, or late-night delivery apps. **Jim's Delhi Club does the exact opposite — and that restraint is its superpower:**

- **Micro-deli intimacy:** A tiny storefront at 72 Albert Street in Stobswell (Dundee) with a **green exterior**, a vibrant **orange-and-blue interior**, and roughly **four seats at a wooden counter**. It feels like a neighbourhood secret, not a chain.
- **Inventive Indian-Scottish street-food DNA:** Run by self-taught Dundonian chef **James ("Jim") Ferrie** (who grew it out of lockdown meal kits into a physical shop in late 2021). Instead of a conventional curry-house format, it pairs bold Indian flavours with tactile street-food formats — famously things like the **Butter Chicken Naanwich** (sourdough naan, butter chicken, mozzarella, mango chutney, coriander), keema kati rolls, tikka toast, rotating curries, and occasional Mexican-inspired twists ("chacos").
- **Short, rotating menus that sell out:** A concise board (reportedly rotating monthly) keeps quality sharp, creates anticipation around Instagram drops, and rewards turning up early when the shutters rise.
- **Zero third-party delivery, all community:** Jim intentionally skips Deliveroo / Just Eat / Uber Eats in favour of direct counter trade, queues outside, and genuine banter with regulars.
- **Accessible & trusted:** Budget-friendly street-food prices (reported around **£1–£10**), strong local press (*The Courier*, *The Skinny*, *Harden's*), glowing local reviews, and a **Food Standards Agency / Dundee City Council "Pass"** hygiene inspection (**14 May 2026**).

**Design implication:** The site should *not* look like a generic fine-dining curry template with fake gold filigree. It should pair **editorial calm, structured storytelling, and tactile warmth** (inspired by Burma Burma's layout rhythm in `/sample`) with **Dundee neighbourhood character** — storefront green, warm orange/saffron, cobalt/teal ink accents, and unpretentious straight-talking copy.

---

### 02. What should a first-time customer be able to do on the website?

Because Jim's Delhi Club **has no standalone website, takes no bookings, and uses no delivery apps**, a first-time visitor arrives with five urgent practical questions. Within 10 seconds on mobile, they should be able to:

1. **Grasp the concept instantly:** Understand in one glance that this is a small, walk-in Indian-Scottish street-food micro-deli in Stobswell, Dundee — not a sit-down banquet restaurant or a Deliveroo kitchen.
2. **Check "How it works" before travelling:** See the **walk-in only / ~4 counter seats / takeaway-heavy / no delivery apps / sells out fast** rules upfront so nobody leaves disappointed.
3. **Preview the food & price vibe:** Browse the rotating-board format and clearly labelled **past favourite examples** (naanwich, kati roll, curries, lassi, dietary cues, rough £1–£10 band) without being misled that every item is guaranteed today.
4. **Find the shop & plan a visit:** Copy or tap the address (`72 Albert Street, Dundee, DD4 6QH`), open **Google Maps directions** in one click, and view reported opening days/hours alongside an honest *"Confirm live hours & sell-outs on Instagram"* nudge.
5. **Jump straight to live updates (`@jims_delhi_club`):** Because Instagram is Jim's real-time menu board and noticeboard, the primary digital CTA should lead cleanly to `@jims_delhi_club` — plus display real trust markers (**FSA Pass — 14 May 2026**, local press mentions).

*(Explicitly **omitted** on purpose: fake "Book a Table" forms, fake "Order Online / Add to Cart" checkouts, fake phone numbers, fake email forms, or invented customer quotes — none of those match the verified real business.)*

---

### 03. Which details have you verified — and what still needs checking?

| Category | Verified / Strongly Corroborated | Needs Live Verification Before Official Use |
| --- | --- | --- |
| **Identity & Location** | Name (*Jim's Delhi Club*), address (`72 Albert Street, Dundee, DD4 6QH`, Stobswell), Instagram handle (`@jims_delhi_club`), no standalone official website found. | Confirm whether any new website/link-in-bio page launched recently. |
| **Food Hygiene** | Scotland FHIS status **"Pass"** via Dundee City Council / Food Standards Agency; inspected **14 May 2026** (Restaurant/Café/Canteen). | Re-check `ratings.food.gov.uk` periodically for any newer inspection. |
| **Origin & Vibe** | Founder James ("Jim") Ferrie, lockdown meal-kit origin, physical opening late 2021, green exterior, orange & blue interior, ~4 counter seats, walk-in only, no Just Eat/Deliveroo/Uber Eats (*The Courier*, *The Skinny*, *Harden's*). | Confirm whether seating layout, interior paint, or takeaway/ordering policy changed since last press feature. |
| **Opening Hours** | Multiple sources agree it operates select days (closed early week, open mid/late week, sells out fast). | **Conflicting hours** across directories (e.g., Wed–Sat reported by Staycation with Fri `12:00–18:00`; Wanderlog cites Fri closing around `17:00`; older press cites `Thu–Sat`). **Must confirm live on `@jims_delhi_club` / Google Maps.** |
| **Current Menu & Prices** | Concise rotating (often monthly) board; historical press mentions Butter Chicken Naanwich, Keema Kati Roll, Chicken Tikka Toast, Veggie Curry (~£6.50), Munro Special (~£9.00), sides (£3–£6), mango lassi, tacos ("chacos"), rough £1–£10 band. | **Exact dishes, prices, spice levels, and dietary/allergen labels for this month** are unverified — must be checked directly on `@jims_delhi_club` or in-shop. Labelled as *Past Favourites / Illustrative* on the site. |
| **Contact Details** | No public phone number, email address, or Facebook business page found; Instagram is primary channel. | Double-check Google Maps & Instagram bio for any phone/email or catering inquiry address. |
| **Ratings & Reviews** | Google Maps reported around **5.0 / 5.0** across **~78–85+ reviews** in secondary listings. | Verify exact live Google rating and review count before printing exact numbers. |
| **Photography** | No licensed press/restaurant photography rights obtained. | All site photos must be **royalty-free (Unsplash/Pexels) or clearly labelled illustrative visuals** — never passed off as Jim's actual shop photography. |

---

## Part B: Submission Deliverables Checklist

1. **Live Website Link:** *(To be filled after deploy to Vercel / Netlify — test on mobile `390px` & desktop `1440px`.)*
2. **Source / GitHub Repository:** This repository (`jims-delhi-club`) with clear run instructions in `README.md`.
3. **Short Build Note:** Draft template below — update with your real final screenshots, bugs fixed, and deploy URL after building!

---

## Part C: Draft Short Build Note (Update After Build)

> **Replace bracketed placeholders once the site is built & deployed.**

- **Approach & Workflow:**
  1. Researched Jim's Delhi Club across the brief, Food Standards Agency records, *The Courier*, *The Skinny*, *Harden's*, and local directories — separating verified facts from historical clues and conflicting hours (`context.md`, `answer.md`).
  2. Audited `https://burmaburma.in/` for editorial UI/UX inspiration — capturing desktop screenshots and extracting layout rhythm, typography hierarchy, spacing, and hospitality storytelling cues into `/sample/` (strictly as inspiration, **not** copying assets, code, or brand copy).
  3. Planned architecture (`arch.md`), build checklist (`plan.md`), and agent guidelines (`agent.md`) so the website could be crafted cleanly and honestly with zero invented claims.
  4. Built, tested on mobile and desktop viewports, and deployed to `[Vercel / Netlify URL]`.
- **AI Tools Used:**
  - Antigravity (research synthesis, UI/UX audit & screenshots via browser subagent, planning & repo documentation)
  - Codex / `[other AI tool used during build]` (implementation, responsive polish, QA)
- **What I Learned:**
  - Real-world small hospitality sites often *don't* need booking widgets or delivery integrations — honoring Jim's walk-in, Instagram-driven, sell-out-fast model made the UX far more honest and useful than forcing a generic restaurant template.
  - Cross-checking third-party directories immediately exposed conflicting Friday closing times (`17:00` vs `18:00`) and outdated menu clues, proving why verification beats scraping blindly.
- **What Went Wrong / Friction Points:**
  - `[Add 1–2 real hurdles you hit while building/deploying and how you solved them — e.g., font loading, image aspect ratios, mobile drawer overflow, Instagram embed restrictions.]`
- **What I'd Improve With One More Day:**
  - Verify the live monthly menu board and exact opening hours directly with `@jims_delhi_club` (if commissioned by the real business).
  - Add a tiny CMS/JSON-driven "This Month's Board" + "Sold Out Today" toggle that Jim could update in 15 seconds from his phone without touching code.
  - Replace illustrative royalty-free photography with real on-site photos of the green Albert Street storefront, orange-and-blue interior, and freshly pulled sourdough naanwiches.
  - Add interactive Google Maps embed (privacy-friendly click-to-load) and Lighthouse accessibility/performance audit tweaks (`95+` across all categories).
