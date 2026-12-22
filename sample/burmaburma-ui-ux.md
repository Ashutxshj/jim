# Burma Burma UI/UX Reference Audit (`https://burmaburma.in/`)

> **Important Ground Rule (Logout Spells Assignment):**
> This folder (`sample/`) exists strictly for **UI/UX design inspiration** — studying layout rhythm, typographic hierarchy, warmth, section pacing, motif consistency, and mobile drawer structure.
> **Do NOT copy Burma Burma's brand name, mascot, text copy, images, cultural motifs verbatim, or proprietary code.** Build an **original** design tailored to **Jim's Delhi Club** (72 Albert Street, Stobswell, Dundee — green exterior, orange & blue interior, walk-in Indian-Scottish street-food micro-deli).

---

## 1. Saved Visual Screenshots in `/sample`
- [`burmaburma-desktop-hero.png`](./burmaburma-desktop-hero.png) — Desktop `1440×900` hero, fixed teal navbar, centered emblem & display headline, patterned divider strip, and `"About Us"` section peek.
- [`burmaburma-notice-board.png`](./burmaburma-notice-board.png) — Desktop `1440×900` Notice Board editorial highlight band (blush-pink scalloped band with repeating ticker and 3 tall poster cards).

*(Note: Full inspection also covered `/our-food`, `/locations`, the `"Book Table"` modal, and mobile `390×844` drawer navigation.)*

---

## 2. Observed Design System (Reference Only)

### Color Palette Extracted
| Role | Hex | Usage on Burma Burma |
| --- | --- | --- |
| Primary Brand Teal | `#2b5d78` | Sticky navbar, footer, decorative borders, newsletter popup |
| Muted Slate Blue | `#bfced6` | Mobile drawer sub-links / secondary contrast on dark |
| Burnt Orange / Terracotta | `#ea6624` | CTAs, city picker pills, divider dots, heading highlights |
| Warm Amber | `#ec921d` | Inline accent links (e.g., Instagram handle) |
| Crimson Red | `#ca392a` | Secondary modal button & ring accents |
| Deep Emerald / Forest | `#12635b` | Secondary ring motif accents |
| Blush Pink | `#e5c8bf` | Notice Board marquee & newsletter band surface |
| Espresso Brown | `#3f210a` | High-contrast ink & button on blush-pink bands |
| Warm Cream | `#faf5ea` | Reservation modal background surface |
| Surfaces & Ink | `#ffffff`, `#f5f5f5`, `#121212`, `#333333` | Clean editorial body backgrounds & dark copy |

### Typography Observed
- Loaded families: **Anek Devanagari**, **Anek Latin**, **Inter**, **Poppins**, **Young Serif**, **Lora**, **Fragment Mono**.
- **Hero H1:** `64px` (`lh 64px`), weight `600–700`, tight centered balance (`40px` tablet / `25px` mobile preset).
- **Section H2:** `24px–28px`, weight `600–700`, flanked by small repeating decorative stamps.
- **Nav & UI Labels:** `16px` desktop / `12–13px` compact, weight `600`.
- **Body Copy:** `16px–18px`, generous whitespace, dark charcoal on light cream/white.

---

## 3. Section-by-Section Homepage Rhythm (Top → Bottom)
1. **Fixed Top Navbar (`64px` desktop / `51px` mobile):** Plaque-framed wordmark left, 5 clean links centered, high-contrast white pill CTA right (`Book Table`).
2. **Full-Bleed Hero:** Atmospheric backdrop with soft scrim, centered emblem + bold 2-line display H1, capped by a **full-width geometric/floral divider strip**.
3. **About Us + Photo Strip:** Centered heading flanked by small motifs → 4-column rounded (`8–15px`) photo carousel with circular prev/next buttons (dots on mobile).
4. **Notice Board Band:** Contrasting tinted band with **scalloped edges + scrolling marquee ticker**, housing 3 tall graphic poster cards.
5. **Awards / Press Row:** Centered gratitude heading + horizontal strip of monochrome/circular press & award badges.
6. **Locations Grid:** 4-column interior photography cards with distinctive corner treatments + `"View more"` link.
7. **Promo Ribbon + Feature Hero:** High-energy full-width strip leading into a dark-overlay editorial feature banner.
8. **Culture / Editorial Card:** Wide rounded inset photo card (`border-radius: 20px`) with an asymmetric pill arrow button.
9. **Social / Instagram Grid:** Centered `@handle` heading with accent link color + 3-column post grid.
10. **Newsletter / Closing Band:** Patterned tinted 2-column split (headline left, input + solid dark button right).
11. **Deep Brand-Color Footer:** Brand mark + founder note top, hairline divider (`rgba(255,255,255,0.15)`), address + 2 link columns middle, legal + partner icons bottom.

---

## 4. What to Borrow (Adapt) vs. What to Avoid for Jim's Delhi Club

> **Rule Precedence:** Whenever a pattern observed on `burmaburma.in` conflicts with [`../rules/`](../rules/) (`anti-ai-look-rules.md`, `ux-design-rules.md`, `ui-design-rules.md`), **`/rules/` ALWAYS wins.**

### Borrow & Reinterpret (Original Implementation!)
- **Tactile visual framing:** A thin, original **geometric/tile border strip** separating hero from body (using **storefront green `#1B4332` + restrained burnt orange `#C85A17`**, keeping palette minimal and flat).
- **Editorial section rhythm:** Alternate atmospheric hero band, airy warm paper canvas (`#F6F1E7`), quiet tinted divider strip, ruled press ledger, and deep storefront green footer (`#102A1F`).
- **Low-friction sticky header:** Simple wordmark top-left linking to `/`, 3 to 4 clean anchor links center, 1 high-contrast action button right (`>= 44px`).
- **Clean mobile drawer hierarchy:** Bold parent links in white (`>= 48px` tap targets), quieter secondary links below, single pinned action at bottom, `Escape` closes drawer.
- **Hairlines & flat tonal elevation:** `1px` architectural rules and subtle tinted surfaces (`#ECE5D6`), sharp/tight `0px to 4px` radii, zero heavy shadows.
- **Warm editorial serif + humanist sans:** **`Source Serif 4` + `Source Sans 3`** (distinct from Burma Burma's `Anek` and avoiding banned `Inter` / `Geist` / `Space Grotesk`).

### Explicitly Avoid (Burma Burma Gaps + Anti-AI Rules)
- **NO 3 poster cards in a row** (violates `rules/anti-ai-look-rules.md` Rule #19; use an asymmetric split or ruled hairline ledger instead).
- **NO multi-hue rainbow spreads or soft `20px` rounding on every card** (Rules #3 and #10).
- **NO intrusive popup on load:** Burma Burma's floating newsletter popup covers ~50% of the mobile viewport on arrival.
- **DO include a real, scannable menu preview:** Burma Burma's `/our-food` page had only story copy with zero dishes or prices.
- **NO broken/clipped live Instagram iframes on mobile:** Link cleanly to `@jims_delhi_club` with reliable responsive layouts instead.
- **NO fake booking modal:** Jim's is walk-in only (~4 seats, no bookings).
- **Hero media alternative:** Replace Burma Burma's heavy autoplay video with either a **smooth picture marquee** of optimized local `.webp` photos (preferred) or a short, compressed, muted royalty-free Indian restaurant loop video with poster + skeleton loader (`rules/anti-ai-look-rules.md` Rule #30) and `prefers-reduced-motion` fallback.
