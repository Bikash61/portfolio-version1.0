import { ArrowUpRight, Mail } from 'lucide-react'
import { site } from '@/content/site'
import { contactFormConfigured } from '@/lib/contact'
import { ContactForm } from '@/components/contact-form'
import { GitHubIcon, LinkedInIcon } from '@/components/icons'
import { buttonClasses } from '@/components/ui'

export function Contact() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Hello Bikash')}`

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-fg text-balance sm:text-5xl">
            Let’s build something useful.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-fg-muted text-pretty">
            I’m happy to talk about product engineering work, and with businesses exploring AI, automation or growth
            systems. Email is the fastest way to reach me.
          </p>

          <ul className="mt-10 grid gap-3">
            <li>
              <a
                href={mailto}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail aria-hidden="true" className="size-5 shrink-0 text-fg-subtle" />
                  <span className="min-w-0">
                    <span className="block text-xs text-fg-subtle">Email</span>
                    <span className="block truncate text-fg">{site.email}</span>
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
            <li className="grid gap-3 sm:grid-cols-2">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong"
              >
                <LinkedInIcon className="size-5 text-fg-subtle" />
                <span className="text-fg">LinkedIn</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong"
              >
                <GitHubIcon className="size-5 text-fg-subtle" />
                <span className="text-fg">GitHub</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div data-reveal>
          {contactFormConfigured ? (
            <ContactForm />
          ) : (
            <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-border-strong bg-bg-subtle p-8">
              <p className="text-lg font-medium text-fg">Prefer to write directly?</p>
              <p className="mt-2 text-fg-muted">
                Send an email with a little about the role, project or idea, and I’ll get back to you.
              </p>
              <a href={mailto} className={buttonClasses('primary', 'mt-6 self-start')}>
                <Mail aria-hidden="true" className="size-4" />
                Email {site.firstName}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
