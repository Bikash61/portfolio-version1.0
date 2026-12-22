import { ArrowRight, Info } from 'lucide-react'
import { focusAreas, growthLoop } from '@/content/next-chapter'
import { ButtonLink } from '@/components/ui'

export function NextChapter() {
  return (
    <section id="now" aria-labelledby="now-title" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <p className="eyebrow">Now · Next chapter</p>
            <h2 id="now-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-fg text-balance sm:text-4xl">
              Building growth systems for businesses
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-fg-muted text-pretty">
              <p>
                After WOPRO, I’m working toward a technology-driven growth practice. It’s for businesses that want to win
                more customers, run more efficiently and stop doing repetitive work by hand.
              </p>
              <p>
                It isn’t meant to be another social media, SEO or generic “AI automation” agency. The idea is to
                understand the whole growth process, from how a business finds customers to how it delivers and reports,
                and to sell measurable improvements rather than hours.
              </p>
              <p>
                What I bring is both sides: production engineering experience from WOPRO, and the marketing,
                partnerships and operations experience of co-founding Alpha Intern.
              </p>
            </div>

            <p className="mt-8 flex gap-3 rounded-xl border border-border bg-bg-subtle p-5 text-sm leading-relaxed text-fg-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fg-subtle" />
              <span>
                This is early. I’m validating which problems businesses will pay to solve, and there’s no client work to
                show yet. Case studies will appear here once there are real results.
              </span>
            </p>

            <ButtonLink href="/#contact" variant="secondary" className="mt-8">
              Talk through a growth or automation problem
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
          </div>

          <div data-reveal>
            <p className="eyebrow">How the work flows</p>
            <ol className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2" aria-label="Growth process">
              {growthLoop.map((step, i) => (
                <li key={step} className="flex items-center gap-1.5">
                  <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-fg">
                    <span className="mr-1.5 text-accent">{String(i + 1).padStart(2, '0')}</span>
                    {step}
                  </span>
                  {i < growthLoop.length - 1 && (
                    <ArrowRight aria-hidden="true" className="size-3.5 text-fg-subtle" />
                  )}
                </li>
              ))}
            </ol>

            <p className="eyebrow mt-10">Focus areas</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {focusAreas.map((area, i) => (
                <li
                  key={area.title}
                  className={`rounded-xl border border-border bg-surface p-5 ${i === focusAreas.length - 1 ? 'sm:col-span-2' : ''}`}
                >
                  <h3 className="text-[0.95rem] font-semibold text-fg">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{area.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
