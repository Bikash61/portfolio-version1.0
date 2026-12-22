import { skillGroups } from '@/content/skills'
import { SectionHeading } from '@/components/ui'
import { cn } from '@/lib/utils'

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="border-t border-border bg-bg-subtle py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="expertise-title"
          eyebrow="Technical expertise"
          title="Grouped by where I’ve used it, not by self-rating"
          description="An honest map: what I use at work, what I’ve built projects with, and what I’m still learning."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className={cn(
                'rounded-2xl border border-border bg-surface p-6 sm:p-7',
                group.id === 'learning' && 'border-dashed',
              )}
              data-reveal
            >
              <h3 className="text-base font-semibold text-fg">{group.title}</h3>
              <p className="mt-1 text-sm text-fg-subtle">{group.description}</p>
              <ul className="mt-6 grid">
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-3 border-t border-border py-2.5 text-sm">
                    <span className="text-fg">{item.name}</span>
                    {item.note && <span className="text-right text-xs text-fg-subtle">{item.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
