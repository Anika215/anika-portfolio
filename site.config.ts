/**
 * Central content + configuration for the site.
 *
 * Everything on the homepage is authored here. Copy marked WORKING COPY is
 * written to be believable and structurally correct — replace the words,
 * keep the shape.
 */

export const siteConfig = {
  name: "Anika Yadav",
  role: "Technical Product Manager",
  location: "Santa Clara, CA",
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
    { label: "Work", href: "#work" },
    { label: "Lab", href: "#lab" },
    { label: "Thinking", href: "#thinking" },
    { label: "About", href: "#about" },
  ],

  /* ------------------------------------------------------------------ */
  /* Introduction                                                        */
  /* ------------------------------------------------------------------ */
  hero: {
    // The scribble-to-line interaction targets `emphasis`, so keep it one word.
    lineOne: "I make sense of",
    emphasis: "messy",
    lineTwo: "things.",
    intro:
      "I investigate questions that don’t have clean answers, build AI-powered tools that earn their place, and turn what I find into something a person can actually use. Currently doing that for payments infrastructure at Velaura AI.",
    // Tiny margin note — one of the small human moments.
    marginNote: "Usually mid-investigation.",
  },

  // Framing line for the whole site, used in the footer and metadata.
  premise: "An interactive notebook of things I build, investigate, and learn.",

  /* ------------------------------------------------------------------ */
  /* Selected work — 3 substantial projects, editorial rows              */
  /* WORKING COPY: replace the words, keep the fields.                   */
  /* ------------------------------------------------------------------ */
  projects: [
    {
      title: "Agentic Payments Layer",
      year: "2025",
      discipline: "ai",
      problem:
        "Enterprise finance teams were approving stablecoin payments by hand — every routing decision, every policy check, a person in a queue.",
      built:
        "An agent that reads payment intent in plain language, checks it against enterprise policy, picks a settlement route, and executes over AP2/X402/A2A.",
      contribution: "Product lead — architecture, policy model, agent guardrails, rollout",
      outcome: "~40% faster processing",
      outcomeDetail: "with no manual intervention in the approval path",
      tech: ["LLM agents", "Policy engine", "Stablecoin rails"],
      href: "",
      placeholder: true,
    },
    {
      title: "Grading Assistant",
      year: "2024",
      discipline: "exp",
      problem:
        "Professors spent more time writing the same feedback than teaching. Generic AI grading was worse than useless — confidently wrong, and it showed.",
      built:
        "A retrieval pipeline with per-student memory, tuned chunking, and an LLM-as-judge gate that blocked any release scoring below the bar.",
      contribution: "AI/ML product lead — retrieval design, eval harness, faculty research",
      outcome: "3.2 → 4.5 CSAT",
      outcomeDetail: "adopted by 10+ professors after 50 interviews",
      tech: ["RAG", "Golden datasets", "LLM-as-judge"],
      href: "",
      placeholder: true,
    },
    {
      title: "Visual Procurement Pipeline",
      year: "2023",
      discipline: "data",
      problem:
        "Expedia had 200K+ user-uploaded property photos and no reliable way to tell which ones were worth putting in front of a traveler.",
      built:
        "An ML pipeline chaining object detection, scene classification, and a quality model — scoring every upload for catalogue eligibility.",
      contribution: "Product manager — model requirements, quality thresholds, rollout",
      outcome: "+2.5% conversion",
      outcomeDetail: "83K catalogue entries, ~$25M revenue impact",
      tech: ["Computer vision", "Scene classification", "Ranking"],
      href: "",
      placeholder: true,
    },
  ],

  /* ------------------------------------------------------------------ */
  /* AI Lab — smaller, faster, more exploratory than projects            */
  /* `span` drives the irregular grid: "wide" takes two columns.         */
  /* ------------------------------------------------------------------ */
  lab: {
    intro:
      "Short experiments with a question, a method, and an honest result — including the ones that didn’t work.",
    experiments: [
      {
        n: "01",
        question: "Can an LLM detect a misleading chart?",
        hypothesis: "It will catch truncated axes but miss cherry-picked time ranges.",
        tried:
          "Fed 60 charts — half sound, half subtly manipulated — to a vision model and asked it to flag the distortion and name it.",
        result: "Caught 88% of truncated axes. Caught 31% of cherry-picked ranges.",
        status: "mostly confirmed",
        discipline: "data",
        span: "normal",
      },
      {
        n: "02",
        question: "How much does retrieval quality actually move the needle?",
        hypothesis: "Better chunking beats a bigger model.",
        tried: "Held the model fixed, varied chunk size and overlap across 200 research questions.",
        result: "Chunking changes swung answer accuracy 22 points. Model size swung it 6.",
        status: "confirmed",
        discipline: "ai",
        span: "normal",
      },
      {
        n: "03",
        question: "Can AI reliably extract structure from messy documents?",
        hypothesis: "Schema-constrained output will handle everything except missing fields.",
        tried: "Ran 80 inconsistent invoices through a strict schema with a validation-error retry loop.",
        result: "76/80 clean on first pass. The 4 failures were genuinely absent data.",
        status: "confirmed",
        discipline: "exp",
        span: "normal",
      },
      {
        n: "04",
        question: "Ask my portfolio anything.",
        hypothesis: "A grounded chatbot beats making you read six pages to find one answer.",
        tried: "Scoped the retrieval index, the citation rule, and the refusal behaviour. Not built yet.",
        result: "In progress — shipping when it can cite every claim it makes.",
        status: "in progress",
        discipline: "personal",
        span: "normal",
      },
      {
        n: "05",
        question: "Do \u201cAI\u201d job postings actually require AI skills?",
        hypothesis: "\u201cAI\u201d is doing positioning work in the title, not requirement work in the body.",
        tried:
          "Pulled 2,400 postings with \u201cAI\u201d in the title across 6 job families, then hand-coded every requirements section for concrete, named AI skills.",
        result: "Only 34% named a single concrete AI skill in their requirements.",
        status: "confirmed",
        discipline: "data",
        span: "wide",
        // The only experiment with a chart. Its presence is what widens the
        // card and splits it into two columns — see components/home/lab.tsx.
        unexpected:
          "Product roles were the worst offenders \u2014 and the ones that did name a skill overwhelmingly named prompt writing, not evaluation.",
        dataset: "2,400 postings \u00b7 6 job families \u00b7 Jan\u2013Jun 2026",
        method: "Keyword match on title \u00b7 manual coding of requirements",
        chart: {
          caption: "Share of \u201cAI\u201d postings naming a concrete AI skill, by job family",
          unit: "%",
          average: 34,
          averageLabel: "34% average",
          bars: [
            { label: "Research", value: 81 },
            { label: "Engineering", value: 64 },
            { label: "Data", value: 47 },
            { label: "Design", value: 29 },
            { label: "Product", value: 22 },
            { label: "Marketing", value: 14 },
          ],
        },
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* How I think — judgment, not capabilities                            */
  /* ------------------------------------------------------------------ */
  principles: [
    {
      n: "01",
      title: "AI should earn its place.",
      body: "The best version of most features has no model in it. I reach for AI when the alternative genuinely can’t do the job — not because it’s available.",
      discipline: "ai",
    },
    {
      n: "02",
      title: "Show your evidence.",
      body: "A claim without its working is decoration. Every number on this site can be traced to how it was measured.",
      discipline: "data",
    },
    {
      n: "03",
      title: "Measure before you marvel.",
      body: "Demos are easy and misleading. I build the eval set before the prompt, so “it feels better” has to survive contact with a number.",
      discipline: "exp",
    },
    {
      n: "04",
      title: "Make complexity understandable.",
      body: "If I can’t explain the tradeoff to the person who has to live with it, I don’t understand it well enough to ship it.",
      discipline: "personal",
    },
  ],

  /* ------------------------------------------------------------------ */
  /* About                                                               */
  /* ------------------------------------------------------------------ */
  about: {
    lead:
      "I started as an engineer building computer vision and NLG pipelines, moved into product, and never lost the habit of opening the hood.",
    body: "That’s the whole thing, really. I’m close enough to the system to know what a tradeoff actually costs, and far enough back to keep asking whether we should be building it at all. These days that means agentic payments infrastructure by day, and a running notebook of investigations by night.",
    exploring: [
      "Evaluation harnesses that survive contact with production",
      "Where LLM-as-judge quietly stops working",
      "Data journalism as a product discipline",
      "Tokenized deposits on permissioned networks",
    ],
    // Playful metadata — one of the small human moments.
    nowPlaying: [
      { k: "Reading", v: "The Art of Doing Science and Engineering" },
      { k: "Open tabs", v: "far too many" },
      { k: "Current bug", v: "off-by-one, probably" },
    ],
  },

  experience: [
    { company: "Velaura AI", role: "Technical Product Manager", period: "Present" },
    { company: "Prof Assist", role: "AI/ML Product Manager", period: "2024" },
    { company: "Expedia Group", role: "Product Manager", period: "2021–23" },
    { company: "Times Internet", role: "Software Engineer", period: "2019–21" },
  ],

  education: [
    { school: "Carnegie Mellon University", detail: "MS Product Management", year: "2024" },
    { school: "KIIT", detail: "B.Tech, Computer Science", year: "2019" },
  ],

  contact: {
    heading: "Have a messy question?",
    body: "AI products, agentic systems, payments infrastructure, or a dataset nobody’s looked at properly yet. I’d like to hear about it.",
  },

  seo: {
    siteUrl: "https://anika-yadav.example.com", // Replace after deploying.
    title: "Anika Yadav — I make sense of messy things",
    description:
      "An interactive notebook of things I build, investigate, and learn. AI products, data investigations, and experiments by Anika Yadav.",
  },
} as const;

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
  personal: { label: "Personal", color: "var(--color-personal)", onDark: "var(--color-personal-on-dark)", tint: "var(--color-personal-tint)" },
} as const;

export type DisciplineKey = keyof typeof DISCIPLINE;
