/**
 * Resume-specific content for /resume. Mirrors public/resume.pdf, so update
 * both together. Experience and education come from content/experience.ts.
 */

export const resume = {
  title: 'Full-Stack Developer',
  summary:
    'Product-focused software engineer who worked on WOPRO, a live marketplace for Australia’s disability support sector. Worked across the stack in TypeScript: Next.js and React on the front end, NestJS, Node.js and PostgreSQL behind it, deployed on AWS. Early in career, with hands-on responsibility for taking features from stakeholder requirement to production.',
  skills: [
    { label: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'React Query', 'Zustand'] },
    { label: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'Python', 'Django REST Framework', 'FastAPI'] },
    { label: 'Databases', items: ['PostgreSQL', 'SQL', 'schema design', 'Prisma', 'Redis', 'MongoDB'] },
    { label: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Docker Compose', 'GitHub Actions', 'protected-branch workflows'] },
    { label: 'Security', items: ['Authentication and authorisation', 'JWT', 'CSRF protection', 'account recovery'] },
    { label: 'AI', items: ['Claude Code', 'OpenAI API', 'structured LLM outputs', 'prompt and context design'] },
    { label: 'Data', items: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'Power BI'] },
  ],
  projects: [
    {
      title: 'Company Platform (company-system)',
      date: 'Mar 2026',
      stack: 'Next.js, NestJS, MongoDB, FastAPI, Docker',
      text: 'Full-stack company site with a blog, portfolio, leads and newsletter admin. NestJS API with JWT authentication, rate limiting and input validation, plus a separate Python text-analysis service. Docker Compose setup, Jest specs and a GitHub Actions pipeline that lints, builds and tests.',
      slug: 'agency-platform',
    },
    {
      title: 'AI Meeting Analyzer',
      date: 'Mar 2026',
      stack: 'React, TypeScript, Django REST, Celery, Redis, PostgreSQL, OpenAI API',
      text: 'Turns meeting transcripts into structured summaries, decisions and action items using GPT-4o with a fixed JSON format. Background processing runs through Celery and Redis, with an analytics dashboard in React and a Docker Compose setup.',
      slug: 'ai-meeting-analyzer',
    },
    {
      title: 'Customer Churn Analysis',
      date: 'Apr 2026',
      stack: 'Python, XGBoost, MLflow, PostgreSQL, Streamlit',
      text: 'Churn prediction pipeline with data validation, feature engineering, cross-validation, experiment tracking and a Streamlit dashboard. Built on generated demo data.',
      slug: 'customer-churn',
    },
    {
      title: 'Office Task Dashboard',
      date: 'Feb 2026',
      stack: 'React, TypeScript, Express, Prisma, PostgreSQL',
      text: 'Login and dashboard foundation with JWT authentication, role-based user model, Zod validation and a Prisma schema with migrations.',
    },
  ],
}
