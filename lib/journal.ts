import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

/**
 * Journal posts are Markdown files in /content/journal. To publish a post, add
 * a file like `my-post.md` with this frontmatter:
 *
 * ---
 * title: "Post title"
 * description: "One-sentence summary used on cards and in search results."
 * date: "2026-12-22"
 * tags: ["Architecture", "Django"]
 * draft: false
 * ---
 *
 * Drafts are visible in `next dev` but excluded from production builds.
 */

const JOURNAL_DIR = path.join(process.cwd(), 'content', 'journal')
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export type Post = {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  draft: boolean
  readingMinutes: number
  content: string
}

function readPost(file: string): Post {
  const slug = file.replace(/\.md$/, '')
  if (!SLUG_RE.test(slug)) {
    throw new Error(`Journal file "${file}" must be named in kebab-case (e.g. my-post.md).`)
  }
  const raw = fs.readFileSync(path.join(JOURNAL_DIR, file), 'utf8')
  const { data, content } = matter(raw)

  for (const key of ['title', 'description', 'date'] as const) {
    if (typeof data[key] !== 'string' && !(data[key] instanceof Date)) {
      throw new Error(`Journal post "${file}" is missing required frontmatter field "${key}".`)
    }
  }

  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date)
  if (Number.isNaN(Date.parse(date))) {
    throw new Error(`Journal post "${file}" has an invalid date "${date}". Use YYYY-MM-DD.`)
  }

  const words = content.trim().split(/\s+/).length
  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    content,
  }
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(JOURNAL_DIR)) return []
  const includeDrafts = process.env.NODE_ENV !== 'production'
  return fs
    .readdirSync(JOURNAL_DIR)
    .filter((f) => f.endsWith('.md'))
    .map(readPost)
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug)
}
