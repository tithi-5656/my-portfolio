# CLAUDE.md

Guidance for AI coding agents working in this repository.

## What this is

Personal portfolio for Tithi Das (Senior Fullstack Developer). Next.js 16 App Router + TypeScript +
Tailwind CSS v4 + Framer Motion + Lucide React. Single page (`/`) plus a printable résumé (`/resume`).

## Content rules (important)

- **The CV is the source of truth.** All content is in `src/data/portfolio.ts`. Never invent
  employers, projects, metrics, certifications, links or results. Metrics stay approximate (`~`) as in the CV.
- **Never publish private data.** No phone number, street address or anything from `/documents`
  (git-ignored, private). Never copy `documents/cv.pdf` into `public/`.
- Sections must hide when their data is empty. Visibility and numbering come from `getSections()` in
  `src/lib/site.ts`. Add new sections there and in `src/app/page.tsx`, in the same order.

## Next.js 16 notes

- This Next.js version differs from older ones. Read `node_modules/next/dist/docs/` before using
  unfamiliar APIs.
- `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`. Do not call `new Date()`,
  `Math.random()` or other request-time APIs in server components without `"use cache"` or Suspense.
  The site is fully static; keep it that way.
- No `runtime` segment config (not supported with Cache Components).

## Conventions

- Server components by default; `"use client"` only for interactive islands (header, theme toggle,
  reveal/motion wrappers, tabs, form, copy button).
- Animations use `m` from `framer-motion` inside `LazyMotion strict` (`MotionProvider`). Use `m.*`,
  never `motion.*`, or strict mode throws.
- Colours come from CSS tokens in `src/app/globals.css` (`bg-bg`, `bg-surface`, `text-ink`, `text-muted`,
  `border-line`, `text-accent`, ...). Dark mode is class-based (`.dark` on `<html>`).
- Fonts: `font-sans` (Geist), `font-mono` (Geist Mono), `font-display` (Instrument Serif).
- Icons for data go through `src/lib/icons.tsx` (`IconName` union in `src/types/portfolio.ts`).
- The ESLint config includes React Compiler rules (e.g. no synchronous setState inside effects).

## Checks before finishing

```bash
npm run lint && npx tsc --noEmit && npm run build
```

All three must pass with no errors or warnings.
