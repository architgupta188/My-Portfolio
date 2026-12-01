# Archit Gupta — Developer Portfolio

Personal developer portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, **GSAP** (with `@gsap/react`, `ScrollTrigger`, `ScrollToPlugin`, `Flip`), **Motion**, **Lucide React**, and **EmailJS**, featuring the 3D **HelixRibbonHero** centerpiece.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check & build production static export (outputs to ./out)
npx tsc --noEmit
npm run build
```

---

## Centralized Content & Asset Configuration

All personal information, project entries, skills, leadership experience, certifications, and social links live inside `data/`:

- `data/personal.ts` — Tagline, bio, education summary, target roles, availability, direct `email` (`null` until supplied), and resume path config.
- `data/projects.ts` — Single source of truth powering the **HelixRibbonHero** ribbon, closing grid, project cards, project modal, and downloadable `.md` summary. Add `githubUrl` / `liveUrl` and screenshots anytime.
- `data/skills.ts` — Categorized technology stack paired with local full-color SVGs in `public/icons/skills/`.
- `data/experience.ts` — Leadership and future internship entries.
- `data/certifications.ts` — Certificate titles, focus areas, thumbnails (`public/images/certificates/`), and verification links.
- `data/social-links.ts` — GitHub & LinkedIn links (set `visible: true` and supply `href` when adding Instagram or X).

### Replacing Assets

- **Hero pixel-art illustration:** Replace `public/images/hero/developer-workspace.jpg` (keeps landscape framing).
- **Project screenshots (3:2 aspect ratio recommended):** Replace files inside `public/images/projects/`.
- **Certificate images:** Replace files inside `public/images/certificates/`.
- **Resume PDF:** Drop your PDF at `public/documents/resume.pdf` and set `resume.isPlaceholder: false` in `data/personal.ts`. Both the inline browser PDF preview and hero/section download buttons activate automatically.

---

## EmailJS Setup (Contact Form)

1. Create a free EmailJS account at [emailjs.com](https://www.emailjs.com/) and set up an Email Service + Email Template (`from_name`, `reply_to`, `company`, `purpose`, `message`, `to_name`).
2. Copy `.env.example` to `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Vercel & Custom Domain Deployment

1. Push this repository to GitHub (`architgupta188`).
2. Import the project in **Vercel** (`Next.js` preset; static export in `out/` builds automatically with `npm run build`).
3. Add the three `NEXT_PUBLIC_EMAILJS_*` variables under **Project Settings → Environment Variables**.
4. To attach a custom domain: open **Project Settings → Domains**, add your purchased domain, and configure the DNS `A` / `CNAME` records provided by Vercel.
