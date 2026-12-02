# demo4_interiordesigning

A Next.js starter for a future interior-design website. This task collected and optimized portfolio images from Scarlet Interior Design; no pages or UI have been built yet.

## Collected image assets

All collected raster images are local WebP files in `public/`, resized to a maximum 1800 px edge and compressed for web use.

- `public/residential/akhbarnagar/` — 7 images
- `public/residential/maninagar/` — 6 images
- `public/residential/naran pura/` — 5 images
- `public/residential/south bhopal/` — 4 images
- `public/commercial/` — 15 images
- `public/institutional/` — 14 images
- `public/hospitality/` — 12 images
- `public/exterior-designer/` — 21 images

Sources: [Residential](https://scarletinteriordesign.com/residential), [Commercial](https://scarletinteriordesign.com/commercial), [Institutional](https://scarletinteriordesign.com/institutional), [Hospitality](https://scarletinteriordesign.com/hospitality), and [Exterior Designer](https://scarletinteriordesign.com/exterior-designer). Verify image usage rights before publishing or deploying the website.

## Stack and structure

- Next.js App Router, TypeScript, Tailwind CSS, and ESLint.
- `src/app/` contains routes and shared layout; reusable components belong in `src/components/`.
- `somecontextaboutnextjs.md` contains the standing website-project preferences.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run lint` and `npm run build` to check the project.
