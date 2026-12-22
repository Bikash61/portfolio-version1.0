import { getProject, projects } from '@/content/projects'
import { ogSize, renderOgImage } from '@/lib/og'

export const alt = 'Case study by Bikash Bashyal'
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  return renderOgImage({
    eyebrow: 'Case study',
    title: project?.title ?? 'Case study',
    subtitle: project?.kind,
  })
}
