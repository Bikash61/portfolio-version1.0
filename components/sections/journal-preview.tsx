import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllPosts } from '@/lib/journal'
import { formatDate } from '@/lib/format'
import { ButtonLink, SectionHeading } from '@/components/ui'

export function JournalPreview() {
  const posts = getAllPosts().slice(0, 3)
  if (posts.length === 0) return null

  return (
    <section id="journal" aria-labelledby="journal-title" className="border-t border-border bg-bg-subtle py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="journal-title"
            eyebrow="Engineering journal"
            title="Notes on decisions and trade-offs"
            description="Short write-ups from projects I’ve built, covering what I chose, why, and what I’d do differently."
          />
          <ButtonLink href="/journal" variant="secondary" className="shrink-0 self-start sm:self-auto">
            All posts
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} data-reveal>
              <Link
                href={`/journal/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-card"
              >
                <p className="font-mono text-xs text-fg-subtle">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
                </p>
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.01em] text-fg text-balance">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{post.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                  Read
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
