# Sahan Madusanka — Engineering Portfolio

Interactive engineering portfolio for **Sahan Madusanka**, Electronic & Biomedical Engineering undergraduate at the **University of Moratuwa, Sri Lanka**, and Research Assistant at **Exertion Games Lab, Monash University**.

Built as a fast, static Next.js application powered directly by curated TypeScript data ([`src/data/cvData.ts`](src/data/cvData.ts)) and local media assets (`public/images/`)—with zero runtime database dependency.

---

## Sections & Features

- **Home (`#home`)**: Hero overview with quick links to Projects, Let's talk, and Google Scholar, an above-the-fold *Latest Writing* callout, and **Featured Blogs** cards linking to Medium articles.
- **Projects (`#projects`)**: Filterable portfolio across hardware, firmware, robotics, and HCI (`PCB Designing`, `Circuit Designing`, `Medical Instrumentation`, `Human Computer Interaction (HCI)`, `FPGA`, `Wearables`, `Robotics`, `BioSignal Processing`), with detailed modals showing specs, engineering highlights, image galleries, and repository/article/DOI/video links.
- **Publications (`#publications`)**: Peer-reviewed research papers (*InBite* at ACM CHI 2026; *The Wizard of Taste* at CHI EA '26 — Popular Choice Honorable Mention) and submitted manuscripts (*Forkestra*, Under Review at IJHCS 2026).
- **Experience (`#experience`)**: Academic progression and onsite research work at Exertion Games Lab, Monash University, paired with hardware prototyping photos.
- **Achievements (`#achievements`)**: Global research recognitions, national IoT & robotics competitions (SLIOT 2025 Champions, IESL Robogames, SLIIT Robofest, IEEE MicroMaze) with announcement & GitHub links, Inter-University Swimming Championships & University Colors, IEEE EMBS leadership, and certifications.
- **Education & Skills (`#education`)**: University & A/L academic records, categorized skills with custom SVG logos (`src/components/TechIcon.tsx`), coursework, languages, and academic references.
- **CV (`#cv`)**: Direct PDF view and download for `public/CV_Sahan_Madusanka.pdf`.
- **Let's talk (`#contact`)**: Copy-to-clipboard email box, pre-filled `mailto:` composer, downloadable CV, and channel cards for LinkedIn, GitHub, Google Scholar, and Medium.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, static prerendering)
- **UI & Language:** React 19, TypeScript 5
- **Typography:** Self-hosted via `next/font/google` — **Space Grotesk** (display), **Inter** (body), **JetBrains Mono** (technical labels & badges)
- **Styling:** Tailwind CSS v4 + custom CSS design tokens, Light/Dark mode (`data-mode`), and color themes (`data-theme`) in `app/globals.css`
- **Icons:** [Lucide React](https://lucide.dev/) + custom SVG hardware/brand icons (`src/components/TechIcon.tsx`)
- **Analytics:** `@vercel/analytics` (production)

---

## Quick Start

### Prerequisites
- **Node.js** `>= 20.0.0` (`npm` or `pnpm`)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

*(Note: `next.config.mjs` includes `allowedDevOrigins: ['192.168.1.4']` for local LAN device testing.)*

### 3. Typecheck & Production Build
```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Repository Structure

```text
engineering-portfolio/
├── app/
│   ├── globals.css              # Design tokens, light/dark themes, typography & responsive layouts
│   ├── layout.tsx               # Root layout, metadata, Google Fonts, default theme attributes
│   └── page.tsx                 # Main portfolio UI, tab navigation, filters, modals & contact composer
├── public/
│   ├── CV_Sahan_Madusanka.pdf   # Downloadable CV PDF
│   ├── blog-thumb-1.png         # Chopper-stabilized amplifier blog thumbnail
│   ├── hero-image.jpeg          # Hero portrait photo
│   ├── logo.svg / logo.png      # Header wordmark & brand assets
│   └── images/
│       ├── achievements/        # Award, competition & swimming photos
│       ├── blogs/               # Blog thumbnails
│       ├── experience/          # Monash University lab photos
│       ├── projects/            # Project photos, PCBs, schematics & waveforms
│       └── publications/        # Conference presentation thumbnails
├── src/
│   ├── components/
│   │   └── TechIcon.tsx         # Vector SVG icons for hardware platforms, EDA tools & social channels
│   └── data/
│       ├── cvData.ts            # Primary portfolio dataset (profile, projects, blogs, publications, awards, skills)
│       └── portfolioData.ts     # Navigation tabs and project filter categories
├── next.config.mjs              # Next.js configuration (allowedDevOrigins, unoptimized images)
├── package.json                 # Dependencies and npm scripts
├── tsconfig.json                # TypeScript configuration
├── AGENTS.md                    # Engineering & agent coding guidelines
└── CLAUDE.md                    # Project command quick reference
```

---

## Updating Content & Themes

- **Portfolio Data:** Edit [`src/data/cvData.ts`](src/data/cvData.ts) to update projects, blogs, publications, experience, achievements, skills, coursework, or references.
- **Navigation & Categories:** Edit [`src/data/portfolioData.ts`](src/data/portfolioData.ts) to adjust tabs or project filter categories.
- **Theme & Colors:** Default color theme (`cyan`, `blue`, `green`, `terracotta`) and light/dark mode (`light`, `dark`) are configured on `<html>` in [`app/layout.tsx`](app/layout.tsx) with palettes defined in [`app/globals.css`](app/globals.css).

---

## Security & Code Quality

- **Secret Scanning:** Pre-commit Gitleaks configuration in `.gitleaks.toml` and `.githooks/pre-commit`.
- **Static & Safe Rendering:** All portfolio content renders statically from typed TypeScript modules with no hardcoded credentials or external database calls at runtime.
