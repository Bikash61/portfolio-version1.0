import Link from 'next/link'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { site } from '@/content/site'
import { GitHubIcon, LinkedInIcon } from '@/components/icons'
import { HeroVisual } from '@/components/hero-visual'
import { ButtonLink } from '@/components/ui'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]"
      />
      <div className="container-page grid items-center gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-28 lg:pt-28">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="font-mono text-xs tracking-wide text-fg-subtle">{site.roles.join(' · ')}</p>
            {site.location && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-fg-muted">
                <MapPin aria-hidden="true" className="size-3" />
                {site.location}
                {site.workRights && <span className="text-fg-subtle">· {site.workRights}</span>}
              </span>
            )}
            {site.availability && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-xs text-accent">
                <span className="size-1.5 rounded-full bg-accent" />
                {site.availability}
              </span>
            )}
          </div>

          <h1
            id="hero-title"
            className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] text-fg text-balance sm:text-6xl lg:text-[3.9rem]"
          >
            {site.headline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty">{site.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#work">
              Explore my work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/resume" variant="secondary">
              View resume
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost">
              Get in touch
            </ButtonLink>
          </div>

          <div className="mt-10 flex items-center gap-5 text-sm text-fg-subtle">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-fg"
            >
              <GitHubIcon className="size-4" />
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-fg"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroVisual />
        </div>
      </div>

      <div className="container-page">
        <Link
          href="/#now"
          className="group flex flex-col gap-1 border-y border-border py-4 text-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="text-fg-muted">
            <span className="mr-2 font-mono text-xs uppercase tracking-wider text-fg-subtle">Now</span>
            Working toward a growth practice: <span className="text-fg">AI, automation and growth systems</span> for
            businesses. Previously Technical Officer at Ablepoint Australia on WOPRO.
          </span>
          <span className="inline-flex items-center gap-1 text-fg">
            What I’m building next
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </section>
  )
}
