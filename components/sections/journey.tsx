import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { journey } from '@/content/experience'
import { SectionHeading } from '@/components/ui'

const kindLabel = { work: 'Work', venture: 'Venture', education: 'Education', award: 'Award' } as const

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="journey-title"
          eyebrow="Professional journey"
          title="From a data science degree to product engineering and growth"
        />

        <ol className="relative mt-14 border-l border-border">
          {journey.map((entry) => (
            <li key={entry.id} className="relative pb-12 pl-8 last:pb-0 sm:pl-10" data-reveal>
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border-2 border-bg bg-fg-subtle ring-1 ring-border"
              />
              <div className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <div className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                  <span>{kindLabel[entry.kind]}</span>
                  {entry.period && <span className="mt-1 block normal-case tracking-normal">{entry.period}</span>}
                </div>
                <div className="max-w-2xl">
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-fg">
                    {entry.href ? (
                      <a href={entry.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        {entry.org}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      entry.org
                    )}
                  </h3>
                  {entry.orgNote && <p className="mt-0.5 text-xs text-fg-subtle">{entry.orgNote}</p>}
                  {(entry.role || entry.location) && (
                    <p className="mt-1 text-sm text-fg-muted">
                      {[entry.role, entry.location].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-muted">{entry.summary}</p>
                  {entry.highlights.length > 0 && (
                    <ul className="mt-3 grid gap-1.5 text-sm text-fg-muted">
                      {entry.highlights.slice(0, 4).map((h) => (
                        <li key={h} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-fg-subtle" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.caseStudy && (
                    <Link
                      href={`/work/${entry.caseStudy}`}
                      className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-fg hover:text-accent"
                    >
                      Read the case study
                      <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
