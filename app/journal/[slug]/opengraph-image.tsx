import { getAllPosts, getPost } from '@/lib/journal'
import { ogSize, renderOgImage } from '@/lib/og'

export const alt = 'Engineering journal post by Bikash Bashyal'
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  return renderOgImage({ eyebrow: 'Engineering journal', title: post?.title ?? 'Journal' })
}
