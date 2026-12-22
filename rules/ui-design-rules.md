# UI Design Rules — Prompt for AI Sessions

Reference this file at the start of any session generating UI, HTML/CSS, or frontend code. These 14 paragraphs are binding style rules, not suggestions. Source: Erik D. Kennedy's "7 Rules for Creating Gorgeous UI", distilled into actionable steps.

## 1. Philosophy: Analyze and imitate, don't invent

Good UI does not require artistic talent — it requires cold analysis and shameless copying of what already works. Never design an element (button, table, card, chart, navbar) from imagination alone. Steps: (1) Find real examples of the element done well. (2) Break down exactly why it works — spacing, shadow, color, weight. (3) Replicate those mechanics in your own design. (4) Only deviate once the copy already looks good. Treat every rule below as a checklist item to verify, not a vibe to aim for.

## 2. Light comes from the sky

Screens simulate 3-D through light, and light always comes from above: tops of elements are lighter, undersides are darker and cast shadows below. Steps for a raised element (button, card): (1) give it a subtle shadow *below* (e.g. `box-shadow: 0 2px 4px rgba(0,0,0,.15)`); (2) make it slightly brighter at the top than the bottom (a faint top-to-bottom gradient); (3) darken its bottom edge. Steps for an inset element (input field, well, pressed state): reverse it — shadow on the *inside top* (`inset 0 2px 4px rgba(0,0,0,.1)`), lighter bottom edge. A light border-top highlight on icons or cards reads as a sunlit edge. Never place shadows above raised elements — bottom-lit UI looks wrong to the human eye.

## 3. Black and white first

Design the entire interface in grayscale before touching any color. This forces the design to succeed on spacing, sizing, and layout — the real foundations of "clean and simple" — instead of leaning on color to rescue it. Steps: (1) Build the full layout using only white, blacks, and grays. (2) Establish hierarchy purely with size, weight, and gray values. (3) Iterate until it looks finished *in grayscale*. (4) Only then add color, deliberately and sparingly (see next rule). If a grayscale mockup looks bad, no color palette will fix it.

## 4. Add color last, one hue at a time, and think in HSB

The safest color scheme is grayscale plus exactly one accent color — it draws the eye simply and effectively. One step up: grayscale plus two colors, or multiple shades of a single hue. Work in HSB (hue/saturation/brightness), never raw RGB hex, because HSB changes are predictable: keep the hue fixed and vary saturation and brightness to generate an entire palette — dark shades for text/headers, desaturated light tints for backgrounds, a vivid mid-tone for buttons and accents. Steps: (1) Pick one brand hue. (2) Derive 5–7 shades of it by adjusting S and B only. (3) Use the vivid shade only for primary actions and highlights. (4) Add a second hue only if the design genuinely needs it.

## 5. Double your whitespace

Default HTML spacing is cramped; designed-looking UI has what feels like a ridiculous amount of breathing room. Whatever spacing looks "enough," double it. Concrete targets: line-height around 1.5–2× font size; vertical padding on menu/list items equal to the full height of the text itself (12px text → 12px padding above and below); the gap between a heading and its underline larger than the text's cap height; 20–25px+ between groups; nav bar text occupying only ~20% of the bar's height. Steps: (1) space within lines, (2) space between elements, (3) space between groups of elements, (4) compare against a professional design and add more until it matches.

## 6. Text on images, methods 0–1: raw text and full-image overlay

Overlaying text on images legibly is a core skill with only a handful of reliable methods. Method 0 — text directly on the image — works only if the image is dark, has no contrasty edges, and the text is white; it breaks the moment the image or copy changes, so avoid it in production. Method 1 — overlay the whole image with translucent black (~35% opacity is a good start) and put white text on top; this tames bright, high-contrast images and works equally well on hero images and small thumbnails. Colored overlays work too, used judiciously. Steps: (1) place a full-bleed `rgba(0,0,0,0.35)` layer over the image, (2) white text on top, (3) test at every screen size.

## 7. Text on images, methods 2–3: text-in-a-box and blur

Method 2 — text-in-a-box — is dead simple and the most reliable: draw a semi-transparent black rectangle, put white text inside; if the box is opaque enough, *any* image underneath stays legible. A colored box works if it fits the palette. Method 3 — blur the image region behind the text (iOS-style frosted glass), and also darken the blurred area, since blur alone isn't enough. You can use a photo's natural out-of-focus region, but only if the text position is fixed relative to the image — never let dynamic text drift over the sharp parts. Steps: (1) prefer the box for dynamic/user-generated images, (2) blur + darken for a premium feel, (3) always verify legibility over the busiest part of the image.

## 8. Text on images, methods 4–5: floor fade and scrim

Method 4 — floor fade — the image subtly fades to black at the bottom (gradient from 0% black opacity at the middle to roughly 20% at the bottom) with white text at the bottom; add a slight text-shadow for extra legibility. It looks natural because it obeys Rule 2 — light from above means images should be darker at the bottom. This is how Medium-style cards make any text work on any image. Method 5 — scrim — an elliptical gradient from translucent black at the center to transparent at the edges, placed behind white text anywhere on the image; the subtlest option, invisible to the casual eye. Combining methods (floor fade + blur = "floor blur") is fair game. Default recipe for card thumbnails: floor fade, white text, slight text-shadow.

## 9. Make text pop — and un-pop

Text hierarchy is built from paired opposites: "up-pop" styles that increase visibility (bigger, bolder, higher contrast, UPPERCASE, wider letter-spacing, more margin) and "down-pop" styles that decrease it (smaller, lighter weight, lower-contrast gray, less margin). The page title is the *only* element allowed to be all-out up-pop. Every other emphasized element must mix both — slightly more up than down — e.g. a large number in a thin, light-gray weight; a tiny label that is uppercase, bold, and letter-spaced. Steps when styling any text element: (1) list which up-pop and down-pop levers are applied, (2) if it shouts, add a down-pop lever rather than removing the up-pop one, (3) reserve underline for links and skip text background colors and strikethrough entirely.

## 10. Selected and hover states

Hover and selected styles must not change font-size, weight, or case — those change the element's footprint and make the layout jump. Safe levers: text color, background color, shadows, underline, and slight animations (raise/lower a card a few pixels). One reliable pattern: invert — turn a white element colored, or a colored element white while darkening its background, keeping contrast high in both states. Steps: (1) design the resting, hover, and selected states side by side, (2) confirm identical dimensions across all three, (3) make the selected state the highest-contrast of the set.

## 11. Use only good fonts

Default to neutral, clean sans-serifs for professional UI; distinct personality fonts are only for brands with distinct personalities. Proven free picks: **Satoshi** (modern, slightly quirky — FontShare), **Metropolis** (sturdy Gotham/Proxima Nova alternative — GitHub), **Source Sans** (humanist, has matching Serif and Code variants — Google Fonts), **Figtree** (friendly yet neutral — Google Fonts), plus Inter as the safe modern default. Sources: Google Fonts, FontShare (Indian Type Foundry), Adobe Fonts if on Creative Cloud (Proxima Nova, DIN, Freight Text). Steps: (1) pick one font family for the whole UI unless pairing is deliberate, (2) apply slight negative letter-spacing (~-1%) to large bold headings, (3) avoid ultra-light weights — they're very hard to make legible, (4) never use novelty/script fonts in app UI.

## 12. Steal like an artist

No UI element needs inventing — someone has already solved your button, table, empty state, pricing page, or chart. Go to: **Dribbble** (highest-quality visual work; search by color if a palette is already fixed), **Layers** (designer work-sharing), **Mobbin** (300k+ real app screenshots, filterable by UX pattern — login, profile, search results, etc.). Steps before designing any screen or component: (1) collect 3+ strong references of that exact pattern, (2) note what they share — spacing scale, shadow depth, type hierarchy, color usage, (3) build yours from those shared mechanics, (4) develop personal style only after imitation looks professional.

## 13. The application checklist

Run this ordered pass on every new screen or component: (1) **Reference** — pull examples of the pattern (Rule 12). (2) **Grayscale layout** — structure, sizes, hierarchy with no color (Rule 3). (3) **Whitespace pass** — double the spacing within lines, between elements, between groups (Rule 5). (4) **Hierarchy pass** — balance up-pop/down-pop on every text element; one all-out title max (Rule 9). (5) **Color pass** — one hue in HSB-derived shades; accents only on actions (Rule 4). (6) **Light pass** — shadows below raised elements, inset shadows in fields (Rule 2). (7) **Text-on-image pass** — overlay, box, blur, floor fade, or scrim as appropriate (Rules 6–8). (8) **Font check** — one good neutral font, negative tracking on big headings (Rule 11). (9) **State check** — hover/selected without reflow (Rule 10). (10) **Compare** — hold it next to the references; fix the biggest visible gap and repeat.

## 14. Instructions to future sessions

When this file is in context and you are generating any UI (HTML/CSS, React, Tailwind, a landing page, a dashboard, an artifact), treat paragraphs 1–13 as hard requirements. Concretely: run the checklist in ¶13 mentally before writing markup; when uncertain, choose *more* whitespace, *fewer* colors, and *one* hue; never ship default-HTML spacing; never put text on an image without one of the five methods; never bottom-light an element; never use more than one all-up-pop text element per screen. If the user's request conflicts with a rule (e.g. they want five accent colors), follow the user but flag the tradeoff in one sentence. When reviewing existing UI, audit it against ¶13 in order and report the top 3 violations with specific fixes, not general advice.
