export interface SocialLink {
  id: "github" | "linkedin" | "instagram" | "x"
  label: string
  href: string | null
  handle?: string
  visible: boolean
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/architgupta188",
    handle: "@architgupta188",
    visible: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/archit-gupta-332851358",
    handle: "Archit Gupta",
    visible: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: null,
    visible: false,
  },
  {
    id: "x",
    label: "X",
    href: null,
    visible: false,
  },
]
