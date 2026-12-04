"use client"

/* Contact form, handled by Netlify Forms. Netlify registers the form from
   public/__forms.html at deploy time; this component posts to that file.
   Submissions appear under Forms in the Netlify dashboard, and Netlify
   emails each one to the address set in Forms -> Form notifications.
   Only works on the deployed site, not on localhost.

   Validation is our own (noValidate), so errors show inline under each field
   in the site's style instead of the browser's default tooltip. */

import { useRef, useState } from "react"
import type React from "react"
import { profile } from "@/content/site"

type Status = { kind: "idle" | "sending" | "sent" | "error"; message: string }
type Field = "name" | "email" | "message"
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>

const FORM_NAME = "contact"
const FORM_ENDPOINT = "/__forms.html"

const EMPTY: Values = { name: "", email: "", message: "" }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: Values): Errors {
  const errors: Errors = {}
  if (!v.name.trim()) errors.name = "Please enter your name."
  if (!v.email.trim()) errors.email = "Please enter your email address."
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = "That email address doesn't look right. Check for a typo."
  if (!v.message.trim()) errors.message = "Please write a message."
  else if (v.message.trim().length < 10) errors.message = "Add a little more detail (at least 10 characters)."
  return errors
}

const FIELDS: { id: Field; label: string; placeholder: string; type?: string; autoComplete?: string; max: number }[] = [
  { id: "name", label: "Name", placeholder: "Your name", autoComplete: "name", max: 120 },
  { id: "email", label: "Email", placeholder: "you@company.com", type: "email", autoComplete: "email", max: 200 },
  { id: "message", label: "Message", placeholder: "The role, the team, or what you'd like to talk about", max: 5000 },
]

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" })
  const refs = useRef<Partial<Record<Field, HTMLInputElement | HTMLTextAreaElement | null>>>({})

  function onChange(field: Field, value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    // After the first submit attempt, re-check as the visitor fixes things.
    if (attempted) setErrors(validate(next))
    if (status.kind === "error" || status.kind === "sent") setStatus({ kind: "idle", message: "" })
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)

    // Honeypot: real people never fill this hidden field.
    if (data.get("company")) {
      setValues(EMPTY)
      setStatus({ kind: "sent", message: "Thanks, your message is on its way." })
      return
    }

    setAttempted(true)
    const found = validate(values)
    setErrors(found)
    const firstInvalid = FIELDS.find((f) => found[f.id])
    if (firstInvalid) {
      refs.current[firstInvalid.id]?.focus()
      return
    }

    if (/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) {
      setStatus({ kind: "error", message: "The form only sends from the live site. Test it on gangatharan.netlify.app." })
      return
    }

    setStatus({ kind: "sending", message: "" })
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": FORM_NAME,
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }).toString(),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setValues(EMPTY)
      setErrors({})
      setAttempted(false)
      setStatus({ kind: "sent", message: "Thanks, your message is on its way. I'll reply by email." })
    } catch (err) {
      // A 404 usually means form detection is off in Netlify (Forms -> Enable form detection).
      // Log only the reason, never the form contents.
      console.error(`Contact form: submission failed: ${err instanceof Error ? err.message : String(err)}`)
      setStatus({ kind: "error", message: `That didn't send. Please email me directly at ${profile.email}.` })
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
      <h3 id="form-title" className="group-label">
        Or send a message
      </h3>
      <div className="group form-group">
        {FIELDS.map((f) => {
          const error = errors[f.id]
          const common = {
            id: `field-${f.id}`,
            name: f.id,
            value: values[f.id],
            placeholder: f.placeholder,
            maxLength: f.max,
            required: true,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `error-${f.id}` : undefined,
          }
          return (
            <div key={f.id} className="field" data-invalid={error ? "" : undefined}>
              <label className="mono field-label" htmlFor={`field-${f.id}`}>
                {f.label}
              </label>
              {f.id === "message" ? (
                <textarea
                  {...common}
                  rows={5}
                  ref={(el) => {
                    refs.current.message = el
                  }}
                  onChange={(e) => onChange("message", e.target.value)}
                />
              ) : (
                <input
                  {...common}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  ref={(el) => {
                    refs.current[f.id] = el
                  }}
                  onChange={(e) => onChange(f.id, e.target.value)}
                />
              )}
              {error && (
                <p id={`error-${f.id}`} className="field-error">
                  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" fill="currentColor" />
                    <path d="M8 4.5v4.2M8 11.2v.3" stroke="var(--surface)" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  {error}
                </p>
              )}
            </div>
          )
        })}
        <label className="sr-only" aria-hidden="true">
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" className="btn btn-primary form-submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className={`form-status form-status--${status.kind}`} role="status" aria-live="polite">
        {status.message}
      </p>
    </form>
  )
}
