import { getProject, otherWork, projectOrder } from '@/content/projects'
import { site } from '@/content/site'
import { FeaturedProjectCard, ProjectCard } from '@/components/project-card'
import { ExternalLink } from '@/components/ui'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Work',
  description:
    'Case studies by Bikash Bashyal covering WOPRO at Ablepoint Australia, a full-stack company platform, an AI meeting analyzer, a churn prediction pipeline and the Alpha Intern startup.',
  path: '/work',
})

export default function WorkPage() {
  const [featured, ...rest] = projectOrder.map((slug) => getProject(slug)!)

  return (
    <div className="container-page pb-24 pt-14 sm:pt-20">
      <header className="max-w-2xl">
        <p className="eyebrow">Work</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">Case studies</h1>
        <p className="mt-5 text-lg leading-relaxed text-fg-muted">
          Each one covers the problem, the architecture, the decisions I made and what I’d change next.
        </p>
      </header>

      <h2 className="sr-only">All case studies</h2>
      <div className="mt-12 grid gap-5">
        <FeaturedProjectCard project={featured} />
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>

      <section aria-labelledby="other-title" className="mt-24">
        <h2 id="other-title" className="text-2xl font-semibold tracking-[-0.02em] text-fg">
          Smaller &amp; earlier projects
        </h2>
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {otherWork.map((w) => (
            <li key={w.href} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
              <div>
                <ExternalLink href={w.href} className="font-medium text-fg hover:text-accent">
                  {w.title}
                </ExternalLink>
                <p className="mt-1 text-sm text-fg-muted">{w.text}</p>
              </div>
              <p className="font-mono text-xs text-fg-subtle">{w.stack}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-fg-muted">
          Everything else, including coursework and practice repositories, is on{' '}
          <ExternalLink href={site.github} className="text-fg underline underline-offset-4">
            GitHub
          </ExternalLink>
          .
        </p>
      </section>
    </div>
  )
}
