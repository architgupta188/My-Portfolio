export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "AI"
  | "Frontend"
  | "Data Science"
  | "Computational Design"

export interface ProjectEntry {
  id: string
  slug: string
  title: string
  shortTitle: string
  category: Exclude<ProjectCategory, "All">
  categories: Exclude<ProjectCategory, "All">[]
  description: string
  problem: string
  solution: string
  highlights: string[]
  technologies: string[]
  image: string
  imageAlt: string
  githubUrl: string | null
  liveUrl: string | null
  isPlaceholder?: boolean
  statusLabel: string
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI",
  "Frontend",
  "Data Science",
  "Computational Design",
]

export const PROJECTS: ProjectEntry[] = [
  {
    id: "evently",
    slug: "evently",
    title: "Evently — Full-Stack Event Ticket Booking System",
    shortTitle: "Evently",
    category: "Full-Stack",
    categories: ["Full-Stack", "Frontend"],
    description:
      "A full-stack event discovery and interactive seat-booking platform with a 2D SVG auditorium map, 5-minute PostgreSQL seat locks, FIFO waitlist alerts, and QR digital tickets.",
    problem:
      "Concurrent ticket sales risk double-booking popular seats and leave attendees uncertain about stage sightlines or sold-out availability.",
    solution:
      "Built a React 19 and TypeScript storefront paired with a FastAPI and PostgreSQL 17 backend using SELECT FOR UPDATE row locking, partial unique indexes, 5-minute seat locks, and FIFO waitlist workflows.",
    highlights: [
      "Interactive 2D SVG auditorium map with View from Seat stage sightlines",
      "5-minute PostgreSQL temporary seat locks with automatic expiry cleanup",
      "Transactional SELECT FOR UPDATE concurrency control and FIFO smart waitlist",
      "Deterministic QR digital tickets, calendar exports, and admin console",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Framer Motion",
    ],
    image: "/images/projects/evently.png",
    imageAlt:
      "Live Evently storefront screenshot displaying concert and stand-up comedy ticket discovery and event category filters",
    githubUrl: "https://github.com/architgupta188/Evently",
    liveUrl: "https://evently-india.vercel.app",
    statusLabel: "Full-Stack Web App",
  },
  {
    id: "ventureiq",
    slug: "ventureiq",
    title: "VentureIQ — AI Startup Validation Platform",
    shortTitle: "VentureIQ",
    category: "Full-Stack",
    categories: ["Full-Stack", "AI"],
    description:
      "An AI-powered platform designed to help entrepreneurs evaluate startup ideas through structured feedback and market analysis.",
    problem:
      "Early-stage founders often spend weeks building without structured validation across market demand, positioning, and execution risks.",
    solution:
      "Built a full-stack validation workflow that pairs authenticated project workspaces with AI-driven market analysis and structured startup feedback inside a unified dashboard.",
    highlights: [
      "Startup validation interface for capturing problem statements and target audiences",
      "Dashboard organizing evaluated concepts, scores, and iteration history",
      "Structured AI feedback broken down by feasibility, differentiation, and risks",
      "Market analysis workspace backed by PostgreSQL, Drizzle ORM, and JWT authentication",
    ],
    technologies: [
      "React",
      "Express.js",
      "PostgreSQL",
      "Drizzle ORM",
      "JWT Authentication",
    ],
    image: "/images/projects/ventureiq.png",
    imageAlt:
      "Live VentureIQ web application screenshot showing AI startup validation hero and intelligence path selection",
    githubUrl: "https://github.com/architgupta188/Stact-up-Project-Tool",
    liveUrl: "https://stact-up-project-tool.vercel.app",
    statusLabel: "Full-Stack & AI",
  },
  {
    id: "ecotoy-scanner",
    slug: "ecotoy-scanner",
    title: "EcoToy Scanner — Sustainable Toy Recommendation System",
    shortTitle: "EcoToy Scanner",
    category: "AI",
    categories: ["Full-Stack", "AI"],
    description:
      "An AI-based application designed to assess toy sustainability and age suitability through image-based analysis.",
    problem:
      "Parents and buyers rarely have immediate clarity on toy material composition, environmental impact, and age appropriateness while shopping.",
    solution:
      "Created an image-driven scanning experience powered by Gemini 1.5 Pro that evaluates materials, computes an environmental score, verifies age suitability, and surfaces greener alternatives.",
    highlights: [
      "Toy scanning interface supporting image upload and instant inspection",
      "Sustainability analysis detailing environmental impact and material composition",
      "Age suitability assessment alongside an explicit environmental score",
      "Alternative sustainable product recommendations stored via Supabase and PostgreSQL",
    ],
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "Gemini 1.5 Pro",
      "Tailwind CSS",
    ],
    image: "/images/projects/ecotoy-scanner.png",
    imageAlt:
      "Live EcoToy Scanner web application screenshot showing AI-powered toy sustainability analysis and impact statistics",
    githubUrl: "https://github.com/architgupta188/ecoscanner",
    liveUrl: "https://ecoscanner-seven.vercel.app",
    statusLabel: "AI & Web App",
  },
  {
    id: "pulsemetrics",
    slug: "pulsemetrics",
    title: "PulseMetrics — Analytics & Campaign KPI Dashboard",
    shortTitle: "PulseMetrics",
    category: "Full-Stack",
    categories: ["Full-Stack", "Data Science", "Frontend"],
    description:
      "A full-stack analytics dashboard for website traffic and campaign performance monitoring using interactive KPI views and REST APIs.",
    problem:
      "Marketing and product teams need an integrated view of traffic trajectories, conversion funnels, and campaign metrics without switching tools.",
    solution:
      "Built a full-stack React and TypeScript interface backed by FastAPI REST endpoints and SQLite storage, rendering interactive KPI trends via Recharts.",
    highlights: [
      "Interactive KPI and funnel dashboards built with React, TypeScript, and Recharts",
      "REST API endpoints engineered with FastAPI to process traffic trends and user activity",
      "Campaign attribution tracking across search, social, and referral channels",
      "Relational metrics persistence powered by SQLite for campaign reporting",
    ],
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "SQLite",
      "Recharts",
      "REST APIs",
    ],
    image: "/images/projects/pulsemetrics.png",
    imageAlt:
      "Live PulseMetrics analytics dashboard screenshot showing visitor KPIs, conversion rate, Visitors Overview trend graph, and AI Insights",
    githubUrl: "https://github.com/architgupta188/Pulse-Metrics",
    liveUrl: "https://pulse-metrics-nine.vercel.app",
    statusLabel: "Full-Stack & Analytics",
  },
  {
    id: "dsa-tracker",
    slug: "dsa-tracker",
    title: "DSA Tracker — Striver A2Z Roadmap Tracker",
    shortTitle: "DSA Tracker",
    category: "Frontend",
    categories: ["Frontend"],
    description:
      "A web application that helps users organize and monitor progress through the Striver A2Z DSA roadmap.",
    problem:
      "Working through hundreds of Data Structures and Algorithms problems across static sheets makes topic-level mastery and daily continuity difficult to track.",
    solution:
      "Designed a lightweight, zero-friction browser tracker using Local Storage to organize roadmap modules, mark problem completion, and visualize overall study momentum.",
    highlights: [
      "Structured Striver A2Z roadmap interface grouped by DSA topics",
      "Interactive problem tracking with persistent completion indicators",
      "Section-by-section progress tracking backed cleanly by browser Local Storage",
      "Fast client-side filtering without requiring login or backend overhead",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    image: "/images/projects/dsa-tracker.png",
    imageAlt:
      "Live DSA Tracker interface showing Striver A2Z DSA Progress Tracker modules, task filters, and completion counters",
    githubUrl: null,
    liveUrl: null,
    statusLabel: "Frontend Tool",
  },
  {
    id: "movie-ratings-clustering",
    slug: "movie-ratings-clustering",
    title: "Statistical Analysis and Clustering of Movie Ratings",
    shortTitle: "Movie Ratings Analysis",
    category: "Data Science",
    categories: ["Data Science"],
    description:
      "A data analysis project focused on statistical exploration and clustering of movie ratings.",
    problem:
      "Raw user rating datasets contain noisy distributions and overlapping genre preferences that obscure distinct audience rating patterns.",
    solution:
      "Conducted exploratory statistical analysis and unsupervised clustering in R to surface meaningful rating cohorts and visualize behavioral patterns across films.",
    highlights: [
      "Statistical exploration of rating distributions, variance, and outliers in R",
      "Unsupervised clustering separating distinct film and audience rating profiles",
      "Visual cluster maps and comparative charts communicating group characteristics",
      "Structured data exploration workflow supporting reproducible analysis",
    ],
    technologies: ["R", "Statistical Analysis", "Clustering", "Data Visualization"],
    image: "/images/projects/movie-ratings-clustering.png",
    imageAlt:
      "Statistical analysis and clustering preview showing scatter plot clusters and movie rating distributions in R",
    githubUrl: "https://github.com/architgupta188/Investigative_Statistical_Analysis_R",
    liveUrl: null,
    statusLabel: "Data Science",
  },
  {
    id: "design-computing",
    slug: "design-computing",
    title: "Design Computing — 3D Modeling with Rhino + Python",
    shortTitle: "Design Computing",
    category: "Computational Design",
    categories: ["Computational Design"],
    description:
      "An academic project involving computational design and 3D modeling.",
    problem:
      "Manual CAD modeling of repetitive parametric geometries limits rapid structural iteration and algorithmic exploration.",
    solution:
      "Combined Python scripting with Rhino 3D geometry pipelines to generate, iterate, and inspect procedural 3D forms programmatically.",
    highlights: [
      "Procedural 3D modeling workflows scripted directly in Python inside Rhino",
      "Parametric geometric outputs enabling controlled structural variation",
      "Multi-view computational design inspection across wireframe and shaded meshes",
      "Bridges algorithmic problem-solving with spatial 3D visualization",
    ],
    technologies: ["Rhino", "Python"],
    image: "/images/projects/design-computing.png",
    imageAlt:
      "Design Computing preview showing a parametric 3D wireframe surface modeled with Rhino and Python",
    githubUrl: null,
    liveUrl: null,
    statusLabel: "Academic Project",
  },
]

export function generateProjectSummaryMarkdown(): string {
  const lines: string[] = [
    "# Archit Gupta — Project Portfolio Summary",
    "",
    "B.Tech Computer Science and Engineering (Data Science), Manipal University Jaipur (2023–2027)",
    "GitHub: https://github.com/architgupta188",
    "LinkedIn: https://www.linkedin.com/in/archit-gupta-332851358",
    "",
    "---",
    "",
  ]

  for (const project of PROJECTS) {
    lines.push(`## ${project.title}`)
    lines.push(`Category: ${project.categories.join(", ")}`)
    lines.push(`Summary: ${project.description}`)
    lines.push(`Problem: ${project.problem}`)
    lines.push(`Solution: ${project.solution}`)
    lines.push(`Technologies: ${project.technologies.join(", ")}`)
    if (project.githubUrl) lines.push(`GitHub: ${project.githubUrl}`)
    if (project.liveUrl) lines.push(`Live Demo: ${project.liveUrl}`)
    lines.push("")
    lines.push("Key Highlights:")
    for (const item of project.highlights) {
      lines.push(`- ${item}`)
    }
    lines.push("")
  }

  return lines.join("\n")
}
