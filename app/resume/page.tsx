import Link from 'next/link'
import { Download } from 'lucide-react'
import { site } from '@/content/site'
import { journey } from '@/content/experience'
import { resume } from '@/content/resume'
import { buttonClasses } from '@/components/ui'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Resume',
  description:
    'Resume of Bikash Bashyal, Sydney-based Full-Stack Developer: Technical Officer at Ablepoint Australia on WOPRO, Python developer at The Quality SEO, and co-founder of Alpha Intern.',
  path: '/resume',
})

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2.5 border-b border-neutral-300 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-neutral-500">
      {children}
    </h2>
  )
}

export default function ResumePage() {
  const work = journey.filter((e) => e.kind === 'work' || e.kind === 'venture')
  const edu = journey.filter((e) => e.kind === 'education')
  const award = journey.find((e) => e.kind === 'award')
  const siteHost = new URL(site.url).host

  return (
    <div className="bg-bg-subtle pb-20 pt-10">
      <div className="container-page mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Resume</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-fg">{site.name}</h1>
          <p className="mt-1 text-sm text-fg-muted">The web version of my resume. Download the PDF for applications.</p>
        </div>
        <a href="/resume.pdf" download="Bikash-Bashyal-Resume.pdf" className={buttonClasses('primary', 'self-start sm:self-auto')}>
          <Download aria-hidden="true" className="size-4" />
          Download PDF
        </a>
      </div>

      <div className="px-4">
        <article
          aria-label="Resume"
          className="mx-auto w-full max-w-[210mm] bg-white px-6 py-8 text-[0.85rem] leading-[1.55] text-neutral-800 shadow-card sm:px-[14mm] sm:py-[12mm]"
        >
          <header className="border-b-2 border-neutral-900 pb-4">
            <p className="text-2xl font-semibold tracking-[-0.02em] text-neutral-950">{site.name}</p>
            <p className="mt-0.5 text-sm font-medium text-emerald-800">{resume.title}</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.8rem] text-neutral-600">
              {site.location && <li>{site.location}</li>}
              <li>
                <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
              </li>
              <li>
                <a href={site.linkedin} className="hover:underline">LinkedIn</a>
              </li>
              <li>
                <a href={site.github} className="hover:underline">github.com/{site.githubHandle}</a>
              </li>
              <li>
                <a href={site.url} className="hover:underline">{siteHost}</a>
              </li>
            </ul>
          </header>

          <section className="mt-5">
            <H2>Summary</H2>
            <p>{resume.summary}</p>
          </section>

          <section className="mt-5">
            <H2>Technical skills</H2>
            <dl className="grid gap-0.5">
              {resume.skills.map((g) => (
                <div key={g.label} className="sm:grid sm:grid-cols-[7.5rem_1fr] sm:gap-2">
                  <dt className="font-semibold text-neutral-950">{g.label}</dt>
                  <dd>{g.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-5">
            <H2>Experience</H2>
            <div className="grid gap-4">
              {work.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-semibold text-neutral-950">{e.role}</h3>
                    <p className="text-[0.78rem] text-neutral-500">{e.period}</p>
                  </div>
                  <p className="italic text-neutral-600">
                    {e.org}
                    {e.orgNote && ` (${e.orgNote})`}
                    {e.location && `, ${e.location}`}
                  </p>
                  {e.id === 'ablepoint' && (
                    <p className="mt-1">
                      <span className="font-semibold text-neutral-950">Flagship product: WOPRO</span> (
                      <a href="https://wopro.com.au/" className="text-emerald-800 underline underline-offset-2">wopro.com.au</a>), live
                      since December 2026. A marketplace connecting NDIS participants, support workers and providers, with
                      suburb-based search, staff-reviewed worker checks, written agreements, session bookings and approval
                      of hours. Built in a small engineering team.
                    </p>
                  )}
                  {e.id === 'quality-seo' && <p className="text-neutral-600">{e.summary}</p>}
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-neutral-400">
                    {e.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                    {e.id === 'ablepoint' && (
                      <li>
                        Used Claude Code daily: split work into small, separate tasks, set clear boundaries and context, and
                        corrected wrong assumptions before code went further.
                      </li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <H2>Selected projects</H2>
            <div className="grid gap-3">
              {resume.projects.map((p) => (
                <div key={p.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-semibold text-neutral-950">
                      {p.slug ? (
                        <Link href={`/work/${p.slug}`} className="hover:underline">{p.title}</Link>
                      ) : (
                        p.title
                      )}
                    </h3>
                    <p className="text-[0.78rem] text-neutral-500">{p.date}</p>
                  </div>
                  <p className="italic text-neutral-600">{p.stack}</p>
                  <p className="mt-0.5">{p.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <H2>Education</H2>
            {edu.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold text-neutral-950">{e.role}</h3>
                  <p className="text-[0.78rem] text-neutral-500">{e.period}</p>
                </div>
                <p>
                  {e.org}, {e.location}. {e.summary}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-5">
            <H2>Additional information</H2>
            {site.workRights && <p>Work rights: {site.workRights.toLowerCase()}.</p>}
            <p>
              Languages: English, Hindi, Nepali.{award && ` ${award.role}, ${award.org} ${award.period}.`}
            </p>
          </section>
        </article>
      </div>
    </div>
  )
}
