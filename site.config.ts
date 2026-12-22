/**
 * Central content + configuration for the site.
 *
 * The page has one job: show that I build things myself. So it leads with
 * the builds (each with a picture and a link) and keeps everything else
 * short. Detail lives in the resume, not here.
 */

export const siteConfig = {
  name: "Anika Yadav",
  role: "Technical Product Manager",
  // Shown above the headline. Identity first; the current job comes in the intro.
  byline: "Software engineer turned PM",
  // What kind of PM, for a recruiter matching to a role. Says the field, not that I’m looking.
  focus: "AI products · Physical AI",
  location: "San Francisco Bay Area",
  email: "anika.yadav.work@gmail.com",

  social: {
    github: "https://github.com/Anika215",
    linkedin: "https://www.linkedin.com/in/anika-yadav-ay521/",
    email: "mailto:anika.yadav.work@gmail.com",
  },

  resumePath: "/resume.pdf",
  resumeAvailable: false,

  photoPath: "/anika.jpg",
  photoAvailable: true,

  nav: [
    { label: "Built", href: "#built" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  /* ------------------------------------------------------------------ */
  /* Hero                                                                */
  /* ------------------------------------------------------------------ */
  hero: {
    // The scribble underline targets `emphasis`, so keep it one word.
    lineOne: "I make sense of",
    emphasis: "messy",
    lineTwo: "things.",
    intro:
      "When I want to know whether an idea works, I build it myself: AI agents, data pipelines, the tools my team works in. I stay close enough to the code to know what a tradeoff really costs.",
    marginNote: "Usually mid-investigation.",
  },

  // Framing line used in the footer.
  premise: "Things I’ve built, and where I’ve built them.",

  /* ------------------------------------------------------------------ */
  /* Built — the heart of the page.                                      */
  /* The first entry is featured (full-width tile); keep four in total. `media` is optional: a    */
  /* screenshot or a short muted loop in /public/work. Without it the    */
  /* tile falls back to an abstract figure.                              */
  /* ------------------------------------------------------------------ */
  builds: [
    {
      name: "Account Intelligence Platform",
      tag: "Velaura AI · internal",
      year: "2026",
      summary:
        "Replaced an 18-tab spreadsheet with one live brief per account. LLM agents read Slack, email, meetings, news and job postings every weekday, flag what changed, and recommend the next-best move for sales across 90+ accounts.",
      href: "",
      discipline: "data",
      media: {
        type: "video",
        src: "/work/account-intelligence-loop.mp4",
        poster: "/work/account-intelligence-poster.jpg",
        alt: "Demo of the Account Intelligence Platform with sample data: the pipeline list, the board by stage, a company brief with its open action, and the news feed being triaged.",
        badge: "Demo data",
        fullSrc: "/work/account-intelligence-demo.mp4",
        fullLabel: "Watch the full demo · 31s",
      } as Media | null,
    },
    {
      name: "Share Redactor",
      tag: "On-device AI tool",
      year: "2026",
      summary:
        "An on-device AI tool that hides names, amounts and keys while you share your screen. Gemini Nano decides what’s private on each page, so no page text leaves the laptop.",
      href: "https://github.com/Anika215/screen-share-redactor",
      discipline: "ai",
      media: {
        type: "image",
        src: "/work/share-redactor.jpg",
        alt: "GitHub’s SSH keys settings page with Share Redactor on: the account name, key names and key fingerprints are blacked out, while the page layout stays readable.",
        position: "70% center",
      } as Media | null,
    },
    {
      name: "Simple Gantt",
      tag: "React · Supabase",
      year: "2026",
      summary: "A timeline tool with no onboarding. Phases, milestones and status, synced live for anyone with the link.",
      href: "https://github.com/Anika215/Simple-Gantt",
      discipline: "personal",
      media: {
        type: "image",
        src: "/work/simple-gantt.webp",
        alt: "Simple Gantt showing a sample project timeline: three color-coded phases, a kickoff milestone, tasks across March to May, and subtasks with checkboxes.",
        position: "center top",
      } as Media | null,
    },
    {
      name: "Second Brain",
      tag: "RAG · knowledge graph",
      year: "2026",
      summary:
        "Teams curate shared knowledge pools, and each person adds their own mail, calendar and notes on top. A question only reaches the pools that person’s role can see. I run my own personal brains the same way.",
      href: "",
      discipline: "exp",
      media: {
        type: "image",
        src: "/work/second-brain-graph.svg",
        alt: "Knowledge graph diagram: one person at the center, connected to their own mail, calendar and notes, and to the shared knowledge pools their role can reach, such as Product, Sales and Engineering. Pools outside the role are shown dimmed and unconnected.",
        position: "center",
      } as Media | null,
    },
  ],

  /* ------------------------------------------------------------------ */
  /* Experience — one outcome per line. The resume has the rest.         */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      company: "Velaura AI",
      logo: "/logos/velaura.png",
      role: "Technical Product Manager",
  // Shown above the headline. Identity first; the current job comes in the intro.
  byline: "Software engineer turned PM",
  // What kind of PM, for a recruiter matching to a role. Says the field, not that I’m looking.
  focus: "AI products · Physical AI",
      period: "2025–now",
      line: "Launched a fleet management platform to 30+ enterprise customers, lifting uptime from 72% to 90%+. Built the Account Intelligence Platform above.",
    },
    {
      company: "Prof Assist",
      logo: "professor",
      role: "AI/ML Product Manager",
      period: "2024",
      line: "AI grading assistant: CSAT 3.2 → 4.5, grading time down 70%, adopted by 10+ professors.",
    },
    {
      company: "Expedia Group",
      logo: "/logos/expedia-group.svg",
      role: "Software Development Engineer 2",
      period: "2021–23",
      line: "Closed capability gaps across Expedia, Hotels.com and Vrbo, contributing to $325M in savings.",
    },
    {
      company: "Times Internet",
      logo: "/logos/times-internet.png",
      role: "Software Development Engineer",
      period: "2019–21",
      line: "Built a TensorFlow computer-vision pipeline over 11M+ images.",
    },
  ],

  education: [
    { school: "Carnegie Mellon University", detail: "MS Product Management", year: "2024" },
    { school: "KIIT", detail: "B.Tech, Computer Science", year: "2019" },
  ],

  contact: {
    heading: "Let’s talk.",
    body: "If you’re building AI products or physical AI, I’d like to hear about it.",
  },

  seo: {
    siteUrl: "https://www.anikasy.com",
    title: "Anika Yadav — I make sense of messy things",
    description:
      "Anika Yadav, Technical Product Manager. Things I’ve built: an on-device AI screen redactor, an account intelligence platform, and more.",
  },
} as const;

export type Media = {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
  // CSS object-position for the crop inside the 16:9 frame (default "center top").
  position?: string;
  // Small chip over the media, e.g. "Demo data", so nobody mistakes it for real records.
  badge?: string;
  // Longer version, linked from the tile ("Watch the full demo").
  fullSrc?: string;
  fullLabel?: string;
};

export type SiteConfig = typeof siteConfig;

/**
 * Semantic accents. Colour marks a *kind* of thing, never decorates.
 * `color` is contrast-safe on --paper, `onDark` on --ink; the Lab is the
 * only section that needs the second one.
 */
export const DISCIPLINE = {
  ai: { label: "AI", color: "var(--color-ai)", onDark: "var(--color-ai-on-dark)", tint: "var(--color-ai-tint)" },
  data: { label: "Data", color: "var(--color-data)", onDark: "var(--color-data-on-dark)", tint: "var(--color-data-tint)" },
  exp: { label: "Experiment", color: "var(--color-exp)", onDark: "var(--color-exp-on-dark)", tint: "var(--color-exp-tint)" },
  // No palette of its own yet: reuses the Data accent so no new colour tokens are needed.
  platform: { label: "Platform", color: "var(--color-data)", onDark: "var(--color-data-on-dark)", tint: "var(--color-data-tint)" },
  personal: { label: "Personal", color: "var(--color-personal)", onDark: "var(--color-personal-on-dark)", tint: "var(--color-personal-tint)" },
} as const;

export type DisciplineKey = keyof typeof DISCIPLINE;
