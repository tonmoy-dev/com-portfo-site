# Product Requirements Document (PRD) — M.A.B.S.A.M Contracting Est. Portfolio Website

> Consolidated from the client requirement analysis and website development proposal, updated with confirmed architectural and UX decisions.

---

## 1. Project Overview

- **Project Name:** M.A.B.S.A.M Contracting Est. Portfolio Website
- **Full Company Name:** Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est. (`M.A.B.S.A.M`)
- **Objective:** Build a professional, responsive, statically exported corporate website to showcase the company's engineering construction services, completed projects, mission/vision/values, equipment capacity, and contact channels to prospective clients and partners.
- **Target Audience:** Corporate clients, real estate developers, industrial partners, and public works agencies in the Kingdom of Saudi Arabia (KSA) and beyond.
- **Website Type:** Pure static website (`output: "export"`) built with Next.js, TypeScript, and Tailwind CSS, hosted on Ubuntu VPS (Contabo Cloud VPS 4) behind Nginx + Cloudflare DNS/SSL.

---

## 2. Site Architecture & Navigation

The site uses a **Hybrid Multi-Page** App Router architecture:

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | **Home / Landing Page** | High-impact hero, About Us snapshot, Services overview cards, Featured Projects showcase, Clients logo grid, and CTA to `/contact`. |
| `/about` | **About Us** | Detailed company background ("Who We Are"), Mission, Vision, Core Values, and experience highlights. |
| `/services` | **Services & Capacity** | Detailed breakdown of the 3 core service pillars plus Machinery & Equipment Capacity inventory. |
| `/projects` | **Projects** | Filterable project showcase (Electrical & Transmission, Villa & Residential, Institutional & Commercial) with detail modal + image gallery. |
| `/contact` | **Contact Us** | Riyadh physical & postal addresses, multi-line mobile contacts, official email & website, `mailto:` inquiry form, embedded Google Maps view, and social channels. |

### Global Navigation & Footer

- **Header / Navbar:**
  - Official **M.A.B.S.A.M** logo + brand name linking to `/`.
  - Primary navigation links: **Home** (`/`), **About Us** (`/about`), **Services** (`/services`), **Projects** (`/projects`), **Contact Us** (`/contact`), plus an optional **Clients** anchor link (`/#clients`) that smooth-scrolls when on `/` or navigates to `/#clients`.
  - Mobile responsive drawer/menu + subtle light/dark theme toggle (light-first default).
- **Footer:**
  - Brand summary, quick links to all 5 pages, Riyadh contact summary, copyright notice, and social media links (Facebook, Twitter/X, Instagram).

---

## 3. Page-by-Page Functional & Content Requirements

### 3.1 Home Page (`/`)

1. **Hero Section:**
   - High-impact construction/engineering visual background with legible dark/navy overlay.
   - Core company title: **Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est.** (`M.A.B.S.A.M`).
   - Concise value proposition and primary CTAs ("Explore Our Services" -> `/services`, "Request a Consultation" -> `/contact`).
2. **About Us Snapshot:**
   - Brief introductory summary highlighting the company's foundation, local KSA ownership, and dedication to engineering, construction, and project management, with a link to `/about`.
3. **Services Preview:**
   - High-level cards summarizing the 3 core offerings:
     1. Power Substation & Transmission Line Works
     2. Building Construction
     3. Construction Project Management
   - Each card links to `/services`.
4. **Featured Projects Showcase:**
   - Curated grid highlighting key completed projects (e.g., NCB Bank Project electricity transmission works, Villa projects, and infrastructural works), linking to `/projects`.
5. **Clients Section (`#clients`):**
   - Clean logo grid displaying trusted partners and corporate clients:
     - **MAN Enterprise**
     - **Almajal Alarabi Group - ICT**
     - **JAC**
     - **Energia**

---

### 3.2 About Us Page (`/about`)

1. **Who We Are:**
   - Detailed company background emphasizing local ownership, multi-disciplinary construction expertise, and commitment to delivering projects on schedule and within budget.
2. **Our Mission:**
   - To be a world-class engineering construction company providing efficient, affordable, sustainable, and high-quality, cost-effective services.
3. **Our Vision:**
   - To establish the firm as a regional market leader in civil engineering and building construction services.
4. **Our Values:**
   - Core corporate pillars focusing on:
     - **Professionalism**
     - **Integrity**
     - **Creativity**
     - **Positive Attitude**
     - **Lasting Client Solutions**

---

### 3.3 Services Page (`/services`)

1. **Power Substation & Transmission Line Civil Works:**
   - Coverage of **5+ years of experience** handling:
     - Earthworks
     - Transformer & outdoor equipment foundations
     - Oil pits
     - Cable trenches
     - Control buildings
     - Fencing & boundary walls
     - Drainage
     - Internal & access roads
2. **Building Construction:**
   - Comprehensive coverage of:
     - High-rise and low-rise residential buildings
     - Commercial structures
     - Institutional buildings
     - Villa projects
3. **Construction Project Management:**
   - Expert services covering:
     - Project planning and management
     - Contract management
     - Construction project supervision
     - Site inspections
4. **Our Capacity (Machinery & Equipment):**
   - Structured inventory categorized by equipment class:
     - **Earth Movers**
     - **Transport Equipment**
     - **Reinforced Concrete Equipment**
     - **Lightweight Machinery**

---

### 3.4 Projects Page (`/projects`)

- **Interactive Category Filter:** Tabs/pills for **All**, **Electrical & Transmission**, **Villa & Residential**, and **Institutional & Commercial**.
- **Project Detail Modal / Lightbox:** Clicking any project card opens a modal displaying the project title, category, client/location (when applicable), scope summary, and an interactive image gallery.
- **Required Categories & Coverage:**
  1. **Electrical Scope / Transmission Projects:** Power transmission and electrical grid works, substation infrastructure, and **NCB Bank project** electrical scopes.
  2. **Villa & Residential Projects:** High-end villa construction in KSA featuring exterior masonry, stone finishes, and interior wooden flooring.
  3. **Other Institutional & Commercial Projects:** Multi-story buildings, community structures, office complexes, and structural development works.

---

### 3.5 Contact Us Page (`/contact`)

1. **Contact Information:**
   - **Physical Address:** Hi Al Wazarat, Riyadh, Kingdom of Saudi Arabia
   - **Postal Address:** P.O. Box 2005, Riyadh 12624, Saudi Arabia
   - **Direct Mobile Lines (clickable `tel:` links):**
     - `+966 531555960`
     - `+966 546645707`
     - `+966 596430535`
   - **Official Email:** `mbsalmutairiest@gmail.com`
   - **Website:** `https://www.mbsalmutairiest.com`
   - **Social Media Channels:** Facebook, Twitter/X, Instagram (`@mbsalmutairians`, `@mbsalmutair_eng`)
2. **Contact Inquiry Form (`mailto:`):**
   - Client-side validated inquiry form (Name, Email, Phone, Subject/Service Interest, Message).
   - Because the site is a **pure static export** with no backend server, submitting the form composes a structured `mailto:mbsalmutairiest@gmail.com?subject=...&body=...` link and opens the user's default email client (with a fallback "Copy Email Details" action for convenience).
3. **Interactive Location Map:**
   - Responsive Google Maps `<iframe>` embed centered on **Hi Al Wazarat, Riyadh, Saudi Arabia**, paired with a **"Get Directions"** external link button.

---

## 4. Non-Functional Requirements

- **Static Export Compatibility:** Must build cleanly with `output: "export"` (`npm run build` outputs to `out/`). No Server Actions, no API routes, no dynamic server rendering.
- **Language & RTL Readiness:** English-first (`lang="en"`, `dir="ltr"`), built with logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) so Arabic (`rtl`) can be added seamlessly in the future.
- **Visual Direction:** Light-first corporate industrial theme (deep navy/slate primary + construction amber/gold accent) with optional dark mode toggle.
- **SEO & Accessibility:** Per-page `Metadata` (title, description, OpenGraph), semantic HTML landmarks, keyboard-accessible modals/menus, and responsive design across mobile, tablet, and desktop.
