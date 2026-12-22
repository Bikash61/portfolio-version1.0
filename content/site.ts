/**
 * Global site configuration — the single source of truth for identity,
 * links and SEO defaults. Values marked `null` are intentionally unset until
 * confirmed (see CONTENT_TODO.md); components hide anything that is null.
 */

const FALLBACK_URL = 'https://bikashbashyaldev.vercel.app'

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!raw) return FALLBACK_URL
  try {
    return new URL(raw).origin
  } catch {
    return FALLBACK_URL
  }
}

export const site = {
  name: 'Bikash Bashyal',
  firstName: 'Bikash',
  initials: 'BB',
  role: 'Product Engineer',
  roles: ['Product Engineer', 'Full-Stack Developer', 'Growth Strategist'],
  url: resolveSiteUrl(),
  locale: 'en_AU',

  headline: 'I build technology and growth systems that help businesses move forward.',
  intro:
    "I'm Bikash, a Product Engineer and Full-Stack Developer in Sydney. I've shipped production software on WOPRO, a live NDIS marketplace, and co-founded a technology education startup. I understand both how software is engineered and how businesses win customers and grow, and I put the two together to build practical solutions.",

  seo: {
    title: 'Bikash Bashyal — Product Engineer & Full-Stack Developer, Sydney',
    description:
      'Bikash Bashyal is a Sydney-based Product Engineer and Full-Stack Developer. He built production features on WOPRO, a live NDIS marketplace, with Next.js, NestJS, PostgreSQL and AWS, and is now building a practice focused on AI, automation and growth systems for businesses.',
  },

  email: 'bashyalb96@gmail.com',
  github: 'https://github.com/Bikash61',
  githubHandle: 'Bikash61',
  linkedin: 'https://www.linkedin.com/in/bikash-bashyal-74089125a/',
  sourceRepo: 'https://github.com/Bikash61/portfolio-version1.0',
  avatar: 'https://avatars.githubusercontent.com/u/148321577?v=4',
  /**
   * Portrait used in the About section. Save the photo at this path inside
   * /public; until the file exists the GitHub avatar is used instead.
   */
  portrait: '/images/bikash-sydney.jpg',

  location: 'Sydney, NSW' as string | null,
  workRights: 'Full working rights in Australia' as string | null,
  /** Set to e.g. "Open to full-time roles" only when accurate. Hidden while null. */
  availability: null as string | null,

  languages: ['English (professional)', 'Hindi (fluent)', 'Nepali (native)'],
} as const

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Now', href: '/#now' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/#contact' },
] as const
