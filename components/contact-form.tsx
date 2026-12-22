'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react'
import { site } from '@/content/site'
import { contactFormConfigured, emailjsConfig } from '@/lib/contact'
import { buttonClasses } from './ui'


type Fields = { name: string; email: string; topic: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = { state: 'idle' | 'sending' | 'sent' } | { state: 'error'; message: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TOPICS = ['Growth or automation project', 'Employment opportunity', 'Freelance / contract project', 'Collaboration', 'Something else']

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  else if (f.name.length > 100) e.name = 'Name must be 100 characters or fewer.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 20) e.message = 'Please write at least 20 characters so I can help properly.'
  else if (f.message.length > 5000) e.message = 'Message must be 5,000 characters or fewer.'
  return e
}

export function ContactForm() {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    // Honeypot: real users never see or fill this field.
    if (String(data.get('website') ?? '').length > 0) {
      setStatus({ state: 'sent' })
      return
    }

    const fields: Fields = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      topic: String(data.get('topic') ?? TOPICS[0]),
      message: String(data.get('message') ?? ''),
    }

    const found = validate(fields)
    setErrors(found)
    const firstInvalid = (Object.keys(found) as (keyof Fields)[])[0]
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    if (!contactFormConfigured) {
      setStatus({ state: 'error', message: `The form isn't configured. Please email ${site.email} directly.` })
      return
    }

    setStatus({ state: 'sending' })
    try {
      const emailjs = (await import('@emailjs/browser')).default
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: fields.name.trim(),
          from_email: fields.email.trim(),
          reply_to: fields.email.trim(),
          to_name: site.name,
          topic: fields.topic,
          message: `[${fields.topic}]\n\n${fields.message.trim()}`,
        },
        { publicKey: emailjsConfig.publicKey },
      )
      setStatus({ state: 'sent' })
      formRef.current?.reset()
    } catch {
      setStatus({
        state: 'error',
        message: `Your message couldn't be sent. Please try again, or email ${site.email} directly.`,
      })
    }
  }

  if (status.state === 'sent') {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center rounded-2xl border border-border bg-surface p-8">
        <CheckCircle2 aria-hidden="true" className="size-6 text-accent" />
        <p className="mt-4 text-lg font-medium text-fg">Thanks — your message is on its way.</p>
        <p className="mt-2 text-fg-muted">I usually reply within a few working days.</p>
        <button type="button" onClick={() => setStatus({ state: 'idle' })} className={buttonClasses('secondary', 'mt-6')}>
          Send another message
        </button>
      </div>
    )
  }

  const fieldClass =
    'mt-2 block w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-[0.95rem] text-fg placeholder:text-fg-subtle transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent aria-[invalid=true]:border-danger'

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="text-sm font-medium text-fg">
            Name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className={fieldClass}
          />
          {errors.name && (
            <p id={`${uid}-name-error`} className="mt-1.5 text-sm text-danger">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="text-sm font-medium text-fg">
            Email
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            className={fieldClass}
          />
          {errors.email && (
            <p id={`${uid}-email-error`} className="mt-1.5 text-sm text-danger">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor={`${uid}-topic`} className="text-sm font-medium text-fg">
          What&apos;s it about?
        </label>
        <select id={`${uid}-topic`} name="topic" className={fieldClass} defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor={`${uid}-message`} className="text-sm font-medium text-fg">
          Message
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          maxLength={5000}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          className={`${fieldClass} resize-y`}
          placeholder="A little about the role, project or idea…"
        />
        {errors.message && (
          <p id={`${uid}-message-error`} className="mt-1.5 text-sm text-danger">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status.state === 'sending'} className={buttonClasses('primary')}>
          {status.state === 'sending' ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <Send aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        <div aria-live="polite" className="text-sm">
          {status.state === 'error' && (
            <p className="flex items-start gap-2 text-danger">
              <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {status.message}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
