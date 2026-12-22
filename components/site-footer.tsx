import Link from 'next/link'
import { site } from '@/content/site'
import { GitHubIcon, LinkedInIcon } from './icons'

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-border">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-fg">{site.name}</p>
          <p className="mt-1">{site.roles.join(' · ')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/work" className="hover:text-fg">Work</Link>
          <Link href="/journal" className="hover:text-fg">Journal</Link>
          <Link href="/resume" className="hover:text-fg">Resume</Link>
          <a href={`mailto:${site.email}`} className="hover:text-fg">Email</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg" aria-label="GitHub profile (opens in a new tab)">
            <GitHubIcon className="size-[1.125rem]" />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg" aria-label="LinkedIn profile (opens in a new tab)">
            <LinkedInIcon className="size-[1.125rem]" />
          </a>
        </div>
      </div>
      <div className="container-page pb-10 text-xs text-fg-subtle">
        © {new Date().getFullYear()} {site.name}. Built with Next.js —{' '}
        <a href={site.sourceRepo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-fg">
          source on GitHub
        </a>
        .
      </div>
    </footer>
  )
}
