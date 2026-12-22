/**
 * Professional journey — mirrors Bikash's resume (public/resume.pdf).
 * When the resume changes, update this file so the site and PDF stay in sync.
 */

export type JourneyEntry = {
  id: string
  kind: 'work' | 'venture' | 'education' | 'award'
  org: string
  orgNote?: string
  role?: string
  period?: string
  location?: string
  href?: string
  caseStudy?: string
  summary: string
  highlights: string[]
}

export const journey: JourneyEntry[] = [
  {
    id: 'ablepoint',
    kind: 'work',
    org: 'Ablepoint Australia',
    orgNote: 'Registered NDIS provider',
    role: 'Technical Officer, Software & Product Development',
    period: 'Sep 2026 – Dec 2026',
    location: 'Sydney, NSW',
    caseStudy: 'wopro',
    summary:
      'Worked on WOPRO, the company’s flagship marketplace connecting NDIS participants, support workers and providers, as part of a small engineering team. The product went live in December 2026.',
    highlights: [
      'Built customer-facing, worker and admin interfaces in Next.js, React and TypeScript, including worker onboarding and admin dashboards.',
      'Developed NestJS and Node.js REST APIs and third-party integrations that support marketplace and admin workflows.',
      'Designed PostgreSQL schemas and data workflows, including CSV data management for operations staff.',
      'Implemented and improved authentication and authorisation, including CSRF protection and account recovery.',
      'Supported AWS deployment with Docker and Redis-backed background processing, and troubleshot production issues.',
      'Shipped through protected GitHub branches and pull-request checks, with testing and debugging before release.',
      'Turned requirements from management and NDIS operations into working features, and helped set product priorities.',
      'Worked on the business website, marketing systems and business automation.',
    ],
  },
  {
    id: 'quality-seo',
    kind: 'work',
    org: 'The Quality SEO',
    role: 'Python Developer (full-time)',
    period: 'Sep 2025 – May 2026',
    location: 'Nepal',
    summary: 'Previously Python Developer Intern, May 2025 – Jun 2025.',
    highlights: [
      'Built automated reporting pipelines in Python that replaced manual data processing for client reports.',
      'Combined data from several sources into weekly performance reports, and cleaned and validated client records.',
    ],
  },
  {
    id: 'alpha-intern',
    kind: 'venture',
    org: 'Alpha Intern',
    orgNote: 'Technology education startup',
    role: 'Co-founder, Business Development & Operations',
    period: 'Jul 2023 – Mar 2024 · Feb 2025 – Apr 2025',
    location: 'India',
    caseStudy: 'alpha-intern',
    summary: 'Co-founded a technology education startup and led its business development and operations.',
    highlights: [
      'Helped organise more than 30 events and engage over 3,000 interns, contributing to more than INR 2 million in revenue.',
      'Built a learning management system (LMS) for the startup, taught software engineering to interns and managed the intern teams.',
      'Gathered requirements, coordinated live client projects and introduced sprint planning and stand-ups.',
      'Worked on marketing, partnerships, community development and growth initiatives.',
    ],
  },
  {
    id: 'mmu',
    kind: 'education',
    org: 'Maharishi Markandeshwar (Deemed to be University)',
    role: 'B.Tech, Computer Science Engineering (Data Science)',
    period: '2022 – 2026',
    location: 'Mullana, India',
    summary: 'CGPA 8.0 out of 10.',
    highlights: [],
  },
  {
    id: 'ico',
    kind: 'award',
    org: 'International Computer Olympiad',
    role: 'Finalist',
    period: '2019',
    summary: 'Finalist in the International Computer Olympiad.',
    highlights: [],
  },
]

export const education = journey.find((e) => e.id === 'mmu')!
