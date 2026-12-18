# Form & Living

## Live website

[https://demo4-interiordesigning.vercel.app](https://demo4-interiordesigning.vercel.app)

A presentation website for **Form & Living**, a fictional Ahmedabad interior design brand. The portfolio contains 13 fictional design concepts with original copy and AI-generated visualizations, not completed commissions. The testimonial previews do not represent real clients or endorsements.

## Pages

- `/` — studio introduction, selected work, services, and process
- `/project` — filterable project index
- `/project/[slug]` — project story, facts, and image gallery
- `/about` — founder profile, company history, and four compact team cards
- `/services` — residential, commercial, institutional, hospitality, and exterior scopes
- `/testimonial` — ten AI-generated stills of fictional people, with a demo preview dialog and no videos

`/projects` redirects to `/project`. `/testimonials` redirects to `/testimonial`.

## Site behaviour

- Shared navbar, footer, and fixed contact icons using the mehendi demo’s layout. `FloatingContact.tsx` places [Interior Design magazine on Instagram](https://www.instagram.com/interiordesignmag) at bottom left and WhatsApp and Call at bottom right. The default number is **8511274216**.
- The homepage hero is the generated Window Bay House living room. Home and Services reuse images from the portfolio rather than keeping duplicate assets.
- Project cards link to detail pages. The gallery opens a keyboard-accessible lightbox.
- Social links and the map pin are labeled placeholders in `src/data/site.ts`. Replace them before a real launch.
- Founder and team portraits are generated WebPs reused from the companion demo. The team and history remain fictional.
- `/testimonial` labels its stills as AI-generated and keeps the keyboard-accessible preview dialog. It contains no client names, quotes, or video files.
- Existing project slugs are retained so links keep working. The display names and copy are fictional.

## Assets

The portfolio and testimonial assets were generated with Grok Imagine from text briefs and compressed to WebP before being added to `public/`. The original scraped portfolio and testimonial files were removed from the current site tree; Git history was not rewritten. The generated images carry small Grok corner marks.

- `public/images/generated/<project-slug>/` — 26 visualizations, two per concept. The first image is its cover.
- `public/images/generated/testimonials/` — ten square interview-style stills of fictional people
- `public/images/about/` — five previously generated founder and team portraits

`next.config.ts` leaves Next.js image optimization disabled. These WebPs are served directly without using Vercel's image optimization quota.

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
