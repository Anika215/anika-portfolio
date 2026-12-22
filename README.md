# Anika Yadav — Portfolio

> Things I’ve built, and where I’ve built them.

A short single-page portfolio whose one job is to show hands-on work: a hero, a grid of builds,
one line per role, and contact. Warm paper canvas, oversized display type, and colour used
semantically rather than decoratively. Next.js 16 (App Router), TypeScript, Tailwind v4, Framer Motion.

## Editing content

**`site.config.ts` is the whole site.** Every section reads from it — hero, builds, experience,
contact. Keep it short: detail belongs in the resume, not on the page.

| I want to change… | Edit |
| --- | --- |
| The label above the headline | `byline`, `focus` |
| The headline / intro | `hero` |
| The builds grid | `builds[]` — the first is featured (full-width). Keep four so the grid stays full |
| A build’s picture | `builds[].media` — `{ type: "image" \| "video", src, alt }` plus optional `poster`, `position` (crop), `badge` (e.g. "Demo data") and `fullSrc` (longer video). Files live in `public/work/`. Without media the tile shows an abstract figure. Videos loop muted and don’t autoplay under reduced motion (`components/ui/loop-video.tsx`) |
| Experience logos | `experience[].logo` — a path in `public/logos/`, or `"professor"` for an icon |
| Experience | `experience[]` — one outcome per `line` |
| Photo / resume | `photoAvailable`, `resumeAvailable` |

## Design system

Tokens live once in `app/globals.css` under `:root`, mapped through Tailwind's `@theme`.

- **Canvas** — warm paper (`--paper`), deep ink type. One inverted surface (`--ink`) is reserved for
  the Built section, so the builds read as a real change in energy. Don't invert other sections.
- **Semantic accents** — `--ai` violet, `--data` rust, `--exp` green, `--personal` blue. Colour marks a
  *kind* of thing; it never decorates a whole section. All four are contrast-safe on paper down to
  mono-label size. Each has an `--*-on-dark` twin for the Built section — the paper values fail contrast on ink,
  so there is no automatic swap; use `DISCIPLINE[k].onDark` there and `.color` everywhere else.
- **Three type voices** — Instrument Serif (`.display`, oversized, italic for emphasis), Instrument
  Sans (reading), JetBrains Mono (`.label` — issue numbers, metadata, status).
- **Composition over components** — sections are art-directed individually. Hairlines and whitespace do
  the structural work that rounded cards used to. Resist adding a generic `<Card>`.

## Motion

Deliberately few interactions, all reduced-motion safe:

- The scribble under "messy" resolves into a clean rule on load, re-tangles on hover
  (`components/ui/scribble-underline.tsx`) — the site's signature moment
- Placeholder figures on build tiles animate on hover (`components/ui/project-figure.tsx`)

**Reduced-motion invariant** (applies if `Reveal` from `components/ui/motion-safe.tsx` is used again;
nothing uses it right now): `Reveal` must always render the same component type. Swapping
`motion.article` for a plain `article` makes React reuse the DOM node and strand Framer's inline
`opacity: 0`, which permanently hides content. The `[data-reveal]` rule in `globals.css` is a
`!important` safety net for the same failure. Both are load-bearing — see `components/ui/motion-safe.tsx`.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # ESLint
```

## Deploying to Vercel

Push to GitHub, import at vercel.com (Next.js preset auto-detected), deploy. No env vars needed.
After the first deploy, set `siteConfig.seo.siteUrl` to the real URL and redeploy so the sitemap,
canonical URL, and OG tags are correct. Enable **Analytics** in project settings —
`@vercel/analytics` is already wired in.

## Not yet built

- **Detail pages.** Builds are homepage tiles only; there is no `/built/[slug]` routing.
