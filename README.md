# Adewalexy — Portfolio

Personal portfolio for Adewalexy, brand and web designer. Dark, cinematic
theme, a counted preloader, a Three.js hero and contact scene, a filterable
selected-work grid with 3D-tilt cards, case-study pages, an about page and a
contact footer.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

## Make it yours

- `src/data/site.ts` holds all the content: name, links, projects, case
  studies, services and tools.
- `src/app/components/Scene3D.tsx` is the Three.js particle scene. `orb` runs
  behind the hero, `knot` behind the contact section. It stops when off screen
  and draws one still frame with `prefers-reduced-motion`.
- `src/app/components/CoverArt.tsx` draws each project cover as SVG. Swap in
  real images there if you prefer photos.
- `src/app/pages/*` are the pages; `src/app/components/motion.tsx` holds the
  reusable motion pieces.
- `src/styles.css` holds the tokens: near-black canvas, warm off-white text,
  gold accent, Bricolage Grotesque for display type.
- `src/worker/index.ts` receives the contact form at `/api/contact`. The
  footer currently uses email links; the API route stays available.
