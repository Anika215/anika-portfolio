/**
 * Central site configuration — the single place to edit everything on the
 * landing page: bio, links, experience, skills, and the three project slots.
 */

export const siteConfig = {
  name: "Anika Yadav",
  role: "Technical Product Manager",

  // The one-line positioning statement in the hero.
  tagline: "I build AI-native products",
  taglineAccent: "that ship and scale",

  // Short supporting paragraph under the hero headline.
  intro:
    "Technical PM working at the intersection of applied AI and financial infrastructure. I turn ambiguous problems into agentic systems, compliance-grade platforms, and products that hold up in production — with a CS background that means I can build the thing, not just spec it.",

  location: "Santa Clara, CA",
  email: "anika.yadav.work@gmail.com",
  availability: "Open to new opportunities",

  // Replace the LinkedIn/GitHub URLs with your real profile links.
  social: {
    github: "https://github.com/Anika215",
    linkedin: "https://www.linkedin.com/in/anika-yadav-ay521/",
    email: "mailto:anika.yadav.work@gmail.com",
  },

  // Drop a PDF at public/resume.pdf, then flip this to true to enable the button.
  resumePath: "/resume.pdf",
  resumeAvailable: false,

  // Drop a photo at public/anika.jpg (square crop works best), then set this
  // to true. Until then a styled monogram placeholder renders in its place.
  photoPath: "/anika.jpg",
  photoAvailable: true,

  // In-page anchor navigation — this is a single-page site.
  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  // Quick stats strip under the hero.
  stats: [
    { value: "6+", label: "Years building products" },
    { value: "$100M+", label: "Monthly volume enabled" },
    { value: "CMU", label: "MS Product Management" },
  ],

  // What you actually do — shown as the About section's focus areas.
  focusAreas: [
    {
      title: "Agentic AI systems",
      body: "Designing autonomous agents that plan, route, and execute real transactions — with policy guardrails and human-in-the-loop escalation where it matters.",
      accent: "brand",
    },
    {
      title: "AI product strategy",
      body: "Taking AI from demo to production: retrieval pipelines, golden datasets, LLM-as-judge evaluation gates, and the rollout playbooks that drive adoption.",
      accent: "cyan",
    },
    {
      title: "Payments & compliance infra",
      body: "Stablecoin issuance, tokenized deposits, and KYC/AML pipelines built to regulatory standards without grinding shipping velocity to a halt.",
      accent: "pink",
    },
    {
      title: "Engineering fluency",
      body: "A CS degree and two years shipping ML pipelines in production, so I can read the code, scope the tradeoff, and earn engineering trust.",
      accent: "lime",
    },
  ],

  experience: [
    {
      company: "Velaura AI",
      role: "Technical Product Manager",
      period: "Present",
      location: "Santa Clara, CA",
      blurb:
        "Lead product for an AI-native enterprise stablecoin issuance and tokenized deposits platform, spanning agentic payments, compliance, and settlement architecture.",
      highlights: [
        "Defined wallet, transaction, and settlement APIs for a platform processing $100M+/month across institutional clients",
        "Built an agentic payments layer executing autonomous stablecoin routing over AP2/X402/A2A, cutting processing time ~40%",
        "Owned KYC/KYB/AML and sanctions screening design, reducing fraud detection gaps ~30% and manual review time 40%",
      ],
      accent: "brand",
      current: true,
    },
    {
      company: "Prof Assist",
      role: "AI/ML Product Manager",
      period: "Sep – Dec 2024",
      location: "Pittsburgh, PA",
      blurb:
        "Architected an agentic grading assistant for university faculty — retrieval pipeline, evaluation harness, and the adoption playbook behind it.",
      highlights: [
        "Designed chunking, embedding, and context-window strategy with per-student memory, lifting CSAT from 3.2 to 4.5",
        "Built golden datasets of 1,000+ expert-graded submissions and LLM-as-judge gates, reducing MSE 65%",
        "Ran 50+ faculty interviews to map workflows and AI adoption barriers, driving rollout across 10+ professors",
      ],
      accent: "cyan",
    },
    {
      company: "Expedia Group",
      role: "Product Manager",
      period: "Oct 2021 – Dec 2023",
      location: "Gurgaon, India",
      blurb:
        "Drove discovery and roadmap across 5+ product lines, shipping personalization and messaging experiences at global scale.",
      highlights: [
        "Unified self-serve capabilities across product lines, driving $325M in operational cost savings",
        "Revamped the global buyer–seller messaging inbox, generating ~$17M in incremental annual revenue",
        "Shipped an ML procurement pipeline across 200K+ uploads, lifting conversion 2.5% and revenue ~$25M",
      ],
      accent: "pink",
    },
    {
      company: "Times Internet",
      role: "Software Development Engineer",
      period: "Jun 2019 – Sep 2021",
      location: "Noida, India",
      blurb:
        "Built content automation and computer vision pipelines across editorial CMS systems — the engineering foundation I still build on.",
      highlights: [
        "Built an ingestion and publishing pipeline that cut article publishing time ~85%",
        "Shipped a TensorFlow CV pipeline for classification, face recognition, and spam detection, cutting moderation ~40%",
        "Developed a transformer-based NLG system for automated editorial reporting, reducing manual effort ~70%",
      ],
      accent: "lime",
    },
  ],

  education: [
    {
      school: "Carnegie Mellon University",
      detail: "MS Product Management (STEM) — Tepper School of Business",
      year: "2024",
    },
    {
      school: "Kalinga Institute of Industrial Technology",
      detail: "B.Tech, Computer Science",
      year: "2019",
    },
  ],

  skills: [
    { group: "AI & ML", items: ["Generative AI", "Agentic RAG", "Multimodal LLMs", "NLP", "Computer Vision", "TensorFlow", "LLM Evaluation"] },
    { group: "Engineering", items: ["Python", "Java", "REST APIs", "Microservices", "GitHub"] },
    { group: "Product", items: ["Roadmapping", "Discovery", "Figma", "Jira", "A/B Testing", "Go-to-Market"] },
    { group: "Domain", items: ["Stablecoins", "Tokenized Deposits", "KYC/AML", "Payments Infra", "Compliance"] },
  ],

  /**
   * Three project slots. Placeholder copy for now — replace `title`,
   * `summary`, `tags`, and the links when you decide what goes here.
   * Set `placeholder: false` once a slot holds a real project.
   */
  projects: [
    {
      title: "Project One",
      kicker: "Coming soon",
      summary:
        "Placeholder — a short description of the problem, what you built, and the outcome will go here. Replace this copy in site.config.ts once you've decided what this project is.",
      tags: ["AI", "Product"],
      accent: "brand",
      liveUrl: "",
      repoUrl: "",
      placeholder: true,
    },
    {
      title: "Project Two",
      kicker: "Coming soon",
      summary:
        "Placeholder — one or two sentences on the question you were answering, the approach you took, and what changed as a result. Swap in real copy when ready.",
      tags: ["Agents", "Infra"],
      accent: "cyan",
      liveUrl: "",
      repoUrl: "",
      placeholder: true,
    },
    {
      title: "Project Three",
      kicker: "Coming soon",
      summary:
        "Placeholder — the third showcase slot. Keep each summary tight and outcome-focused; the goal is to make someone want to click, not to explain everything up front.",
      tags: ["Data", "Evaluation"],
      accent: "pink",
      liveUrl: "",
      repoUrl: "",
      placeholder: true,
    },
  ],

  seo: {
    siteUrl: "https://anika-yadav.example.com", // Replace after deploying.
    title: "Anika Yadav — Technical Product Manager",
    description:
      "Technical Product Manager building AI-native products across agentic systems, applied AI, and payments infrastructure.",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Maps the `accent` keys used above to their CSS custom properties. */
export const ACCENTS = {
  brand: { color: "var(--color-brand)", soft: "var(--color-brand-soft)" },
  cyan: { color: "var(--color-accent-cyan)", soft: "var(--color-accent-cyan-soft)" },
  pink: { color: "var(--color-accent-pink)", soft: "var(--color-accent-pink-soft)" },
  lime: { color: "var(--color-accent-lime)", soft: "var(--color-accent-lime-soft)" },
} as const;

export type AccentKey = keyof typeof ACCENTS;
