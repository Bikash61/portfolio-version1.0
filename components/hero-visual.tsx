/**
 * Decorative "idea → production" schematic for the hero. It shows the layers
 * a product passes through rather than imitating a terminal or code editor.
 * Pure HTML/CSS (no canvas, no JS) and hidden from assistive tech.
 */

const layers = [
  { label: 'UI', nodes: ['Web app', 'Admin', 'Design system'] },
  { label: 'API', nodes: ['Auth', 'Workflows', 'Integrations'] },
  { label: 'Data', nodes: ['PostgreSQL', 'MongoDB', 'Queues'] },
  { label: 'Infra', nodes: ['CI', 'Containers', 'Cloud'] },
]

export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative select-none">
      <div className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,var(--accent-glow),transparent)]" />
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-border-strong" />
          </div>
          <span className="font-mono text-[0.7rem] text-fg-subtle">idea → production</span>
        </div>

        <div className="relative px-4 py-5 sm:px-5">
          {/* Rail with travelling signal */}
          <div className="absolute bottom-9 left-[2.15rem] top-9 w-px overflow-hidden bg-border sm:left-[2.4rem]">
            <span className="animate-signal absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-accent to-transparent opacity-0" />
          </div>

          <div className="relative flex items-center gap-3">
            <span className="z-10 flex h-7 w-9 shrink-0 items-center justify-center rounded-md border border-border-strong bg-bg font-mono text-[0.6rem] uppercase text-fg-subtle sm:w-10">
              Need
            </span>
            <span className="rounded-md border border-dashed border-border-strong px-2.5 py-1 text-xs text-fg-muted">
              A real-world problem
            </span>
          </div>

          <div className="mt-4 grid gap-3">
            {layers.map((layer) => (
              <div key={layer.label} className="relative flex items-center gap-3">
                <span className="z-10 flex h-7 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface font-mono text-[0.6rem] uppercase tracking-wide text-fg-subtle sm:w-10">
                  {layer.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {layer.nodes.map((n) => (
                    <span
                      key={n}
                      className="rounded-md border border-border bg-bg-subtle px-2 py-1 font-mono text-[0.7rem] leading-none text-fg-muted"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="relative mt-4 flex items-center gap-3">
            <span className="z-10 flex h-7 w-9 shrink-0 items-center justify-center rounded-md bg-fg font-mono text-[0.6rem] uppercase text-bg sm:w-10">
              Ship
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent-soft px-2.5 py-1 text-xs text-accent">
              <span className="animate-blink size-1.5 rounded-full bg-accent" />
              In production, with real users
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
