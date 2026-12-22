import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft } from 'lucide-react'
import { site } from '@/content/site'
import { getAllPosts, getPost } from '@/lib/journal'
import { formatDate } from '@/lib/format'
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/journal/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
  })
}

export default async function JournalPostPage({ params }: Params) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <article className="container-page pb-24 pt-10 sm:pt-14">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            author: { '@type': 'Person', name: site.name, url: site.url },
            mainEntityOfPage: absoluteUrl(`/journal/${post.slug}`),
            keywords: post.tags.join(', '),
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Journal', path: '/journal' },
            { name: post.title, path: `/journal/${post.slug}` },
          ]),
        ]}
      />

      <div className="mx-auto max-w-2xl">
        <Link href="/journal" className="group inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg">
          <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5" />
          Journal
        </Link>

        <header className="mt-10 border-b border-border pb-10">
          <p className="font-mono text-xs text-fg-subtle">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-fg text-balance sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-fg-muted">{post.description}</p>
          {post.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tags">
              {post.tags.map((t) => (
                <li key={t} className="rounded-md border border-border bg-bg-subtle px-2 py-0.5 font-mono text-xs text-fg-muted">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="prose mt-10">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // Markdown h1s are demoted so each page has a single h1.
              h1: ({ children }) => <h2>{children}</h2>,
              a: ({ href = '', children }) =>
                href.startsWith('http') ? (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {children}
                  </a>
                ) : (
                  <Link href={href}>{children}</Link>
                ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <footer className="mt-16 border-t border-border pt-8 text-sm text-fg-muted">
          Written by {site.name}. Questions or corrections?{' '}
          <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Re: ${post.title}`)}`} className="text-fg underline underline-offset-4">
            Email me
          </a>
          .
        </footer>
      </div>
    </article>
  )
}
