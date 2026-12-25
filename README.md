# AMA Etuwewe (SAN) & Co. website

Website for a Nigerian law firm, presenting its practice areas, attorneys, clientele and contact details.

**Live:** [ama-etuwewe-san-co.vercel.app](https://ama-etuwewe-san-co.vercel.app)

![AMA Etuwewe home page](docs/screenshot.jpg)

## What's included

- Home, about, practice areas, clientele and briefs, attorneys, insights and contact pages
- Detail pages for every practice area, department, brief and article
- Consultation form that opens a pre-filled message in the visitor's email app, with a copy button for visitors without one
- One HTML file per page at build time, with its own title, description and link preview, plus a sitemap and a real 404 page
- Map of the Warri and Abuja offices on the contact page
- Shared spacing system and responsive layouts

## Stack

React, Vite, Framer Motion, Lucide and Phosphor icons, deployed on Vercel. Routing is a small path-to-page table in `src/main.jsx`. Titles and descriptions are in `src/seo.js`, and `scripts/prerender.mjs` writes them into the built pages. `vercel.json` holds the clean addresses and security headers. Pages are in `src/pages`, and their text is mostly in `src/data.js` and `src/details.js`. Animation rules are in `src/motion.js`.

## Running locally

```sh
npm ci
npm run dev
npm run build
npm test       # checks the built site, so build first
```

No environment variables are needed. Pushing to `main` publishes the site through Vercel.
