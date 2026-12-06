# Form & Living

## Live website

[https://demo4-interiordesigning.vercel.app](https://demo4-interiordesigning.vercel.app)

A presentation website for **Form & Living**, a fictional Ahmedabad interior design brand. Names, history, project notes, and team profiles are sample content for client demos. The portfolio images were collected from Scarlet Interior Design and saved locally; verify usage rights before publishing.

## Pages

- `/` — studio introduction, selected work, services, and process
- `/project` — filterable project index
- `/project/[slug]` — project story, facts, and image gallery
- `/about` — founder profile, company history, and four compact team cards
- `/services` — residential, commercial, institutional, hospitality, and exterior scopes
- `/testimonial` — interactive gallery of story stills with a demo unavailable-video dialog

`/projects` redirects to `/project`. `/testimonials` redirects to `/testimonial`.

## Site behaviour

- Shared navbar, footer, and floating WhatsApp and call buttons. The default number is **8511274216**.
- The homepage hero is the Akhbarnagar living room with no caption overlay, so the photograph stays clean. It still links to the project page.
- Project cards link to detail pages. The gallery opens a keyboard-accessible lightbox.
- Social links and the map pin are labeled placeholders in `src/data/site.ts`. Replace them before a real launch.
- Founder and team portraits are local WebP assets in `public/images/about/`, reused from the companion demo project.
- `/testimonial` uses ten local story images with play-button overlays and an unavailable-demo-video dialog.
- The site brand is **Form & Living**; founder, team, history, and project notes remain clearly marked sample content.

## Assets

Raster images are WebP files under `public/`. All 99 files were re-encoded to about 25% of their previous sizes (roughly 75% smaller), with dimensions preserved. The low quality settings may visibly reduce image quality. Originals were replaced and are not backed up in the repository. `next.config.ts` disables Next.js image optimization so assets are served directly and do not consume Vercel's image-optimization quota.

- `public/residential/akhbarnagar/` — 7 images
- `public/residential/maninagar/` — 6 images
- `public/residential/naran pura/` — 5 images
- `public/residential/south bhopal/` — 4 images
- `public/commercial/` — 15 images
- `public/institutional/` — 14 images
- `public/hospitality/` — 12 images
- `public/exterior-designer/` — 21 images
- `public/images/about/` — founder and four team portraits
- `public/images/testimonials/` — ten client-story stills for the testimonial demo

Two institutional files, `institutional-04.webp` and `institutional-14.webp`, are too small to display well and are not used on the pages. Verify image usage rights before publishing.

## Structure

- `src/app/` — routes, shared layout, and global styles
- `src/components/` — navigation, footer, project cards, gallery, and social icons
- `src/components/social_media_icon/` — Instagram, Facebook, and LinkedIn icons
- `src/data/site.ts` — phone, WhatsApp message, navigation, and placeholder links
- `src/data/projects.ts` — project copy and local image paths
- `src/data/team.ts` — sample history, founder, and team profiles
- `src/data/testimonials.ts` — testimonial story stills
- `somecontextaboutnextjs.md` — standing website preferences

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Check the project with `npm run lint` and `npm run build`.
