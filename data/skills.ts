export type SkillCategory =
  | "All"
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Libraries"
  | "Tools"

export interface SkillItem {
  id: string
  name: string
  category: Exclude<SkillCategory, "All">
  groupLabel: "Languages" | "Frameworks" | "Databases" | "Libraries" | "Tools"
  iconPath: string
  description: string
  invertInDark?: boolean
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Libraries",
  "Tools",
]

export const SKILLS: SkillItem[] = [
  // Languages
  {
    id: "java",
    name: "Java",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/java.svg",
    description: "Object-oriented programming & DSA foundations",
  },
  {
    id: "python",
    name: "Python",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/python.svg",
    description: "Data science, backend APIs & scripting",
  },
  {
    id: "c",
    name: "C",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/c3.svg",
    description: "Low-level memory & core systems concepts",
  },
  {
    id: "cpp",
    name: "C++",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/c-plusplus.svg",
    description: "Algorithms & performance-oriented problem solving",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/javascript.svg",
    description: "Interactive web applications & Node.js services",
  },
  {
    id: "sql",
    name: "SQL",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/sql.svg",
    description: "Relational queries, joins & schema design",
  },
  {
    id: "r",
    name: "R",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/r-lang.svg",
    description: "Statistical exploration, clustering & plotting",
  },
  {
    id: "html",
    name: "HTML",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/html.svg",
    description: "Semantic document structure & accessibility",
  },
  {
    id: "css",
    name: "CSS",
    category: "Languages",
    groupLabel: "Languages",
    iconPath: "/icons/skills/css.svg",
    description: "Responsive grids, layout systems & motion",
  },

  // Frameworks -> Frontend
  {
    id: "react",
    name: "React",
    category: "Frontend",
    groupLabel: "Frameworks",
    iconPath: "/icons/skills/react.svg",
    description: "Component-driven interfaces & stateful UIs",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "Frontend",
    groupLabel: "Frameworks",
    iconPath: "/icons/skills/tailwindcss.svg",
    description: "Utility-first styling & design tokens",
  },
  {
    id: "material-ui",
    name: "Material UI",
    category: "Frontend",
    groupLabel: "Frameworks",
    iconPath: "/icons/skills/material-ui.svg",
    description: "Accessible React UI component system",
  },

  // Frameworks -> Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    groupLabel: "Frameworks",
    iconPath: "/icons/skills/nodejs.svg",
    description: "Server-side JavaScript runtime & tooling",
  },
  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    groupLabel: "Frameworks",
    iconPath: "/icons/skills/express.svg",
    description: "REST API routing, auth & middleware",
    invertInDark: true,
  },
  {
    id: "flask",
    name: "Flask",
    category: "Backend",
    groupLabel: "Frameworks",
    iconPath: "/icons/skills/flask.svg",
    description: "Lightweight Python web backends & services",
    invertInDark: true,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend",
    groupLabel: "Frameworks",
    iconPath: "/icons/skills/fastapi.svg",
    description: "Typed high-speed Python API endpoints",
  },

  // Databases
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Database",
    groupLabel: "Databases",
    iconPath: "/icons/skills/postgres.svg",
    description: "Relational persistence & analytical querying",
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Database",
    groupLabel: "Databases",
    iconPath: "/icons/skills/supabase.svg",
    description: "Managed Postgres, auth & storage platform",
  },

  // Libraries
  {
    id: "pandas",
    name: "Pandas",
    category: "Libraries",
    groupLabel: "Libraries",
    iconPath: "/icons/skills/pandas-icon.svg",
    description: "Tabular cleaning, aggregation & transforms",
  },
  {
    id: "numpy",
    name: "NumPy",
    category: "Libraries",
    groupLabel: "Libraries",
    iconPath: "/icons/skills/numpy.svg",
    description: "Vectorized numerical arrays & linear math",
  },
  {
    id: "matplotlib",
    name: "Matplotlib",
    category: "Libraries",
    groupLabel: "Libraries",
    iconPath: "/icons/skills/matplotlib-icon.svg",
    description: "Exploratory charts & analytical plots",
  },

  // Tools
  {
    id: "git",
    name: "Git",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/git.svg",
    description: "Branching, version control & collaboration",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/github.svg",
    description: "Repository hosting, PRs & code review",
    invertInDark: true,
  },
  {
    id: "docker",
    name: "Docker",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/docker.svg",
    description: "Reproducible containers & local dev environments",
  },
  {
    id: "gcp",
    name: "Google Cloud Platform",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/google-cloud.svg",
    description: "Cloud services & deployment fundamentals",
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/visual-studio-code.svg",
    description: "Primary full-stack & TypeScript editor",
  },
  {
    id: "pycharm",
    name: "PyCharm",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/pycharm.svg",
    description: "Python debugging & data project IDE",
  },
  {
    id: "intellij",
    name: "IntelliJ IDEA",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/intellij-idea.svg",
    description: "Java development & refactoring environment",
  },
  {
    id: "visual-studio",
    name: "Visual Studio",
    category: "Tools",
    groupLabel: "Tools",
    iconPath: "/icons/skills/visual-studio.svg",
    description: "C/C++ development & debugging suite",
  },
]
