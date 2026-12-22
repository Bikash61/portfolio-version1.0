import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import type { Project } from '@/content/projects'
import { cn } from '@/lib/utils'
import { Tag } from './ui'

export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative grid overflow-hidden rounded-3xl border border-border bg-surface transition-colors duration-300 hover:border-border-strong lg:grid-cols-[1.15fr_1fr]"
      data-reveal
    >
      <div className="flex flex-col p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="eyebrow">{project.kind}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-xs text-accent">
            <span className="size-1.5 rounded-full bg-accent" />
            {project.status}
          </span>
        </div>
        <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">{project.title}</h3>
        <p className="mt-2 text-sm text-fg-subtle">{project.role}</p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted text-pretty sm:text-lg">{project.summary}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg">
          Read the case study
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>

      <div className="relative border-t border-border bg-bg-subtle p-6 sm:p-10 lg:border-l lg:border-t-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
        <div className="relative">
          <p className="eyebrow">At a glance</p>
          <ul className="mt-4 grid gap-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-fg-muted">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        'group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card sm:p-7',
        className,
      )}
      data-reveal
    >
      <span className="eyebrow">{project.kind}</span>
      <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-fg">{project.title}</h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-fg-muted text-pretty">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg">
        Case study
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  )
}
