import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { getAllPosts } from '@/lib/journal'
import { absoluteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const latestPost = posts[0]?.date

  return [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/work'), changeFrequency: 'monthly', priority: 0.9 },
    ...projects.map((p) => ({
      url: absoluteUrl(`/work/${p.slug}`),
      changeFrequency: 'monthly' as const,
      priority: p.featured ? 0.9 : 0.8,
    })),
    { url: absoluteUrl('/resume'), changeFrequency: 'monthly', priority: 0.8 },
    {
      url: absoluteUrl('/journal'),
      ...(latestPost ? { lastModified: new Date(latestPost) } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...posts.map((p) => ({
      url: absoluteUrl(`/journal/${p.slug}`),
      lastModified: new Date(p.date),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
