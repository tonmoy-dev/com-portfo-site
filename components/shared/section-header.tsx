import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
  align?: "start" | "center"
  inverted?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "start",
  inverted = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-start",
        className
      )}
    >
      <div
        className={cn(
          "mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase",
          align === "center" && "justify-center",
          inverted ? "text-amber-400" : "text-brand-amber"
        )}
      >
        <span
          className={cn(
            "h-0.5 w-6 rounded-full",
            inverted ? "bg-amber-400" : "bg-brand-amber"
          )}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={cn(
          "text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl",
          inverted ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            inverted ? "text-slate-300" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
