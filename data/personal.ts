export interface PersonalInfo {
  name: string
  shortRole: string
  tagline: string
  supportingMessage: string
  location: string
  availability: string
  availabilityDetail: string
  targetRoles: string[]
  education: {
    institution: string
    degree: string
    specialization: string
    years: string
    expectedGraduation: string
  }
  aboutParagraphs: string[]
  email: string | null
  emailSetupNote: string
  githubUsername: string
  githubUrl: string
  resume: {
    pdfPath: string
    isPlaceholder: boolean
    lastUpdatedLabel: string
  }
}

export const PERSONAL_INFO: PersonalInfo = {
  name: "Archit Gupta",
  shortRole: "Computer Science (Data Science) Student · Software & Full-Stack Developer",
  tagline: "I turn complex problems into practical digital solutions.",
  supportingMessage:
    "I'm a Computer Science student who enjoys building software, exploring new technologies, working with data, and turning ideas into functional products.",
  location: "India",
  availability: "Open to Internships & Entry-Level Roles",
  availabilityDetail:
    "Available for Software Development, Frontend, Full-Stack, Backend, Data Analytics, Data Science, and QA opportunities.",
  targetRoles: [
    "Software Development Engineering",
    "Frontend Development",
    "Full-Stack Development",
    "Backend Development",
    "Data Analytics",
    "Data Science",
    "Quality Assurance & Testing",
  ],
  education: {
    institution: "Manipal University Jaipur",
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Engineering (Data Science)",
    years: "2023–2027",
    expectedGraduation: "July 2027",
  },
  aboutParagraphs: [
    "I'm currently pursuing a B.Tech in Computer Science and Engineering (Data Science) at Manipal University Jaipur.",
    "I enjoy working across software development, data science, and modern web technologies. I like understanding problems, experimenting with different approaches, and building practical solutions.",
    "Beyond coding, I have developed coordination and leadership experience through my role as Head of Events & Logistics at Apex Club MUJ.",
    "I'm interested in opportunities where I can learn, contribute, and grow as a software professional.",
  ],
  // Replace null with your verified email address when ready to publish
  email: null,
  emailSetupNote: "Add your email address in data/personal.ts to enable one-click copy.",
  githubUsername: "architgupta188",
  githubUrl: "https://github.com/architgupta188",
  resume: {
    // Place your resume PDF at public/documents/resume.pdf and set isPlaceholder to false
    pdfPath: "/documents/resume.pdf",
    isPlaceholder: true,
    lastUpdatedLabel: "Resume PDF pending upload",
  },
}
