/**
 * Technical expertise, grouped by *where* each technology has been used rather
 * than by self-rated proficiency. Mirrors the skills on the resume.
 */

export type SkillGroup = {
  id: string
  title: string
  description: string
  items: { name: string; note?: string }[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'professional',
    title: 'Used in production work',
    description: 'Day to day on WOPRO at Ablepoint Australia, and Python at The Quality SEO.',
    items: [
      { name: 'TypeScript & JavaScript' },
      { name: 'Next.js & React', note: 'customer, worker & admin UIs' },
      { name: 'NestJS & Node.js', note: 'REST APIs, integrations' },
      { name: 'PostgreSQL', note: 'schema design, data workflows' },
      { name: 'Auth & security', note: 'JWT, CSRF, account recovery' },
      { name: 'Redis', note: 'background processing' },
      { name: 'AWS & Docker', note: 'deployment support' },
      { name: 'GitHub', note: 'protected branches, PR checks' },
      { name: 'Claude Code', note: 'daily, AI-assisted development' },
      { name: 'Python & pandas', note: 'reporting pipelines' },
    ],
  },
  {
    id: 'projects',
    title: 'Used in shipped projects',
    description: 'Built and documented in public repositories.',
    items: [
      { name: 'Django REST Framework', note: 'with Celery workers' },
      { name: 'FastAPI', note: 'Python microservice' },
      { name: 'MongoDB', note: 'Mongoose schemas' },
      { name: 'Prisma & Zod', note: 'schemas, validation' },
      { name: 'Docker Compose', note: 'multi-service stacks' },
      { name: 'GitHub Actions', note: 'lint, build, test' },
      { name: 'OpenAI API', note: 'structured JSON output' },
      { name: 'React Query & Zustand' },
      { name: 'scikit-learn, XGBoost, MLflow' },
    ],
  },
  {
    id: 'learning',
    title: 'Currently deepening',
    description: 'Areas I’m actively learning and don’t yet claim as strengths.',
    items: [
      { name: 'AWS architecture', note: 'beyond deployment support' },
      { name: 'System design at scale' },
      { name: 'Observability & monitoring' },
      { name: 'LLM features in products', note: 'prompt & context design' },
    ],
  },
  {
    id: 'data-business',
    title: 'Data & business',
    description: 'From a Data Science degree and co-founding a startup.',
    items: [
      { name: 'SQL & data analysis' },
      { name: 'Power BI' },
      { name: 'Requirements & delivery', note: 'sprints, stand-ups' },
      { name: 'Marketing systems', note: 'automation, partnerships' },
      { name: 'Business development', note: 'partnerships, sales' },
    ],
  },
]
