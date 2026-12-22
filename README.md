# Jim's Delhi Club concept site

An independent, responsive concept website for the Logout Spells Tech Intern assignment. It presents Jim's Delhi Club as a walk-in Indian-inspired street-food deli at 72 Albert Street, Dundee. It is not the official website and is not affiliated with the restaurant.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Use `npm run build` to create a production build and `npm run start` to serve it.

## Site structure

- `/` contains the home, about, menu, visit and contact sections.
- `/terms` and `/privacy` contain the concept project's legal information.
- `src/data/jimsData.ts` holds typed historical menu clues and reported opening hours.
- `rules/`, `context.md`, `arch.md` and the other project notes record the research and implementation constraints.

The menu examples and opening times are labelled as historical or reported. Friday hours conflict across directories, so the page tells visitors to check Instagram before travelling. The hero currently uses an original illustrative graphic rather than a photograph of the real shop.

## Stack

Next.js App Router, TypeScript, Tailwind CSS v4, Source Serif 4 and Source Sans 3. No icon package or third-party menu service is used.

## Status

Implementation is underway. The concept has not been deployed; no live website or repository URL is claimed here.
