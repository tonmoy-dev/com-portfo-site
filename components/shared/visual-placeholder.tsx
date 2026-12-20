"use client"

import * as React from "react"
import Image from "next/image"
import { Building2, ClipboardCheck, HardHat, Zap } from "lucide-react"

import { cn } from "@/lib/utils"

export type VisualVariant = "electrical" | "villa" | "commercial" | "management" | "about"

interface VisualPlaceholderProps {
  src: string
  alt: string
  variant: VisualVariant
  label?: string
  hasAsset?: boolean
  aspectClassName?: string
  className?: string
  priority?: boolean
}

const variantStyles: Record<
  VisualVariant,
  {
    bg: string
    accent: string
    gridOpacity: string
    icon: React.ComponentType<{ className?: string }>
    tag: string
  }
> = {
  electrical: {
    bg: "from-slate-900 via-slate-800 to-amber-950/90",
    accent: "text-amber-400",
    gridOpacity: "opacity-30",
    icon: Zap,
    tag: "Power & Transmission",
  },
  villa: {
    bg: "from-stone-900 via-slate-800 to-amber-900/75",
    accent: "text-amber-300",
    gridOpacity: "opacity-25",
    icon: Building2,
    tag: "Villa & Masonry",
  },
  commercial: {
    bg: "from-slate-950 via-slate-900 to-sky-950/85",
    accent: "text-sky-300",
    gridOpacity: "opacity-30",
    icon: HardHat,
    tag: "Structural & Commercial",
  },
  management: {
    bg: "from-slate-900 via-slate-800 to-slate-700",
    accent: "text-amber-400",
    gridOpacity: "opacity-30",
    icon: ClipboardCheck,
    tag: "Project Supervision",
  },
  about: {
    bg: "from-slate-950 via-slate-900 to-amber-950/80",
    accent: "text-amber-400",
    gridOpacity: "opacity-30",
    icon: HardHat,
    tag: "Engineering Excellence",
  },
}

export function VisualPlaceholder({
  src,
  alt,
  variant,
  label,
  hasAsset = false,
  aspectClassName = "aspect-[16/10]",
  className,
  priority = false,
}: VisualPlaceholderProps) {
  const [failed, setFailed] = React.useState(false)
  const style = variantStyles[variant]
  const Icon = style.icon

  if (hasAsset && !failed) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden bg-slate-900",
          aspectClassName,
          className
        )}
        data-asset-path={src}
      >
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={alt}
      data-asset-path={src}
      className={cn(
        "relative w-full overflow-hidden bg-gradient-to-br text-white",
        style.bg,
        aspectClassName,
        className
      )}
    >
      {/* Blueprint grid overlay */}
      <div
        className={cn(
          "bg-engineering-grid pointer-events-none absolute inset-0",
          style.gridOpacity
        )}
      />

      {/* Architectural SVG linework */}
      <svg
        viewBox="0 0 400 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {variant === "electrical" && (
          <>
            <path
              d="M70 230L100 50L130 230M82 150H118M88 105H112M65 80H135M60 120H140"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M270 230L300 40L330 230M282 145H318M288 98H312M262 72H338M256 116H344"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M65 80Q200 128 262 72M60 120Q195 162 256 116M135 80Q235 120 338 72"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          </>
        )}
        {variant === "villa" && (
          <>
            <rect x="70" y="95" width="160" height="120" stroke="currentColor" strokeWidth="1.8" />
            <rect x="230" y="130" width="95" height="85" stroke="currentColor" strokeWidth="1.8" />
            <path d="M55 95H245M220 130H338M95 125H135V165H95ZM155 125H200V165H155ZM255 155H295V215H255Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M40 215H360" stroke="currentColor" strokeWidth="2" />
          </>
        )}
        {(variant === "commercial" || variant === "management" || variant === "about") && (
          <>
            <rect x="85" y="45" width="95" height="175" stroke="currentColor" strokeWidth="1.8" />
            <rect x="195" y="85" width="115" height="135" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M105 70H160M105 95H160M105 120H160M105 145H160M105 170H160M215 110H290M215 135H290M215 160H290M215 185H290"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path d="M50 220H350" stroke="currentColor" strokeWidth="2" />
          </>
        )}
      </svg>

      {/* Subtle corner brackets */}
      <div className="pointer-events-none absolute inset-4">
        <span className="absolute start-0 top-0 size-4 border-s-2 border-t-2 border-amber-400/50" />
        <span className="absolute end-0 top-0 size-4 border-e-2 border-t-2 border-amber-400/50" />
        <span className="absolute bottom-0 start-0 size-4 border-b-2 border-s-2 border-amber-400/50" />
        <span className="absolute bottom-0 end-0 size-4 border-b-2 border-e-2 border-amber-400/50" />
      </div>

      {/* Centered content badge */}
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <div
          className={cn(
            "mb-3 flex size-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-xs",
            style.accent
          )}
        >
          <Icon className="size-6" />
        </div>
        <span className="text-[11px] font-semibold tracking-[0.18em] text-amber-300/90 uppercase">
          {style.tag}
        </span>
        {label && (
          <p className="mt-1.5 max-w-[26ch] text-xs leading-relaxed font-medium text-slate-200/90">
            {label}
          </p>
        )}
      </div>
    </div>
  )
}
