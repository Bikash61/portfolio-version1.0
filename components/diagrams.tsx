import { ArrowDown, ArrowRight } from 'lucide-react'
import type { Diagram } from '@/content/projects'

export function DiagramFigure({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="rounded-2xl border border-border bg-bg-subtle p-4 sm:p-6" data-reveal>
      <figcaption className="mb-5">
        <p className="eyebrow">Diagram</p>
        <p className="mt-1 text-base font-medium text-fg">{diagram.title}</p>
        {diagram.caption && <p className="mt-1 text-sm text-fg-muted">{diagram.caption}</p>}
      </figcaption>
      {diagram.type === 'flow' ? <FlowDiagram steps={diagram.steps} /> : <ArchitectureDiagram layers={diagram.layers} />}
    </figure>
  )
}

function FlowDiagram({ steps }: { steps: { title: string; detail: string }[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.title} className="relative bg-surface p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
            {i < steps.length - 1 && <ArrowRight aria-hidden="true" className="size-3.5 text-fg-subtle" />}
          </div>
          <p className="mt-3 text-sm font-medium text-fg">{step.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-fg-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  )
}

function ArchitectureDiagram({
  layers,
}: {
  layers: { label: string; nodes: { name: string; detail?: string }[] }[]
}) {
  return (
    <div className="grid gap-2">
      {layers.map((layer, i) => (
        <div key={layer.label}>
          <div role="group" aria-label={`${layer.label} layer`} className="grid gap-2 sm:grid-cols-[6rem_1fr] sm:items-stretch">
            <div className="flex items-center font-mono text-xs uppercase tracking-wider text-fg-subtle">{layer.label}</div>
            <ul className="grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
              {layer.nodes.map((node) => (
                <li key={node.name} className="rounded-lg border border-border bg-surface px-3.5 py-3">
                  <p className="text-sm font-medium text-fg">{node.name}</p>
                  {node.detail && <p className="mt-0.5 text-xs leading-relaxed text-fg-muted">{node.detail}</p>}
                </li>
              ))}
            </ul>
          </div>
          {i < layers.length - 1 && (
            <div aria-hidden="true" className="flex justify-center py-1 sm:ml-24">
              <ArrowDown className="size-4 text-fg-subtle" />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
