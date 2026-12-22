# Anti "AI-Generated Look" Reference

Checklist of things our websites must NOT have. Anything on this list makes a
site look like it was churned out by an AI template. Audit every project
against this before shipping.

## Visual / Color

1. **Harsh gradients** — no loud multi-stop gradients on backgrounds, buttons, or text.
2. **Pure white background** — avoid flat `#fff`; use warm/tinted off-whites or a real palette.
3. **Rainbow coloring** — no multi-hue color spreads across cards/sections.
4. **Purple and black color scheme** — the default "AI startup" palette. Banned.
5. **Neon colors** — no electric cyan/magenta/lime accents.
6. **Basic pastel colors** — no washed-out default pastel sets.
7. **Radial orbs** — no blurred glowing radial-gradient blobs floating in backgrounds.
8. **Liquid glass** — no glassmorphism (backdrop-blur + translucent panels).
9. **Drop shadows** — no heavy/soft box-shadows on every card; keep elevation flat or use borders.
10. **Soft corner radius** — no default 12–24px rounding on everything; be deliberate (sharp or consistent small radii).
11. **Colored left stripe** — no accent border-left bars on cards/quotes/callouts.
12. **Dot grids** — no dotted/grid pattern backgrounds.

## Icons / Ornament

13. **Lucide icons** (or any generic icon pack sprinkled everywhere).
14. **Sparkle icons** — no ✨ / sparkle SVGs, especially near "AI" claims.
15. **Emojis** — no emojis in UI copy, headings, or lists.
16. **Checkmark bullets** — no ✓ / check-icon feature lists.
17. **Animated arrows** — no bouncing/sliding arrow micro-animations on CTAs or scroll hints.
18. **Hover animations** — no gratuitous lift/scale/glow on hover; keep hover states minimal (color/underline).

## Layout

19. **3 feature cards in a row** — the classic AI landing layout. Vary counts and structure.
20. **Bento grids** — no bento-box card mosaics.
21. **3 pricing tiers** — no Basic/Pro/Enterprise triptych with the middle one highlighted.
22. **Terminal window** — no fake terminal/code-window mockups as decoration.

## Content / Copy

23. **Em dashes** — no "—" in copy; restructure the sentence instead.
24. **"It's not X, it's Y" type text** — banned copywriting pattern (also "X. Reimagined.", "X, but Y").
25. **Fake testimonials** — no invented quotes, names, or avatar-pack testimonials. Real ones or none.
26. **No real product demos** — don't ship abstract illustrations instead of the actual product; show real screenshots/demos.

## Typography

27. **Inter / Geist / Space Grotesk fonts** — the default AI font trio. Pick something with character.

## Product completeness (absence = AI-generated tell)

28. **No TOS** — site must have a Terms of Service page.
29. **No privacy policy** — site must have a Privacy Policy page.
30. **No skeleton loaders** — async/loading content must have proper skeleton/loading states, not layout jumps or spinners-only.
