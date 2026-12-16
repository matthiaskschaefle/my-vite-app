# my-vite-app — Leaflet map with Vite

WBS exercises: Third-party libraries, Production build with Vite, Deployment.

## Setup (once)

```bash
npm install          # installs Vite from package.json
git init
git add . && git commit -m "Initial Vite setup"
npm run dev          # open http://localhost:5173
```

## Part 1 — Third-party libraries

- STEP 1: `npm i leaflet`
- STEP 2: `npm i -D tailwindcss @tailwindcss/vite`
- STEP 3: open `package.json` and check: where is Leaflet? where is Tailwind? Why?
- STEP 4: create `vite.config.js` in the project root that loads the Tailwind plugin
  (`defineConfig` from "vite", `tailwindcss` from "@tailwindcss/vite", `plugins: [tailwindcss()]`)
- STEP 5: `src/styles.css`
- STEP 6: `index.html` — then commit
- STEP 7 to 11: `src/app.js` — commit after STEP 8 and after STEP 11

## Part 2 — Production build

- STEP 12: commit everything, then `npm run build`
- STEP 13: open `dist/index.html` and `dist/assets/*.js`. What changed? (hash in the names, minified code)
- STEP 14: `npm run preview` and open http://localhost:4173

## Part 3 — Deployment on Render

- STEP 15: create a public GitHub repo `my-vite-app` and push `main`
- STEP 16: render.com → sign up with GitHub → New → Static Site → pick the repo
- STEP 17: Branch `main`, Build Command `npm install; npm run build`, Publish directory `dist` → Deploy
- STEP 18: new branch, add one more location, push, Pull Request, merge → Render deploys again
