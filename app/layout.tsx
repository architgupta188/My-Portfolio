import type { Metadata, Viewport } from "next"
import { Anton, Manrope, Poppins } from "next/font/google"
import { ThemeProvider } from "@/components/layout/theme-provider"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Archit Gupta | Software Developer & Computer Science Student",
  description:
    "Explore the portfolio of Archit Gupta, a Computer Science (Data Science) student interested in software development, full-stack engineering, data science, and practical technology solutions.",
  openGraph: {
    title: "Archit Gupta | Software Developer & Computer Science Student",
    description:
      "I turn complex problems into practical digital solutions. Explore full-stack, data science, and software engineering projects by Archit Gupta.",
    type: "website",
    images: [
      {
        url: "/images/hero/developer-workspace.jpg",
        width: 840,
        height: 564,
        alt: "Pixel-art coding workspace illustration for Archit Gupta's developer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Archit Gupta | Software Developer & Computer Science Student",
    description:
      "Portfolio of Archit Gupta — Computer Science (Data Science) student building practical software across web and data.",
    images: ["/images/hero/developer-workspace.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1F0FF" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0C1B" },
  ],
  width: "device-width",
  initialScale: 1,
}

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var saved = localStorage.getItem('archit-portfolio-theme');
    if (saved === 'dark') document.documentElement.classList.add('dark');
  } catch(e) {}
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${poppins.variable} ${anton.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
