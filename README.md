# Tithi Das: Portfolio

Personal portfolio for **Tithi Das, Senior Fullstack Developer**: a fast, accessible,
single-page site with a print-ready résumé. All content comes from the CV and is kept in one data file.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React

## Features

- **Sections:** Home, About (with "How I work"), Technical Skills, Experience, Projects & Case Studies,
  System Architecture (interactive diagrams), Impact / Achievements (and Certifications when added),
  Education, Résumé and Contact.
- **Data-driven:** a section is hidden automatically when its data is empty, and section numbers and
  navigation adjust to match.
- **Themes:** light / dark / system, with no flash of the wrong theme on load.
- **Résumé:** `/resume` is a print-optimised page generated from the same data (Print → Save as PDF).
  Set `resume.pdfPath` to also show a "Download PDF" button for a file you place in `/public`.
- **Contact:** serverless form that opens a pre-filled email; no backend and no stored data.
- **SEO:** metadata, generated Open Graph image, JSON-LD `Person`, sitemap, robots, web manifest.
- **Accessibility:** skip link, semantic landmarks, WAI-ARIA tabs, labelled controls, visible focus,
  `prefers-reduced-motion` respected everywhere.
- **Performance:** every route is prerendered as static, components are server-first with small client
  islands, `LazyMotion` keeps the animation bundle small, and fonts are self-hosted via `next/font`.

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL for production
npm run dev                  # http://localhost:3000
```

| Command            | Purpose                    |
| ------------------ | -------------------------- |
| `npm run dev`      | Development server         |
| `npm run build`    | Production build           |
| `npm start`        | Serve the production build |
| `npm run lint`     | ESLint                     |
| `npx tsc --noEmit` | Type check                 |

## Editing content

Everything lives in **`src/data/portfolio.ts`**, typed by `src/types/portfolio.ts`.

- Add social profiles in `contact.links` (e.g. GitHub or LinkedIn). The CV lists none, so none are shown.
- Add certifications in `certifications`; the section heading then becomes "Certifications & achievements".
- Set `contact.email` to `null` to hide the email address and the contact form.
- Architecture diagrams (`architecture`) are layered views built only from the components the CV names.

## Privacy

- The original CV (`/documents/cv.pdf`) is **git-ignored** and is never served by the site.
- The phone number from the CV is intentionally **not** included anywhere: not in the data, the
  résumé page or the structured data. Location is shown at region level only.
- If you publish a PDF résumé via `resume.pdfPath`, use a redacted copy.

## Project structure

```
src/
  app/                 layout, page, /resume, SEO routes (sitemap, robots, manifest, OG image, icon)
  components/
    layout/            header (nav, mobile menu, scroll progress), footer, skip link
    sections/          one component per page section
    architecture/      layered diagram + tabbed explorer
    resume/            print button
    ui/                Section, Reveal, Button, Tag, ThemeToggle, CountUp, Spotlight, ...
  data/portfolio.ts    all content
  lib/                 site config & section registry, theme store, JSON-LD, icons, cn
  types/portfolio.ts   content model
```

## Deployment

Deploy to Vercel or any Node host. Set `NEXT_PUBLIC_SITE_URL` to the production URL before building.
