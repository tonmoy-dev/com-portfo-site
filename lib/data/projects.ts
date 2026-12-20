export type ProjectCategory = "electrical" | "villa" | "commercial"

export interface ProjectGalleryItem {
  path: string
  caption: string
  hasAsset: boolean
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  categoryLabel: string
  location: string
  client?: string
  summary: string
  description: string
  featured: boolean
  scopeHighlights: string[]
  coverPath: string
  hasCoverAsset: boolean
  gallery: ProjectGalleryItem[]
}

export const projectCategories: {
  id: "all" | ProjectCategory
  label: string
}[] = [
  { id: "all", label: "All Projects" },
  { id: "electrical", label: "Electrical & Transmission" },
  { id: "villa", label: "Villa & Residential" },
  { id: "commercial", label: "Institutional & Commercial" },
]

export const projectsData: ProjectItem[] = [
  {
    id: "ncb-bank-transmission",
    slug: "ncb-bank-electrical-transmission",
    title: "NCB Bank Project — Electricity Transmission Works",
    category: "electrical",
    categoryLabel: "Electrical & Transmission",
    location: "Kingdom of Saudi Arabia",
    client: "NCB Bank Project Scope",
    summary:
      "Power transmission and electrical grid civil works executed to strict institutional safety and utility reliability standards.",
    description:
      "Comprehensive electrical transmission civil works supporting the NCB Bank project infrastructure. Scope execution emphasized precision excavation, cable route integrity, concrete encasement, and timely coordination with electrical engineering teams.",
    featured: true,
    scopeHighlights: [
      "Power transmission civil & grid connectivity works",
      "Cable trench excavation, bedding, and protective concrete works",
      "Equipment pad preparation and earthing coordination",
      "Strict compliance with site safety and inspection protocols",
    ],
    coverPath: "/images/projects/ncb-bank-electrical-transmission/cover.jpg",
    hasCoverAsset: false,
    gallery: [
      {
        path: "/images/projects/ncb-bank-electrical-transmission/gallery-1.jpg",
        caption: "Transmission line civil corridor & trenching layout",
        hasAsset: false,
      },
      {
        path: "/images/projects/ncb-bank-electrical-transmission/gallery-2.jpg",
        caption: "Reinforced concrete foundation & electrical duct bank",
        hasAsset: false,
      },
      {
        path: "/images/projects/ncb-bank-electrical-transmission/gallery-3.jpg",
        caption: "Completed site reinstatement & access works",
        hasAsset: false,
      },
    ],
  },
  {
    id: "substation-civil-infrastructure",
    slug: "power-substation-civil-infrastructure",
    title: "Power Substation Civil Infrastructure & Control Building",
    category: "electrical",
    categoryLabel: "Electrical & Transmission",
    location: "Riyadh Region, KSA",
    summary:
      "Full civil scope for substation yards including transformer foundations, oil containment pits, control buildings, drainage, and boundary walls.",
    description:
      "A multi-discipline substation civil package drawing on M.A.B.S.A.M's 5+ years of electrical infrastructure experience, covering deep earthworks, heavy transformer slabs, internal access roads, and secure perimeter enclosures.",
    featured: false,
    scopeHighlights: [
      "Transformer & outdoor switchgear foundations",
      "Oil containment pits and site drainage networks",
      "Control building structural & finishing package",
      "Boundary wall, security fencing, and internal access roads",
    ],
    coverPath: "/images/projects/power-substation-civil-infrastructure/cover.jpg",
    hasCoverAsset: false,
    gallery: [
      {
        path: "/images/projects/power-substation-civil-infrastructure/gallery-1.jpg",
        caption: "Heavy transformer foundation formwork & reinforcement",
        hasAsset: false,
      },
      {
        path: "/images/projects/power-substation-civil-infrastructure/gallery-2.jpg",
        caption: "Control building structural works & cable basement",
        hasAsset: false,
      },
    ],
  },
  {
    id: "ksa-luxury-villa",
    slug: "ksa-luxury-villa-construction",
    title: "Private Villa Construction — Masonry & Stone Finishes",
    category: "villa",
    categoryLabel: "Villa & Residential",
    location: "Riyadh, Kingdom of Saudi Arabia",
    summary:
      "High-end residential villa construction featuring precision exterior masonry, architectural stone cladding, and warm interior wooden flooring.",
    description:
      "Turnkey residential villa delivery engineered for durability, thermal comfort, and refined architectural presentation. Our finishing crews executed exterior masonry, natural stone facade treatments, and high-specification interior wood flooring.",
    featured: true,
    scopeHighlights: [
      "Reinforced concrete structural frame & civil works",
      "Exterior masonry and premium natural stone finishes",
      "Interior wooden flooring and architectural trim",
      "External boundary walls, courtyard paving, and utilities",
    ],
    coverPath: "/images/projects/ksa-luxury-villa-construction/cover.jpg",
    hasCoverAsset: false,
    gallery: [
      {
        path: "/images/projects/ksa-luxury-villa-construction/gallery-1.jpg",
        caption: "Exterior masonry & architectural stone facade detail",
        hasAsset: false,
      },
      {
        path: "/images/projects/ksa-luxury-villa-construction/gallery-2.jpg",
        caption: "Interior wooden flooring & finishing craftsmanship",
        hasAsset: false,
      },
      {
        path: "/images/projects/ksa-luxury-villa-construction/gallery-3.jpg",
        caption: "Completed courtyard & perimeter elevation",
        hasAsset: false,
      },
    ],
  },
  {
    id: "residential-low-rise-development",
    slug: "residential-low-rise-development",
    title: "Residential Buildings & Family Villa Development",
    category: "villa",
    categoryLabel: "Villa & Residential",
    location: "Kingdom of Saudi Arabia",
    summary:
      "Low-rise residential structures and multi-unit villa works combining disciplined structural execution with modern residential finishes.",
    description:
      "End-to-end civil construction and site supervision for residential living spaces, balancing cost efficiency with dependable structural integrity, neat MEP coordination, and lasting finishing standards.",
    featured: false,
    scopeHighlights: [
      "Substructure, foundations, and concrete superstructure",
      "Blockwork, plastering, waterproofing, and thermal insulation",
      "Interior floor finishes & exterior elevation treatments",
      "On-site QA/QC inspection and schedule supervision",
    ],
    coverPath: "/images/projects/residential-low-rise-development/cover.jpg",
    hasCoverAsset: false,
    gallery: [
      {
        path: "/images/projects/residential-low-rise-development/gallery-1.jpg",
        caption: "Multi-unit residential structural elevation",
        hasAsset: false,
      },
      {
        path: "/images/projects/residential-low-rise-development/gallery-2.jpg",
        caption: "Completed facade masonry & entrance finishing",
        hasAsset: false,
      },
    ],
  },
  {
    id: "commercial-office-complex",
    slug: "commercial-office-multi-story-complex",
    title: "Commercial Office & Multi-Story Structural Works",
    category: "commercial",
    categoryLabel: "Institutional & Commercial",
    location: "Riyadh, Kingdom of Saudi Arabia",
    summary:
      "Multi-story commercial and office complex civil construction delivered with coordinated project planning, supervision, and site quality control.",
    description:
      "Structural development and building envelope execution for modern commercial and office facilities. Managed through tight schedule tracking, contract administration, and regular site engineering inspections.",
    featured: true,
    scopeHighlights: [
      "Multi-story reinforced concrete frame & slab execution",
      "Commercial envelope, masonry, and facade coordination",
      "Project planning, contract oversight & site supervision",
      "External access paving, parking, and site drainage",
    ],
    coverPath: "/images/projects/commercial-office-multi-story-complex/cover.jpg",
    hasCoverAsset: false,
    gallery: [
      {
        path: "/images/projects/commercial-office-multi-story-complex/gallery-1.jpg",
        caption: "Multi-story commercial frame & exterior envelope",
        hasAsset: false,
      },
      {
        path: "/images/projects/commercial-office-multi-story-complex/gallery-2.jpg",
        caption: "Site engineering supervision & structural inspection",
        hasAsset: false,
      },
    ],
  },
  {
    id: "institutional-community-facility",
    slug: "institutional-community-facility-works",
    title: "Institutional & Community Structural Development",
    category: "commercial",
    categoryLabel: "Institutional & Commercial",
    location: "Kingdom of Saudi Arabia",
    summary:
      "Public-serving institutional buildings and community structures engineered for heavy daily use, code compliance, and long-term durability.",
    description:
      "Civil and building construction works for institutional and community structures, emphasizing robust structural standards, clear safety procedures, and efficient resource coordination from mobilization to handover.",
    featured: false,
    scopeHighlights: [
      "Site preparation, grading, and deep foundation works",
      "Institutional-grade concrete & masonry construction",
      "Utility trenching, drainage, and boundary infrastructure",
      "Final inspection documentation & commissioning support",
    ],
    coverPath: "/images/projects/institutional-community-facility-works/cover.jpg",
    hasCoverAsset: false,
    gallery: [
      {
        path: "/images/projects/institutional-community-facility-works/gallery-1.jpg",
        caption: "Institutional facility structural development view",
        hasAsset: false,
      },
      {
        path: "/images/projects/institutional-community-facility-works/gallery-2.jpg",
        caption: "Perimeter access & site infrastructure completion",
        hasAsset: false,
      },
    ],
  },
]
