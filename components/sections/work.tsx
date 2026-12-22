import { ArrowRight } from 'lucide-react'
import { getProject, projectOrder } from '@/content/projects'
import { FeaturedProjectCard, ProjectCard } from '@/components/project-card'
import { ButtonLink, SectionHeading } from '@/components/ui'

export function Work() {
  const [featured, ...rest] = projectOrder.map((slug) => getProject(slug)!)

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          title="Products and systems I’ve built"
          description="A live product I worked on, plus projects where I owned everything from requirements to deployment. Each case study covers the problem, the architecture and the trade-offs."
        />

        <div className="mt-12 grid gap-5">
          <FeaturedProjectCard project={featured} />
          <div className="grid gap-5 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <ButtonLink href="/work" variant="secondary">
            All work &amp; smaller projects
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
