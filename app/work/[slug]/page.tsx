import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { getProject, projectOrder, projects, type Section } from '@/content/projects'
import { DiagramFigure } from '@/components/diagrams'
import { JsonLd } from '@/components/json-ld'
import { ExternalLink, Tag } from '@/components/ui'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return pageMetadata({
    title: `${project.title} — case study`,
    description: project.summary,
    path: `/work/${project.slug}`,
    type: 'article',
  })
}

function SectionBlock({ section }: { section: Section }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24" data-reveal>
      <h2 id={`${section.id}-title`} className="text-2xl font-semibold tracking-[-0.02em] text-fg">
        {section.title}
      </h2>
      {section.body?.map((p) => (
        <p key={p.slice(0, 32)} className="mt-4 text-[1.0625rem] leading-relaxed text-fg-muted text-pretty">
          {p}
        </p>
      ))}
      {section.cards && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {section.cards.map((c) => (
            <div key={c.title} className="rounded-xl border border-border bg-surface p-5">
              <h3 className="text-[0.95rem] font-semibold text-fg">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{c.text}</p>
            </div>
          ))}
        </div>
      )}
      {section.list && (
        <ul className="mt-5 grid gap-2.5 text-[1.0625rem] text-fg-muted">
          {section.list.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed">
              <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {section.note && (
        <p className="mt-5 flex gap-3 rounded-xl border border-border bg-bg-subtle p-5 text-sm leading-relaxed text-fg-muted">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fg-subtle" />
          <span>{section.note}</span>
        </p>
      )}
    </section>
  )
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const idx = projectOrder.indexOf(project.slug)
  const next = getProject(projectOrder[(idx + 1) % projectOrder.length])!

  const facts = [
    { label: 'Role', value: project.role },
    ...(project.period ? [{ label: 'Period', value: project.period }] : []),
    { label: 'Status', value: project.status },
  ]

  // Show diagrams after the first section so readers get context first.
  const [first, ...remaining] = project.sections

  return (
    <article className="pb-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />

      <header className="border-b border-border">
        <div className="container-page pb-14 pt-10 sm:pt-14">
          <nav aria-label="Breadcrumb">
            <Link href="/work" className="group inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg">
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5" />
              All work
            </Link>
          </nav>
          <p className="eyebrow mt-10">{project.kind}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-fg text-balance sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted text-pretty sm:text-xl">{project.summary}</p>

          <dl className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">{f.label}</dt>
                <dd className="mt-2 text-sm text-fg">{f.value}</dd>
              </div>
            ))}
            {project.links.length > 0 && (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Links</dt>
                <dd className="mt-2 flex flex-col gap-1 text-sm">
                  {project.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href} className="text-fg underline-offset-4 hover:underline">
                      {l.label}
                    </ExternalLink>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          <div className="mt-8 flex flex-wrap gap-1.5" aria-label="Technologies and focus areas">
            {project.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </header>

      <div className="container-page grid gap-12 pt-14 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="eyebrow">On this page</p>
            <ul className="mt-4 grid gap-2 border-l border-border text-sm">
              {project.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-fg-subtle hover:border-fg hover:text-fg">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="grid max-w-3xl gap-14">
          {project.disclosure && (
            <p className="flex gap-3 rounded-xl border border-accent/25 bg-accent-soft p-5 text-sm leading-relaxed text-fg-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{project.disclosure}</span>
            </p>
          )}
          {first && <SectionBlock section={first} />}
          {project.diagrams?.map((d) => <DiagramFigure key={d.title} diagram={d} />)}
          {remaining.map((s) => (
            <SectionBlock key={s.id} section={s} />
          ))}
        </div>
      </div>

      <div className="container-page mt-24">
        <Link
          href={`/work/${next.slug}`}
          className="group flex flex-col gap-2 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <span>
            <span className="eyebrow">Next case study</span>
            <span className="mt-2 block text-xl font-semibold tracking-[-0.02em] text-fg">{next.title}</span>
          </span>
          <ArrowRight aria-hidden="true" className="size-5 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
        </Link>
      </div>
    </article>
  )
}
