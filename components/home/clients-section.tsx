import { SectionHeader } from "@/components/shared/section-header"
import { clientsData } from "@/lib/data/clients"

export function ClientsSection() {
  return (
    <section
      id="clients"
      className="scroll-mt-20 border-t border-border bg-muted/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Trusted Partnerships"
          title="Clients & Corporate Partners"
          description="We are proud to support leading engineering, ICT, industrial, and energy organizations delivering critical projects across the region."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clientsData.map((client) => (
            <div
              key={client.id}
              data-asset-path={client.logoPath}
              className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-8 text-center shadow-xs transition-colors hover:border-brand-amber/50"
            >
              <div className="flex size-14 items-center justify-center rounded-xl border border-border bg-muted font-mono text-sm font-bold tracking-wider text-brand-navy dark:text-amber-300">
                {client.shortMark}
              </div>
              <h3 className="mt-4 text-sm font-bold text-foreground">
                {client.name}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {client.sector}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
