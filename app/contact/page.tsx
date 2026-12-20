import type { Metadata } from "next"
import {
  ExternalLink,
  Globe,
  Mail,
  Mailbox,
  MapPin,
  Phone,
} from "lucide-react"

import { ContactForm } from "@/components/contact/contact-form"
import { PageHero } from "@/components/shared/page-hero"
import { SectionHeader } from "@/components/shared/section-header"
import { buttonVariants } from "@/components/ui/button"
import { companyData } from "@/lib/data/company"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact M.A.B.S.A.M Contracting Est. in Hi Al Wazarat, Riyadh, Saudi Arabia. Direct phone lines, official email, postal address, inquiry form, and office location map.",
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Connect With Our Riyadh Office"
        description="Reach our engineering and contracting team directly by phone, email, or project inquiry form regarding upcoming works in KSA."
        breadcrumbLabel="Contact Us"
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            {/* Left contact details column */}
            <div className="space-y-4 lg:col-span-2">
              <div className="rounded-2xl border border-border bg-card p-6 text-start shadow-xs">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-amber-soft text-brand-amber">
                    <MapPin className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      Physical Address
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {companyData.contact.physicalAddress}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-3 border-t border-border pt-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-amber-soft text-brand-amber">
                    <Mailbox className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      Postal Address
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {companyData.contact.postalAddress}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 text-start shadow-xs">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-amber-soft text-brand-amber">
                    <Phone className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      Direct Mobile Lines
                    </h2>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {companyData.contact.phones.map((phone) => (
                        <li key={phone.href}>
                          <a
                            href={phone.href}
                            dir="ltr"
                            className="font-mono font-medium text-foreground transition-colors hover:text-brand-amber"
                          >
                            {phone.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 text-start shadow-xs">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-amber-soft text-brand-amber">
                    <Mail className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-foreground">
                      Official Email
                    </h2>
                    <a
                      href={`mailto:${companyData.contact.email}`}
                      className="mt-1 block break-all text-sm font-medium text-foreground transition-colors hover:text-brand-amber"
                    >
                      {companyData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-3 border-t border-border pt-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-amber-soft text-brand-amber">
                    <Globe className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      Website
                    </h2>
                    <a
                      href={companyData.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-brand-amber"
                    >
                      <span>{companyData.contact.websiteLabel}</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 text-start shadow-xs">
                <h2 className="text-sm font-bold text-foreground">
                  Social Media Channels
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {companyData.socials.map((social) => (
                    <li
                      key={social.id}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-muted-foreground">
                        {social.platform}
                      </span>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground transition-colors hover:text-brand-amber"
                      >
                        {social.handle}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right inquiry form column */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Maps location */}
      <section className="border-t border-border bg-muted/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Office Location"
              title="Visit Us in Hi Al Wazarat, Riyadh"
              description={companyData.contact.physicalAddress}
            />
            <a
              href={companyData.contact.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 shrink-0 rounded-lg px-5 font-semibold"
              )}
            >
              <span>Get Directions</span>
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-md">
            <iframe
              title="M.A.B.S.A.M Contracting Est. — Hi Al Wazarat, Riyadh Map"
              src={companyData.contact.mapEmbedUrl}
              className="h-[360px] w-full border-0 sm:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
