import Link from 'next/link'
import { getAllPosts } from '@/lib/journal'
import { formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Engineering journal',
  description:
    'Notes by Bikash Bashyal on architecture decisions, trade-offs and lessons from building full-stack and AI products.',
  path: '/journal',
})

export default function JournalPage() {
  const posts = getAllPosts()

  return (
    <div className="container-page pb-24 pt-14 sm:pt-20">
      <header className="max-w-2xl">
        <p className="eyebrow">Journal</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">Engineering journal</h1>
        <p className="mt-5 text-lg leading-relaxed text-fg-muted">
          Short write-ups on decisions and trade-offs from things I’ve built. Each one sticks to what I actually did.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="mt-12 text-fg-muted">No posts published yet.</p>
      ) : (
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/journal/${post.slug}`}
                className="group grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8"
              >
                <p className="font-mono text-xs text-fg-subtle sm:pt-1.5">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-fg text-balance group-hover:text-accent">
                    {post.title}
                    {post.draft && <span className="ml-2 align-middle font-mono text-xs text-danger">draft</span>}
                  </h2>
                  <p className="mt-2 max-w-2xl text-fg-muted">{post.description}</p>
                  <p className="mt-3 font-mono text-xs text-fg-subtle">
                    {post.readingMinutes} min read{post.tags.length > 0 && ` · ${post.tags.join(', ')}`}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
