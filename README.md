# Anika Yadav — Notebook

> An interactive notebook of things I build, investigate, and learn.

A single-page editorial portfolio. Warm paper canvas, oversized display type, and colour used
semantically rather than decoratively. Next.js 16 (App Router), TypeScript, Tailwind v4, Framer Motion.

## Editing content

**`site.config.ts` is the whole site.** Every section reads from it — hero copy, projects, lab
experiments, the charted investigation, principles, about, contact. Copy marked
`WORKING COPY` is written to be structurally correct and believable; replace the words, keep the shape.

| I want to change… | Edit |
| --- | --- |
| The headline / intro | `hero` |
| The three projects | `projects[]` — `problem`, `built`, `contribution`, `outcome` |
| Lab experiments | `lab.experiments[]` — set `span: "wide"` to make one take two columns |
| The charted investigation | `lab.experiments[]` — the entry with a `chart` key; `chart.bars` drives the visualization directly |
| Principles | `principles[]` |
| Photo / resume | `photoAvailable`, `resumeAvailable` |

## Design system

Tokens live once in `app/globals.css` under `:root`, mapped through Tailwind's `@theme`.

- **Canvas** — warm paper (`--paper`), deep ink type. One inverted surface (`--ink`) is reserved for
  the Lab, so the experiments read as a real change in energy. Don't invert other sections.
- **Semantic accents** — `--ai` violet, `--data` rust, `--exp` green, `--personal` blue. Colour marks a
  *kind* of thing; it never decorates a whole section. All four are contrast-safe on paper down to
  mono-label size. Each has an `--*-on-dark` twin for the Lab — the paper values fail contrast on ink,
  so there is no automatic swap; use `DISCIPLINE[k].onDark` there and `.color` everywhere else.
- **Three type voices** — Instrument Serif (`.display`, oversized, italic for emphasis), Instrument
  Sans (reading), JetBrains Mono (`.label` — issue numbers, metadata, status).
- **Composition over components** — sections are art-directed individually. Hairlines and whitespace do
  the structural work that rounded cards used to. Resist adding a generic `<Card>`.

## Motion

Deliberately few interactions, all reduced-motion safe:

- The scribble under "messy" resolves into a clean rule on load, re-tangles on hover
  (`components/ui/scribble-underline.tsx`) — the site's signature moment
- Project figures animate on row hover (`components/ui/project-figure.tsx`)
- Chart bars in the Lab draw in on scroll
- "Surprise me" picks a random experiment, scrolls and highlights it
- A footnote in the footer cycles through asides

**Reduced-motion invariant:** `Reveal` must always render the same component type. Swapping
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

- **Detail pages.** Lab experiments are homepage sections only; there is no `/lab/[slug]` routing.
  Adding "beautifully designed data journalism" report pages means reintroducing a content layer
  (MDX + frontmatter validation).
- **Ask my portfolio.** Scoped in the Lab as EXP 04, not implemented.
- **Project links.** `projects[].href` is empty; the rows aren't clickable yet.
