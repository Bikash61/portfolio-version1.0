import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import { site } from '@/content/site'

/** Uses the local portrait when present in /public, otherwise the GitHub avatar. */
const hasPortrait = fs.existsSync(path.join(process.cwd(), 'public', site.portrait))

const facts = [
  { label: 'Now', value: 'Building a growth practice (early stage)' },
  { label: 'Previously', value: 'Technical Officer, Ablepoint Australia' },
  ...(site.location ? [{ label: 'Based in', value: site.location }] : []),
  ...(site.workRights ? [{ label: 'Work rights', value: site.workRights }] : []),
  { label: 'Education', value: 'B.Tech CSE (Data Science), 2026 · CGPA 8.0' },
  { label: 'Languages', value: 'English, Hindi, Nepali' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border bg-bg-subtle py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-20">
        <div data-reveal>
          <div
            className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${
              hasPortrait ? 'aspect-[4/5] w-56 sm:w-64 lg:w-full' : 'aspect-square w-40 sm:w-52 lg:w-full'
            }`}
          >
            <Image
              src={hasPortrait ? site.portrait : site.avatar}
              alt={hasPortrait ? `${site.name} at Sydney Harbour, with the Harbour Bridge behind him` : `Portrait of ${site.name}`}
              fill
              sizes="(min-width: 1024px) 320px, 256px"
              className={hasPortrait ? 'object-cover object-[50%_72%]' : 'object-cover'}
            />
          </div>
          <dl className="mt-8 grid gap-4 text-sm">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-border pb-4 last:border-0">
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">{f.label}</dt>
                <dd className="text-fg-muted">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-fg text-balance sm:text-4xl">
            An engineer who cares about the whole product
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-fg-muted text-pretty">
            <p>
              I studied Computer Science Engineering with a specialisation in Data Science at Maharishi Markandeshwar
              University. The degree gave me the foundations. I learned the most by building things people actually use,
              and by seeing what happens to them in production.
            </p>
            <p>
              Alongside my degree, I co-founded <span className="text-fg">Alpha Intern</span>, a technology education
              startup. I helped run 30+ events for more than 3,000 interns, built the learning
              platform we used, and introduced sprint planning to our client projects. It taught me the parts of
              building products that code doesn’t: understanding what people need, and keeping things running when plans
              meet reality.
            </p>
            <p>
              After working as a Python developer building automated reporting pipelines, I joined Ablepoint Australia
              in Sydney as a <span className="text-fg">Technical Officer</span>, working on{' '}
              <span className="text-fg">WOPRO</span>, a live NDIS marketplace, in a small engineering team. I worked across
              Next.js and React interfaces, NestJS APIs, PostgreSQL, authentication and AWS deployments, and took
              features from a requirement from operations staff all the way to production.
            </p>
            <p>
              What I care about most is where technology meets business. I want to understand how a business works,
              spot the opportunity, and build the simplest thing that creates a measurable result. That’s what I’m
              doing next: applying engineering, AI and automation to how businesses grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
