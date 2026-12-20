export interface CoreValue {
  id: string
  title: string
  description: string
  iconName:
    | "shield-check"
    | "scale"
    | "lightbulb"
    | "sparkles"
    | "handshake"
}

export interface SocialChannel {
  id: string
  platform: "Facebook" | "Twitter / X" | "Instagram"
  handle: string
  href: string
}

export interface NavItem {
  label: string
  href: string
}

export const companyData = {
  shortName: "M.A.B.S.A.M",
  fullName: "Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est.",
  tagline: "Engineering Construction & Infrastructure Excellence in Saudi Arabia",
  heroSubtitle:
    "A locally owned Saudi contracting establishment delivering power substation civil works, building construction, and construction project management on schedule and within budget.",
  aboutSnapshot:
    "Founded with local ownership in the Kingdom of Saudi Arabia, Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est. (M.A.B.S.A.M) brings multi-disciplinary engineering, construction, and project management expertise to corporate clients, real estate developers, industrial partners, and public works agencies.",
  whoWeAre: [
    "Mohammed Abdullah Bin Saedan Al Mutairi Contracting Est. (M.A.B.S.A.M) is a locally owned engineering and construction firm headquartered in Riyadh, Kingdom of Saudi Arabia.",
    "We deliver multi-disciplinary construction capabilities spanning power substation and transmission line civil works, residential and commercial building construction, and end-to-end construction project management.",
    "Our teams are built around disciplined scheduling, cost control, site safety, and workmanship quality—ensuring every project is delivered on schedule, within budget, and to exacting technical standards.",
  ],
  mission:
    "To be a world-class engineering construction company providing efficient, affordable, sustainable, and high-quality, cost-effective services.",
  vision:
    "To establish the firm as a regional market leader in civil engineering and building construction services.",
  highlights: [
    {
      value: "5+ Years",
      label: "Power Substation & Transmission Civil Works Experience",
    },
    {
      value: "100% KSA",
      label: "Locally Owned Contracting Establishment in Riyadh",
    },
    {
      value: "3 Core",
      label: "Integrated Engineering & Construction Disciplines",
    },
    {
      value: "4 Classes",
      label: "Dedicated Machinery & Equipment Fleet Capacity",
    },
  ],
  values: [
    {
      id: "professionalism",
      title: "Professionalism",
      description:
        "Disciplined execution, certified engineering workflows, and reliable site coordination across every project phase.",
      iconName: "shield-check",
    },
    {
      id: "integrity",
      title: "Integrity",
      description:
        "Transparent communication, ethical contracting practices, and accountability to clients, partners, and regulators.",
      iconName: "scale",
    },
    {
      id: "creativity",
      title: "Creativity",
      description:
        "Practical engineering problem-solving that optimizes constructability, efficiency, and structural performance.",
      iconName: "lightbulb",
    },
    {
      id: "positive-attitude",
      title: "Positive Attitude",
      description:
        "Proactive, collaborative project teams focused on momentum, safety, and overcoming field challenges together.",
      iconName: "sparkles",
    },
    {
      id: "lasting-solutions",
      title: "Lasting Client Solutions",
      description:
        "Durable infrastructure and building outcomes engineered for long-term operational value and sustainability.",
      iconName: "handshake",
    },
  ] satisfies CoreValue[],
  contact: {
    physicalAddress: "Hi Al Wazarat, Riyadh, Kingdom of Saudi Arabia",
    postalAddress: "P.O. Box 2005, Riyadh 12624, Saudi Arabia",
    phones: [
      { display: "+966 53 155 5960", href: "tel:+966531555960" },
      { display: "+966 54 664 5707", href: "tel:+966546645707" },
      { display: "+966 59 643 0535", href: "tel:+966596430535" },
    ],
    email: "mbsalmutairiest@gmail.com",
    website: "https://www.mbsalmutairiest.com",
    websiteLabel: "www.mbsalmutairiest.com",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Hi+Al+Wazarat,+Riyadh,+Saudi+Arabia&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hi+Al+Wazarat+Riyadh+Saudi+Arabia",
  },
  socials: [
    {
      id: "facebook",
      platform: "Facebook",
      handle: "@mbsalmutairians",
      href: "https://www.facebook.com/mbsalmutairians",
    },
    {
      id: "twitter",
      platform: "Twitter / X",
      handle: "@mbsalmutair_eng",
      href: "https://x.com/mbsalmutair_eng",
    },
    {
      id: "instagram",
      platform: "Instagram",
      handle: "@mbsalmutair_eng",
      href: "https://www.instagram.com/mbsalmutair_eng",
    },
  ] satisfies SocialChannel[],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Clients", href: "/#clients" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies NavItem[],
  assets: {
    logoLight: "/images/brand/logo-light.svg",
    logoDark: "/images/brand/logo-dark.svg",
    heroImage: "/images/hero/construction-hero.jpg",
    aboutImage: "/images/about/company-overview.jpg",
  },
} as const
