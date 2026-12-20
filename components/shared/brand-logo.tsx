import { cn } from "@/lib/utils"

interface BrandLogoProps {
  inverted?: boolean
  showSubtitle?: boolean
  className?: string
}

export function BrandLogo({
  inverted = false,
  showSubtitle = true,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative flex size-10 shrink-0 items-center justify-center rounded-lg border shadow-xs",
          inverted
            ? "border-white/20 bg-white/10 text-amber-400"
            : "border-brand-navy/15 bg-brand-navy text-amber-400 dark:border-amber-400/30 dark:bg-amber-400/15"
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="size-6"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 28V11L12 18L18 9L24 18L32 11V28"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M4 31H32"
            stroke="currentColor"
            strokeWidth="2"
            strokeOpacity="0.65"
          />
          <rect x="16" y="22" width="4" height="6" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col text-start leading-none">
        <span
          className={cn(
            "text-base font-bold tracking-[0.14em]",
            inverted ? "text-white" : "text-foreground"
          )}
        >
          M.A.B.S.A.M
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-[0.16em] uppercase",
              inverted ? "text-slate-300" : "text-muted-foreground"
            )}
          >
            Contracting Est.
          </span>
        )}
      </span>
    </span>
  )
}
