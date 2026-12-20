import Link from "next/link"
import { Globe, Mail, MapPin, Phone } from "lucide-react"

import { BrandLogo } from "@/components/shared/brand-logo"
import { companyData } from "@/lib/data/company"

function SocialIcon({ id }: { id: string }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
        <path d="M13.5 22v-8.25h2.77l.42-3.22H13.5V8.48c0-.93.26-1.57 1.6-1.57h1.7V4.03c-.3-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.24v2.39H7.4v3.22h2.79V22h3.31Z" />
      </svg>
    )
  }
  if (id === "twitter") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
        <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.26l-4.9-6.41L6.43 22H3.33l7.24-8.27L2.8 2h6.42l4.43 5.85L18.9 2Zm-1.1 18h1.73L8.27 3.9H6.41L17.8 20Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Footer() {
  const currentYear = 2026

  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4 text-start">
            <Link href="/" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              {companyData.fullName}. Delivering power substation civil works,
              building construction, and project management across the Kingdom
              of Saudi Arabia.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {companyData.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.platform} (${social.handle})`}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-amber-400/60 hover:bg-amber-400/15 hover:text-amber-300"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="text-start">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyData.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-amber-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-start">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services#power-substation"
                  className="transition-colors hover:text-amber-400"
                >
                  Power Substation & Transmission
                </Link>
              </li>
              <li>
                <Link
                  href="/services#building-construction"
                  className="transition-colors hover:text-amber-400"
                >
                  Building Construction
                </Link>
              </li>
              <li>
                <Link
                  href="/services#project-management"
                  className="transition-colors hover:text-amber-400"
                >
                  Construction Project Management
                </Link>
              </li>
              <li>
                <Link
                  href="/services#capacity"
                  className="transition-colors hover:text-amber-400"
                >
                  Machinery & Equipment Capacity
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="text-start">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Riyadh Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <span>
                  {companyData.contact.physicalAddress}
                  <br />
                  <span className="text-slate-400">
                    {companyData.contact.postalAddress}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {companyData.contact.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="transition-colors hover:text-amber-400"
                      dir="ltr"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="size-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${companyData.contact.email}`}
                  className="break-all transition-colors hover:text-amber-400"
                >
                  {companyData.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe
                  className="size-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <a
                  href={companyData.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-amber-400"
                >
                  {companyData.contact.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {companyData.fullName}. All rights reserved.
          </p>
          <p>
            Social Handles: {companyData.socials[0].handle} ·{" "}
            {companyData.socials[1].handle}
          </p>
        </div>
      </div>
    </footer>
  )
}
