import type { Metadata } from 'next'
import { site } from '@/content/site'
import { education } from '@/content/experience'

export function absoluteUrl(pathname = '/') {
  return new URL(pathname, site.url).toString()
}

/** Per-page metadata with a consistent title template, canonical and social tags. */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: `${title} — ${site.name}`,
      description,
      siteName: site.name,
      locale: site.locale,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — ${site.name}`,
      description,
    },
  }
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': absoluteUrl('/#person'),
    name: site.name,
    url: site.url,
    image: site.avatar,
    jobTitle: site.role,
    description: site.seo.description,
    email: `mailto:${site.email}`,
    sameAs: [site.github, site.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: 'Sydney', addressRegion: 'NSW', addressCountry: 'AU' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.org },
    knowsAbout: [
      'Product engineering',
      'Full-stack web development',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'NestJS',
      'AWS',
      'Python',
      'Django',
      'PostgreSQL',
      'MongoDB',
      'REST APIs',
      'Docker',
    ],
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    url: site.url,
    name: `${site.name} — ${site.role}`,
    author: { '@id': absoluteUrl('/#person') },
    inLanguage: 'en-AU',
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
