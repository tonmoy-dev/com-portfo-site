"use client"

import * as React from "react"
import { Check, Copy, ExternalLink, Send } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { companyData } from "@/lib/data/company"
import { cn } from "@/lib/utils"

interface FormState {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "Power Substation & Transmission Line Works",
  message: "",
}

const serviceOptions = [
  "Power Substation & Transmission Line Works",
  "Building Construction",
  "Luxury Villa & Residential Construction",
  "Construction Project Management",
  "General Inquiry / Partnership",
]

export function ContactForm() {
  const [form, setForm] = React.useState<FormState>(initialForm)
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({})
  const [submittedMailto, setSubmittedMailto] = React.useState<string | null>(null)
  const [copiedState, setCopiedState] = React.useState<"details" | "email" | null>(null)

  const composeBody = (data: FormState) => {
    return [
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      data.phone.trim() ? `Phone: ${data.phone.trim()}` : null,
      `Service / Subject: ${data.service}`,
      "",
      "Message:",
      data.message.trim(),
    ]
      .filter(Boolean)
      .join("\n")
  }

  const validate = (data: FormState) => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!data.name.trim()) nextErrors.name = "Please enter your full name."
    if (!data.email.trim()) {
      nextErrors.email = "Please enter your email address."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address."
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = "Please provide a brief project description (at least 10 characters)."
    }
    return nextErrors
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedMailto(null)
      return
    }

    const subject = `Project Inquiry: ${form.service} — ${form.name.trim()}`
    const body = composeBody(form)
    const mailtoUrl = `mailto:${companyData.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setSubmittedMailto(mailtoUrl)
    window.location.href = mailtoUrl
  }

  const handleCopy = async (mode: "details" | "email") => {
    const text =
      mode === "email"
        ? companyData.contact.email
        : `To: ${companyData.contact.email}\nSubject: Project Inquiry: ${form.service}\n\n${composeBody(form)}`

    try {
      await navigator.clipboard.writeText(text)
      setCopiedState(mode)
      window.setTimeout(() => setCopiedState(null), 2500)
    } catch {
      setCopiedState(null)
    }
  }

  const inputClassName =
    "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 text-start shadow-xs sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">
          Send a Project Inquiry
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Complete the form below to open your email client with a pre-filled
          message addressed directly to{" "}
          <span className="font-medium text-foreground">
            {companyData.contact.email}
          </span>
          .
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, name: event.target.value }))
            }
            aria-invalid={Boolean(errors.name)}
            className={cn(inputClassName, errors.name && "border-destructive")}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, email: event.target.value }))
            }
            aria-invalid={Boolean(errors.email)}
            className={cn(inputClassName, errors.email && "border-destructive")}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Phone Number <span className="text-xs text-muted-foreground">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="+966 5X XXX XXXX"
            value={form.phone}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, phone: event.target.value }))
            }
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Service Interest
          </label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, service: event.target.value }))
            }
            className={inputClassName}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Project Details / Message <span className="text-destructive">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell us about your project location, scope, timeline, or tender requirements..."
          value={form.message}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, message: event.target.value }))
          }
          aria-invalid={Boolean(errors.message)}
          className={cn(
            inputClassName,
            "resize-y",
            errors.message && "border-destructive"
          )}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 cursor-pointer rounded-lg bg-brand-amber px-6 font-semibold text-brand-amber-foreground hover:bg-brand-amber-hover"
          )}
        >
          <Send className="size-4" aria-hidden="true" />
          <span>Send via Email Client</span>
        </button>

        <button
          type="button"
          onClick={() => handleCopy("details")}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 cursor-pointer rounded-lg px-5 font-medium"
          )}
        >
          {copiedState === "details" ? (
            <>
              <Check className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Copied Inquiry</span>
            </>
          ) : (
            <>
              <Copy className="size-4" aria-hidden="true" />
              <span>Copy Inquiry Details</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleCopy("email")}
          className="cursor-pointer text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline sm:ms-auto"
        >
          {copiedState === "email" ? "Email address copied!" : "Copy email only"}
        </button>
      </div>

      {submittedMailto && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-brand-amber/35 bg-brand-amber-soft p-4 text-sm text-foreground"
        >
          <p className="font-semibold">
            Your email client should open with the pre-filled inquiry.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            If nothing opened automatically, use{" "}
            <a
              href={submittedMailto}
              className="inline-flex items-center gap-1 font-semibold text-brand-amber underline underline-offset-2"
            >
              <span>this direct mail link</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>{" "}
            or click <strong>Copy Inquiry Details</strong> above to paste it into
            your webmail.
          </p>
        </div>
      )}
    </form>
  )
}
