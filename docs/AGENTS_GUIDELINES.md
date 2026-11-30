# Agent Implementation Guidelines — M.A.B.S.A.M Contracting Est.

> Technical and architectural guide for AI coding agents implementing the M.A.B.S.A.M portfolio website. Read this alongside [`docs/PRD.md`](file:///home/upay/Others/com-portfo-site/com-portfo-site/docs/PRD.md) and [`AGENTS.md`](file:///home/upay/Others/com-portfo-site/com-portfo-site/AGENTS.md) before writing code.

---

## 1. Tech Stack & Existing Repository Setup

- **Framework:** Next.js `16.4.6` (App Router) — **heed `AGENTS.md` Next.js 16 rules** and check `node_modules/next/dist/docs/` when in doubt about APIs.
- **Language:** TypeScript `^5` (`strict` mode).
- **Styling:** Tailwind CSS `^4` (`app/globals.css` using `@import "tailwindcss";` and `@theme inline`), `tw-animate-css`.
- **UI Primitives:** `shadcn` (`base-maia` style) powered by `@base-ui/react` and `lucide-react` icons.
  - Note: Add shadcn components via `npx shadcn@latest add <component>` as needed. Do not mix Radix primitives unless explicitly required; this repo uses `@base-ui/react`.
- **Theming:** `next-themes` is already wired in `components/theme-provider.tsx` (includes `d` keyboard shortcut).

---

## 2. Critical Architectural Constraints

### 2.1 Pure Static Export (`output: "export"`)

The site is deployed as **static files on an Ubuntu VPS with Nginx** (no Node.js runtime in production):

1. Update `next.config.ts` before building:
   ```ts
   import type { NextConfig } from "next"

   const nextConfig: NextConfig = {
     output: "export",
     images: {
       unoptimized: true,
     },
   }

   export default nextConfig
   ```
2. **Forbidden in this codebase:**
   - Do **NOT** create `app/api/**` route handlers (including Resend/email APIs).
   - Do **NOT** use `"use server"` / Server Actions.
   - Do **NOT** use `cookies()`, `headers()`, or dynamic routes without `generateStaticParams()`.
   - Do **NOT** rely on Next.js server-side image optimization (keep `images: { unoptimized: true }`).

### 2.2 Contact Form (`mailto:` Flow)

- Implement the `/contact` inquiry form as a `"use client"` component.
- Validate inputs client-side (Name, Email, Subject/Service, Message; optional Phone).
- On submit, build an encoded `mailto:mbsalmutairiest@gmail.com?subject=...&body=...` URL and trigger `window.location.href = mailtoUrl`.
- Provide a visible fallback/helper button to copy `mbsalmutairiest@gmail.com` or the formatted inquiry text in case the visitor has no desktop mail handler configured.

### 2.3 Hybrid Multi-Page Routing

Implement these 5 App Router routes:
- `app/page.tsx` (`/`) — Home / Landing Page (sections with `#about`, `#services`, `#projects`, `#clients` IDs for smooth anchor scrolling + links to full pages).
- `app/about/page.tsx` (`/about`) — About Us.
- `app/services/page.tsx` (`/services`) — Services & Machinery Capacity.
- `app/projects/page.tsx` (`/projects`) — Filterable Projects + Detail/Gallery Modal.
- `app/contact/page.tsx` (`/contact`) — Contact Info, `mailto:` Form, Google Maps `<iframe>` Embed.

Enable smooth scrolling (`scroll-smooth` on `<html>` or CSS `scroll-behavior: smooth;`).

### 2.4 RTL-Ready Logical CSS (`components.json` has `"rtl": true`)

- Launch in English (`<html lang="en" dir="ltr">`).
- **Always use Tailwind logical properties** so future Arabic (`dir="rtl"`) support requires zero layout refactoring:
  - Use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `rounded-e-*`.
  - Avoid `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right` for directional spacing/alignment.

---

## 3. Design System & Theme Guidelines

- **Mode:** Light-first corporate industrial aesthetic (`defaultTheme="light"` or `"system"` in `ThemeProvider` — update `components/theme-provider.tsx` to `defaultTheme="light"` if light-first is desired, while keeping the dark mode toggle functional).
- **Color Palette (update CSS variables in `app/globals.css`):**
  - **Primary:** Deep Corporate Navy / Slate (e.g., `#0F172A` / `#1E293B` or equivalent `oklch`).
  - **Accent:** Construction / Engineering Amber-Gold (e.g., `#D97706` / `#F59E0B`) for highlights, badges, and key CTAs.
  - **Surfaces:** Crisp white (`#FFFFFF`) and cool slate-tinted neutrals (`#F8FAFC`, `#F1F5F9`) in light mode; deep slate surfaces in dark mode.
- **Typography:** Keep `Inter` (`--font-sans`) and `Geist_Mono` (`--font-mono`) from `app/layout.tsx`. Use strong typographic hierarchy for engineering/corporate authority.

---

## 4. Recommended Directory & Data Structure

Keep content separated from UI components in typed data files under `lib/data/`:

```text
app/
├── layout.tsx              # Global Navbar + Footer + ThemeProvider + Site Metadata
├── globals.css             # Tailwind v4 + Corporate Navy/Amber theme tokens
├── page.tsx                # Home (/)
├── about/page.tsx          # About Us (/about)
├── services/page.tsx       # Services & Capacity (/services)
├── projects/page.tsx       # Projects (/projects)
└── contact/page.tsx        # Contact Us (/contact)

components/
├── layout/
│   ├── navbar.tsx          # Logo, nav links, mobile menu, theme toggle
│   └── footer.tsx          # Quick links, Riyadh info, social links, copyright
├── home/                   # Hero, AboutSnapshot, ServicesPreview, FeaturedProjects, ClientsGrid
├── projects/               # ProjectFilterGrid, ProjectModal (gallery + scope specs)
├── contact/                # ContactForm (mailto), RiyadhMapEmbed
└── ui/                     # shadcn/ui components

lib/
├── utils.ts
└── data/
    ├── company.ts          # Brand info, mission, vision, values, contact details, socials
    ├── services.ts         # 3 core services + machinery/equipment capacity inventory
    ├── projects.ts         # Typed projects across the 3 categories + gallery image paths
    └── clients.ts          # MAN Enterprise, Almajal Alarabi Group - ICT, JAC, Energia
```

---

## 5. Asset Manifest & Placeholder Strategy

Real photography and logos are not yet in `public/`. Reference assets using these deterministic paths under `public/images/` and render clean, styled SVG/UI placeholders (or `onError` / placeholder components) until real files are provided:

- **Brand:**
  - `public/images/brand/logo-light.svg` (or `.png`)
  - `public/images/brand/logo-dark.svg`
- **Hero & About:**
  - `public/images/hero/construction-hero.jpg`
  - `public/images/about/company-overview.jpg`
- **Services:**
  - `public/images/services/power-substation.jpg`
  - `public/images/services/building-construction.jpg`
  - `public/images/services/project-management.jpg`
- **Projects:**
  - `public/images/projects/<slug>/cover.jpg`
  - `public/images/projects/<slug>/gallery-1.jpg`, `gallery-2.jpg`, ...
- **Clients:**
  - `public/images/clients/man-enterprise.svg`
  - `public/images/clients/almajal-alarabi.svg`
  - `public/images/clients/jac.svg`
  - `public/images/clients/energia.svg`

> **Important:** Every placeholder must still look intentional and polished (e.g., geometric engineering pattern / branded placeholder card with aspect-ratio lock) so the site looks complete even before client photos are dropped in.

---

## 6. Deployment Target (Ubuntu VPS + Nginx + Cloudflare)

- Build command: `npm run build` (produces static `out/` directory).
- Nginx serves `/var/www/mbsalmutairiest/out` with `try_files $uri $uri.html $uri/ /index.html =404;` (or `trailingSlash: true` in `next.config.ts` if directory-style `/about/index.html` is preferred).
- Cloudflare handles DNS and SSL/TLS encryption.

---

## 7. Verification Checklist for Agents

Before finishing any implementation milestone, agents MUST run and verify:

1. `npm run typecheck` (`tsc --noEmit`) — zero TypeScript errors.
2. `npm run lint` — zero ESLint errors.
3. `npm run build` — succeeds cleanly with `output: "export"` and generates `out/`.
4. Verify all 5 routes (`/`, `/about`, `/services`, `/projects`, `/contact`) render cleanly in both desktop and mobile viewports, with zero console errors and working `mailto:` / `tel:` / map links.
