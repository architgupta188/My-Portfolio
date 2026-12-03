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
    verificationUrl:
      "https://drive.google.com/file/d/1Wl7KvU7AANhK9ilpln4yk6IFziDueYr8/view?usp=share_link",
    issueDateLabel: "Verified · Google & Coursera",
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
    verificationUrl:
      "https://drive.google.com/file/d/1aciWtUJilKHNB-OQF-In2Fkh8UA-1Ic6/view?usp=sharing",
    issueDateLabel: "Verified · Atlassian & LinkedIn Learning",
  },
  {
    id: "3d-modeling-python",
    title: "3D Modeling with Python",
    issuer: "Coursera (Computational Design)",
    iconPath: "/icons/skills/python.svg",
    thumbnailPath: "/images/certificates/3d-modeling-python.png",
    thumbnailAlt:
      "Certificate preview card for 3D Modeling with Python on Coursera",
    focusAreas: [
      "Python Scripting",
      "Computational Design",
      "Parametric 3D Modeling",
    ],
    verificationUrl:
      "https://drive.google.com/file/d/1h6NLyBCKMPe7zQhscrQFhyguzLzqbbe_/view?usp=share_link",
    issueDateLabel: "Verified · Coursera",
  },
]
