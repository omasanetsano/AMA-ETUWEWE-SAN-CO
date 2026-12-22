# AMA Etuwewe (SAN) & Co. website

Website for a Nigerian law firm, presenting its practice areas, attorneys, clientele and contact details.

**Live:** [ama-etuwewe-san-co.vercel.app](https://ama-etuwewe-san-co.vercel.app)

![AMA Etuwewe home page](docs/screenshot.jpg)

## What's included

- Home, about, practice areas, clientele and briefs, attorneys, insights and contact pages
- Detail pages for every practice area, department, brief and article
- Consultation form that opens a pre-filled message in the visitor's email app
- Page title and description set for each route in the browser
- Map of the Warri and Abuja offices on the contact page
- Shared spacing system and responsive layouts

## Stack

React, Vite, Framer Motion, Lucide and Phosphor icons, deployed on Vercel. Routing is a small path-to-page table in `src/main.jsx`, and `vercel.json` rewrites all paths to the single page. Pages are in `src/pages`, and their text is mostly in `src/data.js` and `src/details.js`. Animation rules are in `src/motion.js`.

## Running locally

```sh
npm ci
npm run dev
npm run build
```

No environment variables are needed. The project has no automated tests yet.
