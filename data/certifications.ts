export interface CertificationEntry {
  id: string
  title: string
  issuer: string
  iconPath: string
  thumbnailPath: string
  thumbnailAlt: string
  focusAreas: string[]
  verificationUrl: string | null
  issueDateLabel: string
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "google-ai-essentials",
    title: "Google AI Essentials Professional Certificate",
    issuer: "Google",
    iconPath: "/icons/skills/google-icon.svg",
    thumbnailPath: "/images/certificates/google-ai-essentials.png",
    thumbnailAlt:
      "Certificate preview card for Google AI Essentials Professional Certificate",
    focusAreas: [
      "AI Workflow Integration",
      "Prompt Engineering",
      "Responsible AI Evaluation",
    ],
    // Add official Coursera / Credly verification URL when supplied
    verificationUrl: null,
    issueDateLabel: "Verification link pending",
  },
  {
    id: "atlassian-agile-pm",
    title: "Atlassian Agile Project Management Certification",
    issuer: "Atlassian",
    iconPath: "/icons/skills/atlassian.svg",
    thumbnailPath: "/images/certificates/atlassian-agile.png",
    thumbnailAlt:
      "Certificate preview card for Atlassian Agile Project Management Certification",
    focusAreas: [
      "Agile & Scrum Delivery",
      "Backlog & Sprint Planning",
      "Cross-Functional Team Workflows",
    ],
    // Add official verification URL when supplied
    verificationUrl: null,
    issueDateLabel: "Verification link pending",
  },
]
