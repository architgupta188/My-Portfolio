export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "AI"
  | "Frontend"
  | "Data Science"
  | "Computational Design"
  | "Upcoming"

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
  "Upcoming",
]

export const PROJECTS: ProjectEntry[] = [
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
      "VentureIQ startup validation dashboard preview displaying AI feedback and market analysis interface",
    githubUrl: null,
    liveUrl: null,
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
      "EcoToy Scanner application preview showing toy sustainability analysis, environmental score, and eco alternatives",
    githubUrl: null,
    liveUrl: null,
    statusLabel: "AI & Web App",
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
      "DSA Tracker interface showing Striver A2Z roadmap modules, completion checkmarks, and topic progress bars",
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
    githubUrl: null,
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
  {
    id: "more-projects-coming-soon",
    slug: "more-projects-coming-soon",
    title: "More Projects Coming Soon",
    shortTitle: "More Coming Soon",
    category: "Upcoming",
    categories: ["Upcoming"],
    description:
      "A placeholder for upcoming development and technical experiments.",
    problem:
      "Ongoing coursework, hackathons, and independent engineering builds are actively in progress.",
    solution:
      "This slot is reserved for upcoming full-stack applications, data engineering experiments, and software testing projects as they reach completion.",
    highlights: [
      "Reserved slot for forthcoming software engineering and data science builds",
      "Centralized data schema in data/projects.ts makes adding new entries straightforward",
      "Ready to link GitHub repositories, live demos, and screenshots once published",
    ],
    technologies: ["Software Development", "Data Science", "Testing"],
    image: "/images/projects/coming-soon.png",
    imageAlt:
      "Architectural blueprint placeholder card for upcoming software and data science projects",
    githubUrl: null,
    liveUrl: null,
    isPlaceholder: true,
    statusLabel: "In Progress",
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
