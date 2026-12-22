# UX Design Rules — System Directives for AI Agents

> **Usage Directive for AI Agents:**  
> Ingest and enforce these rules whenever designing user interfaces, workflows, wireframes, component layouts, or frontend code (HTML/CSS/React/etc.). These rules are grounded in cognitive psychology and human-computer interaction (HCI) principles derived from the *Laws of UX*. Treat every guideline as an enforceable design constraint rather than a suggestion.

---

## Quick Reference Matrix

| UX Law | Core Premise | Primary Agent Constraint | Concrete Metric / Target |
| :--- | :--- | :--- | :--- |
| **Fitts's Law** | Acquisition time depends on target size and distance. | Enlarge touch targets; ensure ample spacing; place CTAs in easy-to-reach zones. | Min 44×44px (touch) / 48×48px (mobile); ≥8–12px padding between adjacent links/buttons. |
| **Hick's Law** | Decision time increases logarithmically with the number and complexity of choices. | Minimize concurrent choices; highlight default/recommended actions; break complex tasks into stages. | 1 primary CTA per screen state; highlight recommended path (e.g., "Checkout Now"). |
| **Progressive Disclosure** | Users digest complex workflows better when information is revealed sequentially. | Defer secondary actions and advanced options until requested or required by the step. | Multi-step wizards (checkout, onboarding); accordions; collapsible advanced settings. |
| **Jakob's Law** | Users spend most time on other websites; they expect your site to follow established conventions. | Use industry-standard navigation, interaction patterns, and mental models; avoid novelty for novelty's sake. | Standard top/side nav, top-left logo home link, standard cart/profile icons; minimal deviation. |
| **Miller's Law** | Working memory is limited to $7 \pm 2$ items ($5 \text{ to } 9$). | Chunk and categorize content; 7 is an upper ceiling, not a quota—always prefer fewer items. | Group lists into 3–5 items per category; sub-categorize large catalogs; remove superfluous content. |

---

## 1. Fitts's Law

### Core Principle
> *The time required to rapidly move to a target area is a function of the ratio between the distance to the target and the width of the target.*

If call-to-actions (CTAs) and vital interactive elements are too small or positioned in hard-to-reach areas of the screen, users struggle to locate them, experience high interaction friction, and suffer accidental misclicks.

### Agent Implementation Rules

1. **Size Interactive Elements Appropriately:**
   - Any clickable, tappable, or interactive element (buttons, links, form inputs, toggles) must have an adequate hit area.
   - **Mobile / Touchscreens:** Minimum target dimensions of `48px × 48px` (or `44px × 44px` minimum per WCAG 2.5.5/2.5.8).
   - **Desktop:** Minimum target height of `36px` to `40px` for standard controls, with primary buttons sized `44px` or taller.
   - Text links inside paragraphs must have sufficient line height (`1.5` to `1.75`) and clickable padding to avoid missed clicks.

2. **Enforce Collision Protection Spacing:**
   - Never crowd interactive targets. Maintain a minimum gap of `8px` to `12px` (ideally `16px` on mobile) between adjacent clickable elements (e.g., "Delete" next to "Edit", or stacked list items).
   - Prevent accidental destructive clicks by separating high-risk buttons from standard navigation actions.

3. **Optimize Spatial Placement:**
   - Place primary actions along the user's natural scanning path (F-pattern, Z-pattern, or thumb zone on mobile bottom sheets/sticky footers).
   - Do not position critical actions in dead zones (e.g., low-contrast footer corners or extreme screen edges without anchoring).
   - Sticky action bars on mobile must pin the primary action within the bottom thumb-reach zone.

4. **Visual Prominence:**
   - Important actions must stand out through contrast, size, and visual weight. If everything looks like a button or if primary buttons are styled identically to secondary links, Fitts's Law is violated.

---

## 2. Hick's Law (Hick-Hyman Law)

### Core Principle
> *The time it takes to make a decision increases logarithmically with the number and complexity of choices.*

Cognitive overload occurs when users are confronted with an excessive number of choices simultaneously. The more options offered at once, the longer users hesitate, leading to bounce, cart abandonment, and analysis paralysis.

### Agent Implementation Rules

1. **Minimize Simultaneous Choices in Critical Paths:**
   - When rapid decision-making or immediate response times are required (e.g., checkout, conversion landing pages, sign-up flows), aggressively strip out non-essential options.
   - Limit the visible options per decision gate to the absolute minimum necessary to complete the task.

2. **Highlight the Recommended Option:**
   - Guide the user by pre-selecting or visually highlighting the optimal choice.
   - *Example:* When presenting choices like **"Check out now"** vs. **"Continue shopping"**, visually elevate **"Check out now"** with primary visual weight (high contrast, solid background) and relegate "Continue shopping" to a secondary/tertiary ghost button or text link.
   - In pricing tables, explicitly tag and visually elevate the "Most Popular" or "Recommended" tier.

3. **Break Complex Tasks into Digestible Steps:**
   - Never display a 25-field form on a single screen.
   - Partition complex flows into numbered, sequential micro-steps (e.g., Step 1: Personal Info $\rightarrow$ Step 2: Shipping $\rightarrow$ Step 3: Payment).
   - Keep each step focused on a single decision domain.

---

## 3. Progressive Disclosure

### Core Principle
> *Sequentially reveal information, controls, and options to users only as they become relevant or requested throughout a workflow.*

A practical extension of Hick's Law, Progressive Disclosure maintains interface simplicity for novice users while preserving deep functionality for advanced users.

### Agent Implementation Rules

1. **Staged Workflow Exposure:**
   - In onboarding flows, checkouts, and configuration wizards, present only the fields and decisions relevant to the active phase.
   - Reveal dependent fields dynamically (e.g., show "Billing Address" inputs only if the checkbox "Same as shipping address" is unchecked).

2. **Tiered Information Architecture:**
   - Place primary summary data front-and-center; tuck secondary technical details or low-frequency actions behind collapsible accordions, "Show More" toggles, tabbed interfaces, or modal drawers.
   - Avoid dumping entire data payloads or nested configuration trees onto the initial viewport.

3. **Contextual Onboarding:**
   - Do not bombard users with multi-page upfront walkthrough carousels on first login.
   - Expose feature guidance incrementally in context as the user encounters each feature for the first time.

---

## 4. Jakob's Law

### Core Principle
> *Users spend most of their time on other websites. Therefore, users prefer your site to work the same way as all the other sites they already know.*

Users bring established mental models built from countless hours using other digital products. When an application invents idiosyncratic navigation patterns or non-standard UI controls, users are forced to stop and relearn fundamental interactions, resulting in frustration and cognitive friction.

### Agent Implementation Rules

1. **Leverage Established UI/UX Patterns:**
   - Use proven industry conventions:
     - Top-left or center: Brand logo that routes to the homepage (`/`).
     - Top-right: Search, User Profile, Notifications, Shopping Cart.
     - Mobile: Sticky bottom navigation bar (3–5 items) or standard hamburger drawer.
     - E-commerce: Standard cart icon with item count badge, standard multi-step checkout funnel.
     - Web app settings: Sidebar navigation with categorized tabs.

2. **Respect Established Mental Models:**
   - Do not reinvent standard controls:
     - Checkboxes for multi-select; radio buttons for single-select.
     - Blue/underlined text or distinct colored text for hyperlinks.
     - Standard form labels placed above or floating within input fields.
     - Standard keyboard interactions (`Escape` closes modals, `Enter` submits forms, `Tab` navigates focus).

3. **Minimize Deviation from the Norm:**
   - If a business or brand requirement forces a departure from conventions, deviate as minimally as possible.
   - Ground any novel UI in recognizable metaphors with clear affordances. Never sacrifice usability for visual novelty.

---

## 5. Miller's Law

### Core Principle
> *The average person can only keep $7 \pm 2$ (between 5 and 9) chunks of information in their working memory at any one time.*

Working memory has strict physiological limitations. When an interface presents dozens of unorganized items, users forget earlier items, experience mental fatigue, and make erroneous choices.

### Agent Implementation Rules

1. **Chunk and Categorize Content:**
   - Never present large, flat lists of items (e.g., 50 unstructured dropdown options or 30 unorganized navigation links).
   - Group related elements into distinct conceptual chunks of **3 to 5 items**, with a strict ceiling of 7 items per group.
   - Use visual dividers, clear category headings, cards, and whitespace to delineate separate chunks.

2. **Hierarchical Sub-Categorization:**
   - If an application requires managing extensive item sets, structure them hierarchically:
     $$\text{Primary Category} \longrightarrow \text{Sub-Category} \longrightarrow \text{Specific Item}$$
   - Mega-menus and filter sidebars must organize items into logical sections rather than presenting endless alphabetic walls of text.

3. **7 is an Upper Limit, Not a Target Quota:**
   - Do not artificially inflate your UI with filler elements just to reach 7 items.
   - If a screen only requires 2 or 3 options, use 2 or 3. Less is always better when it satisfies the user's objective.
   - Challenge content requirements: Before displaying 20 items, verify whether all 20 are truly necessary or if the least important can be culled or archived.

---

## Agent Verification Checklist (Run Before Generating Any UI)

Before finalizing any frontend code, component layout, or UX flow, verify against this checklist:

- [ ] **Fitts's Law:** Are all touch targets $\ge 44\text{px} \times 44\text{px}$ ($\ge 48\text{px}$ on mobile)?
- [ ] **Fitts's Law:** Is there at least $8\text{px}–12\text{px}$ of buffer space between adjacent clickable elements?
- [ ] **Fitts's Law:** Is the primary action placed in the most accessible, high-visibility visual zone?
- [ ] **Hick's Law:** Is there a clear, single primary action per screen state?
- [ ] **Hick's Law:** Is the recommended action visually distinguished from secondary/cancel actions?
- [ ] **Hick's Law / Progressive Disclosure:** Are multi-field forms or complex configurations divided into step-by-step chunks?
- [ ] **Progressive Disclosure:** Are low-frequency options hidden behind secondary triggers (accordions, "Advanced Settings")?
- [ ] **Jakob's Law:** Does the navigation, iconography, and layout adhere to standard web/mobile conventions?
- [ ] **Jakob's Law:** Are standard controls (checkboxes, radios, inputs, buttons) behaving according to conventional mental models?
- [ ] **Miller's Law:** Are navigation items, lists, and options chunked into groups of 5–7 items or fewer?
- [ ] **Miller's Law:** Has superfluous content been removed rather than added to hit an arbitrary count?

---

*Reference Inspiration:* [Laws of UX](https://lawsofux.com/) by Jon Yablonski.
