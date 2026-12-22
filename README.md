# Jim's Delhi Club — Concept Website (Logout Spells Tech Intern Assignment)

An independent, responsive **Next.js (App Router)** concept website for **Jim's Delhi Club**, a walk-in Indian-inspired street-food micro-deli at **72 Albert Street, Stobswell, Dundee, DD4 6QH**.

> **Disclaimer:** This is an unofficial concept study for the Logout Spells Tech Intern Assignment. It is not affiliated with, endorsed by, or published as the official website of Jim's Delhi Club.

- **Live Website:** [`https://jim-azure.vercel.app/`](https://jim-azure.vercel.app/)
- **Repository:** [`https://github.com/Ashutxshj/jim`](https://github.com/Ashutxshj/jim)

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` for a production build and `npm run start` to serve it locally.

## Pages & Features

- **`/` (Home):** Full-bleed atmospheric hero with custom `HeritageCrest` SVG badge, dark scrim, `TileDivider` geometric strip, smooth `PhotoMarquee` reel (hover to pause), About split, 2x2 dish showcase band, filterable Menu preview, Visit panel with privacy-friendly click-to-load map, press & FSA Pass (`14 May 2026`) verification ledger, and Contact & Action band.
- **`/about`:** Research-grounded story of James Ferrie, lockdown meal kits to late-2021 Albert Street shop, illustrative counter scene, press coverage, and full verified vs. needs-checking matrix.
- **`/menu`:** Dedicated filterable menu page (`All Clues`, `Handhelds`, `Curries`, `Sides & Drinks`) with dish photography and clear historical/illustrative disclosures.
- **`/visit`:** Address (`72 Albert Street, Dundee, DD4 6QH`), Google Maps directions, copy-address button, click-to-load interactive map, and reported hours table flagging the Friday `5pm vs 6pm` directory conflict.
- **`/contact`:** Verified channels only (`@jims_delhi_club` Instagram, Google Maps directions, copy address) with crisp bespoke inline SVG symbols and an honest note that no public phone, email, or delivery apps are listed.
- **`/terms` & `/privacy`:** Minimal legal pages covering non-affiliation, accuracy disclaimers, illustrative imagery, and zero-tracking privacy practices.
- **Sticky Storefront-Green Navbar & Walk-In Info Sheet:** Custom framed plaque wordmark (`PlaqueWordmark`), active route states, mobile drawer (`Escape` closes), and a crisp right-hand **Walk-In Info** action modal explaining walk-in-only rules, hours, directions, and `@jims_delhi_club`.

## Honesty & Attribution Notes

- Menu examples, rough price clues, and reported opening times are clearly marked as historical or reported. Always verify live hours and menus on [`@jims_delhi_club`](https://www.instagram.com/jims_delhi_club/).
- Food photographs and the small green/orange/blue counter visual in `public/images/` are **AI-generated illustrative imagery**, never presented as actual photographs of Jim's Delhi Club.
- UI/UX structure draws high-level inspiration from [`burmaburma.in`](https://burmaburma.in/) (sticky bar, framed plaque logo, action modal, divider strips) and [`anjappar.com`](https://www.anjappar.com/) (full-bleed hero, 2x2 food showcase, 4-column heritage footer) while built with original code, copy, bespoke SVG marks, and Jim's Delhi Club's own Stobswell storefront palette.

## Stack

Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, `Source Serif 4`, and `Source Sans 3`. Zero generic icon libraries (all social and UI symbols are bespoke inline SVGs).
