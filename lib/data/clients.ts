export interface ClientItem {
  id: string
  name: string
  shortMark: string
  sector: string
  logoPath: string
  hasAsset: boolean
}

export const clientsData: ClientItem[] = [
  {
    id: "man-enterprise",
    name: "MAN Enterprise",
    shortMark: "MAN",
    sector: "Engineering & Contracting",
    logoPath: "/images/clients/man-enterprise.svg",
    hasAsset: false,
  },
  {
    id: "almajal-alarabi",
    name: "Almajal Alarabi Group - ICT",
    shortMark: "AAG",
    sector: "ICT & Infrastructure",
    logoPath: "/images/clients/almajal-alarabi.svg",
    hasAsset: false,
  },
  {
    id: "jac",
    name: "JAC",
    shortMark: "JAC",
    sector: "Industrial & Construction",
    logoPath: "/images/clients/jac.svg",
    hasAsset: false,
  },
  {
    id: "energia",
    name: "Energia",
    shortMark: "ENG",
    sector: "Power & Energy",
    logoPath: "/images/clients/energia.svg",
    hasAsset: false,
  },
]
