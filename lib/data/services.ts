export interface ServiceItem {
  id: string
  slug: string
  title: string
  shortTitle: string
  summary: string
  experienceBadge?: string
  description: string
  scopes: string[]
  imagePath: string
  hasAsset: boolean
  iconName: "zap" | "building-2" | "clipboard-check"
  accentLabel: string
}

export interface EquipmentCategory {
  id: string
  title: string
  description: string
  items: string[]
  iconName: "hard-hat" | "truck" | "layers" | "wrench"
}

export const servicesData: ServiceItem[] = [
  {
    id: "power-substation",
    slug: "power-substation-transmission",
    title: "Power Substation & Transmission Line Civil Works",
    shortTitle: "Power Substations & Grid Civil Works",
    summary:
      "5+ years of specialized experience executing earthworks, equipment foundations, cable trenches, control buildings, drainage, and access infrastructure.",
    experienceBadge: "5+ Years Experience",
    description:
      "M.A.B.S.A.M brings over five years of dedicated civil engineering experience across electrical substation and transmission line environments in Saudi Arabia, executing precision concrete, utility, and site development works.",
    scopes: [
      "Bulk & precision earthworks and site grading",
      "Transformer and outdoor electrical equipment foundations",
      "Concrete oil containment pits and bund walls",
      "Cable trenches, duct banks, and pull pits",
      "Substation control buildings and auxiliary structures",
      "Perimeter fencing, gates, and boundary walls",
      "Stormwater and site drainage systems",
      "Internal service roads and heavy-duty access roads",
    ],
    imagePath: "/images/services/power-substation.jpg",
    hasAsset: false,
    iconName: "zap",
    accentLabel: "Electrical Infrastructure",
  },
  {
    id: "building-construction",
    slug: "building-construction",
    title: "Building Construction",
    shortTitle: "Building Construction",
    summary:
      "Turnkey civil and finishing execution for high-rise and low-rise residential buildings, commercial developments, institutional facilities, and custom villas.",
    experienceBadge: "Multi-Sector Delivery",
    description:
      "From structural concrete frames to high-end exterior masonry and interior finishing, our construction crews deliver durable residential, commercial, and institutional buildings engineered for KSA conditions.",
    scopes: [
      "High-rise and low-rise residential buildings",
      "Commercial structures and office complexes",
      "Institutional and community buildings",
      "Luxury private villa projects with stone and masonry finishes",
      "Interior fit-out including wooden flooring and architectural finishes",
      "Complete civil, structural, and external site works",
    ],
    imagePath: "/images/services/building-construction.jpg",
    hasAsset: false,
    iconName: "building-2",
    accentLabel: "Structural & Finishing",
  },
  {
    id: "project-management",
    slug: "construction-project-management",
    title: "Construction Project Management",
    shortTitle: "Project Management",
    summary:
      "Disciplined project planning, contract administration, construction supervision, and rigorous site inspections ensuring on-time, on-budget delivery.",
    experienceBadge: "End-to-End Oversight",
    description:
      "We partner with developers, corporate owners, and main contractors to maintain schedule integrity, quality compliance, safety standards, and transparent reporting from mobilization through handover.",
    scopes: [
      "Project planning, scheduling, and milestone management",
      "Contract management and subcontractor coordination",
      "Full-time construction project supervision",
      "Quality assurance and routine site inspections",
      "Progress documentation, cost tracking, and handover readiness",
    ],
    imagePath: "/images/services/project-management.jpg",
    hasAsset: false,
    iconName: "clipboard-check",
    accentLabel: "Governance & QA/QC",
  },
]

export const equipmentCapacity: EquipmentCategory[] = [
  {
    id: "earth-movers",
    title: "Earth Movers",
    description:
      "Heavy excavation, trenching, and grading machinery supporting substation sites, roadwork, and bulk earthmoving scopes.",
    items: [
      "Bulk excavation & trenching fleets",
      "Site grading & compaction machinery",
      "Backfill & leveling support equipment",
    ],
    iconName: "hard-hat",
  },
  {
    id: "transport-equipment",
    title: "Transport Equipment",
    description:
      "Reliable logistics and haulage capability keeping materials, aggregates, and mobilized crews moving on schedule.",
    items: [
      "Material & aggregate haulage trucks",
      "Heavy equipment mobilization transport",
      "Site logistics & crew support vehicles",
    ],
    iconName: "truck",
  },
  {
    id: "reinforced-concrete",
    title: "Reinforced Concrete Equipment",
    description:
      "Dedicated concreting assets for transformer foundations, oil pits, structural slabs, and multi-story frames.",
    items: [
      "Concrete pouring & placing equipment",
      "Vibration, curing & finishing tools",
      "Formwork & rebar fabrication support",
    ],
    iconName: "layers",
  },
  {
    id: "lightweight-machinery",
    title: "Lightweight Machinery",
    description:
      "Agile site tools and compact equipment engineered for precision masonry, MEP trenching, utility work, and finishing.",
    items: [
      "Compact trenching & cutting equipment",
      "Surface preparation & masonry tools",
      "Portable site power & lighting units",
    ],
    iconName: "wrench",
  },
]
