import { processSteps } from '@/content/process'
import { SectionHeading } from '@/components/ui'

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="border-t border-border py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="approach-title"
          eyebrow="Engineering approach"
          title="How I take a product from idea to production"
          description="The same loop applies whether it’s a feature at work or a side project: understand first, keep the design simple, ship in small steps, and learn from real use."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li
              key={step.n}
              className={`group relative bg-surface p-6 transition-colors duration-300 hover:bg-surface-hover sm:p-7 ${
                i === processSteps.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
              data-reveal
            >
              <span className="font-mono text-sm text-accent">{step.n}</span>
              <h3 className="mt-6 text-base font-semibold tracking-[-0.01em] text-fg">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.text}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
              />
            </li>
          ))}
          <li className="hidden bg-bg-subtle p-6 sm:p-7 lg:flex lg:flex-col lg:justify-end" aria-hidden="true">
            <span className="font-mono text-xs text-fg-subtle">↺ repeat</span>
          </li>
        </ol>
      </div>
    </section>
  )
}
