# Bikash Bashyal — portfolio

Personal site for Bikash Bashyal, Product Engineer and Full-Stack Developer (Sydney).
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4. Every page is statically prerendered.

## Project structure

```
app/                    Routes (home, /work, /work/[slug], /journal, /journal/[slug], /resume),
                        plus metadata routes (sitemap, robots, manifest, OG images, icon)
components/             UI: header, footer, cards, diagrams, contact form
components/sections/    Homepage sections
content/                ← Edit content here. Single source of truth.
  site.ts               Identity, links, SEO defaults, nav
  experience.ts         Journey and timeline (also feeds /resume)
  projects.ts           Case studies and smaller projects
  skills.ts             Expertise grouped by where it was used
  resume.ts             Resume-only content (summary, skills, projects)
  next-chapter.ts       The growth practice (early stage)
  process.ts            Engineering approach steps
  journal/*.md          Journal posts (Markdown + frontmatter)
lib/                    Journal loader, SEO helpers, OG renderer, formatting
public/resume.pdf       Downloadable resume (replace this file to update it)
public/images/          Put bikash-sydney.jpg here for the About photo
```

`CONTENT_TODO.md` lists the open content items, `PORTFOLIO_AUDIT.md` is the original audit, and `DEVELOPMENT_PROGRESS.md` has the test results.

## Local development

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
```

Before deploying:

```bash
npm run lint && npm run build && npm run start
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin, e.g. `https://bikashbashyaldev.vercel.app`. Used for canonical URLs, the sitemap, robots and OG images. Defaults to that URL if unset. |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | Optional | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | Optional | EmailJS template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Optional | EmailJS public key (designed to be public) |

If any EmailJS variable is missing, the contact section shows a direct-email card instead of a form. It never shows a form that can't send. In the EmailJS dashboard, restrict allowed origins to your domain. The template can use `from_name`, `from_email`, `reply_to`, `to_name`, `topic` and `message`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, import the repo and set **Root Directory** to `portfolio` (if the repo root is the parent folder).
3. Add the environment variables above under Project Settings → Environment Variables (Production and Preview).
4. Deploy. Security headers (CSP, HSTS, frame and referrer policies) and the `/blog/*` → `/journal` redirects come from `next.config.ts`.
5. After the first deploy, submit `https://<domain>/sitemap.xml` in Google Search Console.

> The current live site (`bikashbashyaldev.vercel.app`) is deployed from the older `bikashbashyaldev` repository, not this one. Either point that Vercel project at this repo or create a new project and move the domain.

## Common edits

- **Change the headline, roles or location:** `content/site.ts`
- **Add a job or update dates:** `content/experience.ts`, then update `public/resume.pdf` to match
- **Add a case study:** add an entry to `projects` in `content/projects.ts` and its slug to `projectOrder`
- **Publish a post:** add a Markdown file to `content/journal/` (see `CONTENT_TODO.md`)
