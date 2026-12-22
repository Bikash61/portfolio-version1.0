/**
 * Projects and case studies.
 *
 * Evidence rules (please keep these when editing):
 * - Wopro: only public information from wopro.com.au plus the responsibilities
 *   Bikash listed. No internal architecture, code or business data.
 * - GitHub projects: every technical claim was verified by reading the code in
 *   the linked repository, not only its README.
 * - Sections that need Bikash's own input are listed in CONTENT_TODO.md and are
 *   simply omitted here until written.
 */

export type Link = { label: string; href: string }

export type Diagram =
  | {
      type: 'flow'
      title: string
      caption?: string
      steps: { title: string; detail: string }[]
    }
  | {
      type: 'architecture'
      title: string
      caption?: string
      layers: { label: string; nodes: { name: string; detail?: string }[] }[]
    }

export type Section = {
  id: string
  title: string
  body?: string[]
  cards?: { title: string; text: string }[]
  list?: string[]
  note?: string
}

export type Project = {
  slug: string
  title: string
  kind: string
  summary: string
  featured?: boolean
  period?: string
  role: string
  status: string
  stack: string[]
  links: Link[]
  disclosure?: string
  highlights: string[]
  diagrams?: Diagram[]
  sections: Section[]
}

export const projects: Project[] = [
  // ───────────────────────────────────────────────────────────── Wopro ──
  {
    slug: 'wopro',
    title: 'WOPRO',
    kind: 'Flagship · Product engineering',
    featured: true,
    summary:
      'Ablepoint Australia’s marketplace connecting NDIS participants, support workers and providers: suburb-based search, staff-reviewed worker checks, written agreements, session bookings and approval of hours. I worked across the stack in a small engineering team.',
    period: 'Sep 2026 – Dec 2026',
    role: 'Technical Officer, Software & Product Development — Ablepoint Australia',
    status: 'Live since Dec 2026',
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
    links: [{ label: 'wopro.com.au', href: 'https://wopro.com.au/' }],
    disclosure:
      'WOPRO is built by a small engineering team at Ablepoint Australia. This case study covers the public product and my own responsibilities as Technical Officer (September to December 2026). Internal code, metrics and business data are confidential and left out, and the architecture is shown only at a high level.',
    highlights: [
      'Live in production since December 2026',
      'Customer-facing, worker and admin interfaces on one platform',
      'Next.js and NestJS on PostgreSQL, deployed on AWS',
    ],
    diagrams: [
      {
        type: 'architecture',
        title: 'Where I worked in the stack',
        caption: 'A simplified, high-level view of the areas I built and supported. Internal detail is deliberately omitted.',
        layers: [
          {
            label: 'Interfaces',
            nodes: [
              { name: 'Customer-facing app', detail: 'Search, agreements, bookings' },
              { name: 'Worker app', detail: 'Onboarding, sessions, hours' },
              { name: 'Admin dashboards', detail: 'Operations, worker checks, CSV data' },
            ],
          },
          {
            label: 'API',
            nodes: [
              { name: 'NestJS & Node.js REST APIs', detail: 'Marketplace and admin workflows' },
              { name: 'Auth & authorisation', detail: 'CSRF protection, account recovery' },
              { name: 'Third-party integrations' },
            ],
          },
          {
            label: 'Data',
            nodes: [
              { name: 'PostgreSQL', detail: 'Schemas and data workflows' },
              { name: 'Redis', detail: 'Background processing' },
            ],
          },
          {
            label: 'Delivery',
            nodes: [
              { name: 'AWS + Docker', detail: 'Deployment and production support' },
              { name: 'GitHub', detail: 'Protected branches, PR checks' },
            ],
          },
        ],
      },
      {
        type: 'flow',
        title: 'Core product flow',
        caption: 'The publicly documented journey from finding a worker to paying for a session.',
        steps: [
          { title: 'Search & message', detail: 'Find workers by suburb and message them before committing.' },
          { title: 'Agree in writing', detail: 'Rate, hours and inclusions captured in an agreement both sides accept.' },
          { title: 'Book', detail: 'Sessions scheduled on a shared calendar.' },
          { title: 'Submit hours', detail: 'The worker submits hours after each session.' },
          { title: 'Approve', detail: 'The participant approves, or approval is automatic if enabled.' },
          { title: 'Invoice & pay', detail: 'Invoice created for card, plan-managed, self-managed or aged-care funding.' },
        ],
      },
    ],
    sections: [
      {
        id: 'overview',
        title: 'Product overview',
        body: [
          'WOPRO is the flagship product of Ablepoint Australia, a registered NDIS provider. It describes itself as “a marketplace, not an agency”. Participants search for support workers by suburb, message them, agree rates and hours in writing, and then book, approve and pay through the platform. Workers set their own rates and keep a direct relationship with the people they support.',
        ],
      },
      {
        id: 'problem',
        title: 'The problem',
        body: [
          'In the agency model, participants are often rostered whoever is available, workers change from week to week, rates are set by the agency, and hours go “straight onto the invoice”. WOPRO’s own framing is that too many people “had support done to them by whoever was available, instead of with them by people they chose”.',
        ],
      },
      {
        id: 'users',
        title: 'Who it serves',
        cards: [
          { title: 'Participants', text: 'NDIS participants (self-, plan- or NDIA-managed), people receiving aged care at home, and private payers.' },
          { title: 'Support workers', text: 'Independent workers who set their own rates, onboard through the platform and build ongoing relationships with clients.' },
          { title: 'Providers', text: 'NDIS providers connecting with participants and workers through the marketplace.' },
          { title: 'Families & coordinators', text: 'Family members, nominees and support coordinators invited with adjustable access.' },
        ],
      },
      {
        id: 'objectives',
        title: 'Product objectives',
        list: [
          'Choice and continuity: participants pick the people who support them.',
          'Transparent pricing: worker-set rates, with the platform fee shown before a booking request is sent.',
          'Trust: staff-reviewed worker checks (such as NDIS Worker Screening, identity and first aid) shown on profiles with recorded dates.',
          'Low admin: hours submitted after each session, approved by the participant, and invoiced automatically.',
          'Funding-aware payments: card, plan-managed, self-managed and aged-care funding invoices.',
        ],
      },
      {
        id: 'role',
        title: 'My role',
        body: [
          'I was Technical Officer from September to December 2026, working across the stack in a small engineering team through the product’s launch in December 2026.',
        ],
        cards: [
          { title: 'Interfaces', text: 'Customer-facing, worker and admin interfaces in Next.js, React and TypeScript, including worker onboarding and admin dashboards.' },
          { title: 'APIs & integrations', text: 'NestJS and Node.js REST APIs and third-party integrations that support marketplace and admin workflows.' },
          { title: 'Data', text: 'PostgreSQL schemas and data workflows, including CSV data management for operations staff.' },
          { title: 'Authentication & security', text: 'Implemented and improved authentication and authorisation, including CSRF protection and account recovery.' },
          { title: 'Deployment & production', text: 'Supported AWS deployment with Docker and Redis-backed background processing, and troubleshot production issues.' },
          { title: 'Product', text: 'Turned requirements from management and NDIS operations into working features, and helped set product priorities.' },
        ],
      },
      {
        id: 'how-i-work',
        title: 'How I worked',
        list: [
          'Shipped through protected GitHub branches and pull-request checks, with testing and debugging before release.',
          'Used Claude Code daily: split work into small, separate tasks, set clear boundaries and context, and corrected wrong assumptions before code went further.',
          'Worked directly with management and operations staff, so requirements came from the people who run the service.',
        ],
      },
      {
        id: 'engineering',
        title: 'What makes this product technically demanding',
        body: ['These constraints come straight from what the product publicly promises. Each one shapes how features have to be built:'],
        cards: [
          { title: 'Multi-party access control', text: 'Participants, workers, providers, family members, nominees and coordinators see the same booking with different, adjustable permissions.' },
          { title: 'Agreements as the source of truth', text: 'Rates, hours and inclusions agreed in writing have to flow consistently into bookings, timesheets and invoices.' },
          { title: 'Approval workflows', text: 'Sessions move from booked to submitted to approved to invoiced, with optional automatic approval per agreement.' },
          { title: 'Multiple funding routes', text: 'Card payments and plan-managed, self-managed and aged-care invoices each follow a different path.' },
          { title: 'Verified trust signals', text: 'Worker checks are reviewed by staff and displayed with recorded dates, so verification data has to stay accurate and current.' },
          { title: 'Data residency', text: 'WOPRO states that data is stored in Australia, which constrains infrastructure choices.' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────── company-system ──
  {
    slug: 'agency-platform',
    title: 'Company Platform',
    kind: 'Full-stack · Service architecture',
    summary:
      'A company website, CMS and lead funnel: Next.js client and admin, a NestJS API, a Python AI microservice and MongoDB — designed from a written SRS and shipped with CI for every service.',
    period: 'Mar 2026',
    role: 'Sole developer — requirements, design, implementation and CI',
    status: 'Source on GitHub',
    stack: ['Next.js 16', 'NestJS 11', 'FastAPI', 'MongoDB', 'Docker Compose', 'GitHub Actions'],
    links: [{ label: 'Source code', href: 'https://github.com/Bikash61/company-system' }],
    highlights: [
      'Requirements, system design and a decision log written before coding',
      'JWT auth, request validation, Helmet and global rate limiting',
      'CI pipeline covering all three services',
    ],
    diagrams: [{
      type: 'architecture',
      title: 'System architecture',
      caption: 'Docker Compose places MongoDB and the AI service on a private backend network; the client only talks to the API.',
      layers: [
        {
          label: 'Client',
          nodes: [
            { name: 'Next.js 16 site', detail: 'Services, blog, portfolio, resources, contact' },
            { name: 'Admin CMS', detail: 'Blog, portfolio, leads, newsletter' },
          ],
        },
        {
          label: 'API',
          nodes: [
            { name: 'NestJS 11', detail: 'Auth · Blog · Portfolio · Leads · Newsletter · Resources' },
            { name: 'Guards & pipes', detail: 'JWT, validation whitelist, throttling' },
          ],
        },
        {
          label: 'Services',
          nodes: [
            { name: 'FastAPI AI service', detail: 'Chat, summarise, analyse' },
            { name: 'Resend', detail: 'Transactional email' },
          ],
        },
        { label: 'Data', nodes: [{ name: 'MongoDB', detail: 'Mongoose schemas' }] },
      ],
    }],
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        body: [
          'An agency’s website should be part of its sales process, not a brochure. The brief was a production-style site where content can be managed without a developer, and where every contact form, resource download and newsletter sign-up ends up as a trackable lead.',
        ],
      },
      {
        id: 'approach',
        title: 'Approach',
        body: [
          'I wrote a Software Requirements Specification and a System Design Document first, then kept a decision log as the project evolved. The log records the most important change: moving from a single Express backend to NestJS plus a separate Python AI service, along with the reasoning behind it.',
        ],
      },
      {
        id: 'decisions',
        title: 'Key decisions & trade-offs',
        cards: [
          {
            title: 'Express → NestJS',
            text: 'Nest’s modules, dependency injection and testing utilities give a feature-per-module structure (auth, blog, leads…) that scales better than ad-hoc Express routes. The trade-off is more boilerplate and a steeper learning curve.',
          },
          {
            title: 'A separate AI microservice',
            text: 'AI features live in a small FastAPI service so they can use the Python ecosystem and be deployed independently. The cost is a network hop and another service to run, so the chat endpoint falls back to a friendly “contact us” reply when that service is unreachable.',
          },
          {
            title: 'Secure defaults at the edge',
            text: 'Helmet headers, a CORS allow-list from environment config, a global ValidationPipe that strips and rejects unknown fields, bcrypt password hashing, JWT auth and a global rate limit of 30 requests per minute.',
          },
          {
            title: 'Network segmentation',
            text: 'In Docker Compose, MongoDB and the AI service sit only on the backend network. The public client reaches the API and nothing else.',
          },
        ],
      },
      {
        id: 'quality',
        title: 'Quality & delivery',
        list: [
          'GitHub Actions runs lint, build and unit tests for the NestJS server, lint and build for the Next.js client, and dependency install plus Ruff for the AI service.',
          'Unit tests (8 spec files) for services and controllers, including auth, blog, leads and portfolio.',
          'Each service has its own Dockerfile, and configuration is read from environment variables (`.env.example` provided).',
        ],
      },
      {
        id: 'next',
        title: 'What I’d improve next',
        list: [
          'Read the AI service URL from configuration (it currently targets localhost) so the containerised deployment works end to end.',
          'Make the Ruff lint step blocking in CI rather than advisory.',
          'Replace the rule-based text analysis (TF-IDF summarisation, keyword and sentiment lexicons) with an LLM behind the same API contract.',
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────── AI Meeting Analyzer ──
  {
    slug: 'ai-meeting-analyzer',
    title: 'AI Meeting Analyzer',
    kind: 'Full-stack · AI product',
    summary:
      'Turns meeting transcripts into summaries, decisions, owned action items, sentiment and a speaker timeline. A Django API hands slow LLM work to a Celery queue so the app stays responsive.',
    period: 'Mar 2026',
    role: 'Sole developer',
    status: 'Source on GitHub · runs locally with Docker Compose',
    stack: ['React 19', 'TypeScript', 'Django 6 + DRF', 'Celery + Redis', 'PostgreSQL', 'OpenAI'],
    links: [{ label: 'Source code', href: 'https://github.com/Bikash61/AI-Meeting-Analyzer' }],
    highlights: [
      'LLM processing moved off the request path with Celery',
      'Structured JSON output persisted as relational data',
      'Health-checked Docker Compose stack',
    ],
    diagrams: [{
      type: 'architecture',
      title: 'System architecture',
      caption: 'Uploads return immediately. Analysis runs in a worker and the UI polls for the result.',
      layers: [
        {
          label: 'Client',
          nodes: [
            { name: 'React 19 + TypeScript SPA', detail: 'Vite, Tailwind, charts, served by nginx' },
          ],
        },
        {
          label: 'API',
          nodes: [{ name: 'Django 6 + DRF', detail: 'JWT auth · meetings · insights · analytics' }],
        },
        {
          label: 'Async',
          nodes: [
            { name: 'Redis', detail: 'Broker & results' },
            { name: 'Celery worker', detail: 'Retries ×3, status updates' },
            { name: 'OpenAI GPT-4o', detail: 'JSON-mode analysis' },
          ],
        },
        { label: 'Data', nodes: [{ name: 'PostgreSQL 16', detail: 'Meetings, insights, action items' }] },
      ],
    }],
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        body: [
          'Notes from meetings are inconsistent, and action items get lost. The goal was to upload a recording or paste a transcript and get a structured, searchable record back: a summary, decisions, action items with owners and deadlines, sentiment, keywords and who spoke when.',
        ],
      },
      {
        id: 'decisions',
        title: 'Key decisions & trade-offs',
        cards: [
          {
            title: 'Async processing off the request path',
            text: 'LLM calls can take many seconds, so the upload endpoint stores the meeting and enqueues a Celery task. The task moves the meeting through processing to completed or failed and retries up to three times. The trade-off is extra infrastructure (Redis and a worker) and a client that has to poll for status.',
          },
          {
            title: 'Structured output, relational storage',
            text: 'The model is asked for a strict JSON schema with JSON response mode and a low temperature. Results are saved as MeetingInsight and ActionItem rows, so action items can be checked off and queried instead of living in a text blob.',
          },
          {
            title: 'Graceful degradation',
            text: 'Without an API key, or if the call fails, the service generates local fallback insights so the product stays usable in development and demos. The honest downside is that this can hide a real outage, so a production version should label fallback results clearly.',
          },
          {
            title: 'Production-shaped deployment',
            text: 'Compose health checks make the API wait for PostgreSQL and Redis. Migrations and collectstatic run on start, gunicorn serves the API, and nginx serves the built SPA.',
          },
        ],
      },
      {
        id: 'features',
        title: 'What it does',
        list: [
          'Drag-and-drop uploads or pasted transcripts.',
          'Summary, decisions and an interactive action-item checklist with owners and deadlines.',
          'Sentiment breakdown, keyword cloud and speaker timeline.',
          'Analytics dashboard with charts across meetings, plus light and dark themes.',
        ],
      },
    ],
  },

  // ───────────────────────────────────────────────────────── Churn platform ──
  {
    slug: 'customer-churn',
    title: 'Customer Churn Analysis',
    kind: 'Data science · ML engineering',
    summary:
      'An end-to-end ML pipeline that predicts SaaS customer churn, weights risk by customer lifetime value, and recommends a next-best action — with experiment tracking and a dashboard.',
    period: 'Apr 2026',
    role: 'Sole developer',
    status: 'Source on GitHub',
    stack: ['Python', 'XGBoost', 'Optuna', 'MLflow', 'SHAP', 'PostgreSQL', 'Streamlit'],
    links: [{ label: 'Source code', href: 'https://github.com/Bikash61/customer-churn' }],
    highlights: [
      'Leakage-safe resampling inside cross-validation',
      'Experiment tracking and model registry with MLflow',
      'Rule-based next-best-action engine on top of predictions',
    ],
    diagrams: [{
      type: 'flow',
      title: 'Pipeline',
      steps: [
        { title: 'Ingest & validate', detail: 'PostgreSQL schema or demo mode' },
        { title: 'Feature engineering', detail: 'Behavioural and billing features' },
        { title: 'Train & tune', detail: 'XGBoost, SMOTE, Optuna, stratified K-fold' },
        { title: 'Track & register', detail: 'MLflow runs, “champion” alias' },
        { title: 'Explain', detail: 'SHAP feature importance' },
        { title: 'Act', detail: 'CLV-weighted risk and next-best action in Streamlit' },
      ],
    }],
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        body: [
          'Predicting who will churn isn’t enough on its own. A retention team needs to know which at-risk customers matter most to revenue and what to do about each one. The platform combines churn probability with customer lifetime value and maps each customer to a recommended action.',
        ],
      },
      {
        id: 'decisions',
        title: 'Key decisions',
        cards: [
          {
            title: 'Resampling without leakage',
            text: 'SMOTE runs inside an imbalanced-learn pipeline that is evaluated with stratified K-fold, so synthetic minority samples are only ever created from training folds.',
          },
          {
            title: 'Reproducible experiments',
            text: 'Optuna tunes hyperparameters, and every run’s parameters, metrics and artefacts are logged to MLflow. The promoted model is tagged with a registry alias rather than a file path.',
          },
          {
            title: 'Runs without infrastructure',
            text: 'A demo mode bypasses the database so the pipeline and dashboard can be explored without PostgreSQL or an MLflow server.',
          },
        ],
      },
      {
        id: 'data',
        title: 'A note on the data',
        note: 'The database is seeded with roughly 500 synthetic customers generated in SQL. The high scores in the repository (for example ROC-AUC ≈ 0.99) show that the pipeline works on that synthetic data. They are not a claim about real-world accuracy, which would need production data.',
      },
    ],
  },

  // ──────────────────────────────────────────────────────────── Alpha Intern ──
  {
    slug: 'alpha-intern',
    title: 'Alpha Intern',
    kind: 'Venture · Technology education',
    summary:
      'A technology education startup I co-founded: events, internship programmes and a learning platform, plus the business development and operations that kept them running.',
    period: 'Jul 2023 – Mar 2024 · Feb 2025 – Apr 2025',
    role: 'Co-founder, Business Development & Operations',
    status: 'Concluded',
    stack: ['LMS platform', 'Business development', 'Operations', 'Sprint delivery'],
    links: [],
    highlights: ['30+ events organised', '3,000+ interns engaged', 'INR 2M+ revenue contributed'],
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        body: [
          'Alpha Intern was a technology education startup in India running events, internship programmes and live client projects for students. As a co-founder I led business development and operations. That meant turning programme ideas into things that actually ran, on time, for thousands of participants, and building the learning platform they used.',
        ],
      },
      {
        id: 'impact',
        title: 'Impact',
        cards: [
          { title: '30+ events', text: 'Organised across the life of the initiative.' },
          { title: '3,000+ interns', text: 'Engaged through programmes and cohorts.' },
          { title: 'INR 2M+', text: 'Revenue generation I contributed to.' },
        ],
      },
      {
        id: 'role',
        title: 'What I did',
        list: [
          'Built a learning management system (LMS) for the startup.',
          'Taught software engineering to interns and managed the intern teams.',
          'Gathered requirements and coordinated live client projects.',
          'Introduced sprint planning and stand-ups to the way projects were delivered.',
          'Led business development and helped organise more than 30 events.',
        ],
      },
      {
        id: 'why',
        title: 'Why it matters for engineering',
        body: [
          'Running a venture taught me the parts of building products that code doesn’t: finding out what people actually need, selling an idea before it exists, and keeping things working when plans meet reality. I bring that product sense into engineering work.',
        ],
      },
    ],
  },
]

export const otherWork: { title: string; text: string; stack: string; href: string }[] = [
  {
    title: 'Office Task Dashboard',
    text: 'Feb 2026 · Login and dashboard foundation with JWT authentication, a role-based user model, Zod validation and a Prisma schema with migrations.',
    stack: 'React · TypeScript · Express · Prisma · PostgreSQL',
    href: 'https://github.com/Bikash61/Office-Task-Performance-Dashboard',
  },
  {
    title: 'Dynamic Pricing & Revenue Optimisation',
    text: 'Team academic project. Random-forest price prediction plus revenue simulation to estimate optimal prices.',
    stack: 'Python · scikit-learn · pandas',
    href: 'https://github.com/Bikash61/Dynamic-Pricing-and-Optimization-for-Retail-Store',
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

/** Order used on the homepage and /work. */
export const projectOrder = ['wopro', 'agency-platform', 'ai-meeting-analyzer', 'customer-churn', 'alpha-intern']
