# Anika Yadav — Portfolio

A single-page personal site: dark, vibrant, techy. Built with Next.js 16 (App Router),
TypeScript, Tailwind CSS v4, and Framer Motion.

## The one file you'll edit

**`site.config.ts`** holds essentially all the content — bio, links, stats, focus areas,
experience, education, skills, and the three project slots. You can update the whole site
from that one file without touching a component.

## Two things to add

**Your photo**

1. Save a square-cropped photo to `public/anika.jpg`
2. In `site.config.ts`, set `photoAvailable: true`

Until then, a styled monogram placeholder renders in the frame so the layout still looks intentional.

**Your resume**

1. Save the PDF to `public/resume.pdf`
2. In `site.config.ts`, set `resumeAvailable: true`

This reveals the resume button in the hero, the contact section, and the header icons. While
it's `false`, those links stay hidden rather than pointing at a 404.

## The three project slots

In `site.config.ts`, the `projects` array has three entries with placeholder copy. For each one,
replace `title`, `kicker`, `summary`, and `tags`. Add `liveUrl` and/or `repoUrl` and the card
automatically swaps "Details coming soon" for real links. Each slot has its own accent color
(`brand`, `cyan`, `pink`, `lime`).

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # ESLint
```

## Page structure

One route (`/`), six sections: Hero → About → Experience → Projects → Skills → Contact.
Nav links are in-page anchors. Sections live in `components/home/`.

## Design system

All tokens are defined once in `app/globals.css` under `:root` and mapped through Tailwind's
`@theme`. Deep near-black base, electric violet primary, plus cyan / pink / lime accents.
Utilities worth knowing: `.text-gradient`, `.bg-grid`, `.glow-brand`, `.border-gradient`.

To re-theme the whole site, change the CSS variables at the top of `globals.css` — nothing is
hard-coded per component.

## Deploying to Vercel

1. Push to GitHub, then import the repo at vercel.com — the Next.js preset is auto-detected.
2. No environment variables needed.
3. After the first deploy, set `siteConfig.seo.siteUrl` to your real URL and redeploy so the
   sitemap, canonical URL, and Open Graph tags are correct.
4. For analytics, enable **Analytics** in the Vercel project settings — `@vercel/analytics` is
   already wired into the layout and starts reporting with no code change.

**Custom domain:** Vercel project → Settings → Domains → add your domain and follow the DNS
instructions. Then update `siteConfig.seo.siteUrl` again and redeploy.

## Notes

- Your phone number is deliberately not on the site — email, LinkedIn, and GitHub are the
  contact paths. Add it to `site.config.ts` if you'd rather have it public.
- The LinkedIn URL in `site.config.ts` is a placeholder; swap in your real profile link.
- Accessibility: semantic landmarks, skip link, visible focus rings, keyboard-navigable mobile
  menu (Escape closes), and all motion respects `prefers-reduced-motion`.
