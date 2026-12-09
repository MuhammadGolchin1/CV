# Mohammad Golchin Résumé

A one-page React résumé built with Vite, with English and Persian versions. Use the language button in the header to switch between them. The browser remembers the last language selected.

## Run locally

```sh
npm ci
npm run dev
```

Open the local address printed by Vite.

## Build

```sh
npm run build
npm run preview
```

The static build is in `dist/`. The résumé content is in `src/resume.js` and `src/resume.fa.js`. The original portrait is in `public/`. The print button exports the résumé in the currently selected language.
