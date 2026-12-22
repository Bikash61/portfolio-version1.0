import { ButtonLink } from '@/components/ui'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl">This page doesn’t exist.</h1>
      <p className="mt-4 max-w-md text-lg text-fg-muted">
        The link may be out of date. The work, journal and resume are all reachable from here.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="secondary">
          See my work
        </ButtonLink>
      </div>
    </div>
  )
}
