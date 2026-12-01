export interface ExperienceEntry {
  id: string
  role: string
  organization: string
  location: string
  period: string
  type: "leadership" | "internship" | "work"
  summary: string
  responsibilities: string[]
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "apex-club-muj",
    role: "Head of Events & Logistics",
    organization: "Apex Club, Manipal University Jaipur",
    location: "Jaipur, India",
    period: "Dates pending confirmation",
    type: "leadership",
    summary:
      "Leading event operations, cross-team coordination, and end-to-end logistics for student community initiatives at Manipal University Jaipur.",
    responsibilities: [
      "Event planning across schedules, venues, and speaker/activity tracks",
      "Logistics coordination for equipment, operational readiness, and on-ground flow",
      "Team coordination across volunteers and organizing sub-committees",
      "Live event execution under time constraints",
      "Real-time problem-solving when operational needs shift",
      "Supporting broader club activities and campus outreach",
    ],
  },
]
