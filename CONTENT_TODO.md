# Content to-do

Items that need your input or a decision. Nothing here blocks deployment. Anything still unknown is simply left off the site.

## Needed from you

| # | Item | Where it goes | Status |
| --- | --- | --- | --- |
| 1 | **Save the Harbour Bridge photo** as `public/images/bikash-sydney.jpg`. Images pasted into chat aren't saved to disk. The site switches from the GitHub avatar automatically on the next build. | About section | ⏳ Waiting on file |
| 2 | **Update `Bikash_Bashyal_Resume.pdf`.** It still says "Sep 2026 – **Present**" and "building WOPRO". Change it to "Sep 2026 – Dec 2026" and past tense, then copy it to `public/resume.pdf`. The web resume (`/resume`) is already updated. | `/resume.pdf` download | ⏳ |
| 3 | **Phone number and suburb in the PDF.** `/resume.pdf` is public and includes your mobile number and "Homebush West". The web pages show only "Sydney, NSW" and email. Keep the PDF as is, or use a version without the phone for the public download. | `/resume.pdf` | Decision |
| 4 | **Review the two journal posts.** I wrote them in your voice from what's in your repos (Celery design in AI-Meeting-Analyzer; the Express → NestJS decision log in company-system). Every claim was checked against the code, but they're your words in public, so read them first. | `content/journal/*.md` | Review |
| 5 | **Review the "Next chapter" copy** in `content/next-chapter.ts` and `components/sections/next-chapter.tsx`. It describes the growth practice as early-stage with no client work yet. Update it when you have a name, an offer or a first case study. | Home → Now | Review |
| 6 | **WOPRO screenshots or logo.** There's a WOPRO logo pack on your Desktop. I didn't use it, because company branding usually needs permission. If Ablepoint is happy for you to show it (or product screenshots), it would strengthen the case study. | `/work/wopro` | Needs permission |
| 7 | **WOPRO lessons learned.** One or two honest lessons (a hard bug, a trade-off, something you'd do differently) would add depth. Only include what you're comfortable sharing publicly. | `content/projects.ts` → `wopro.sections` | Optional |
| 8 | **Ablepoint website link.** I didn't add one without confirming the URL. | `content/experience.ts` → `href` | Optional |
| 9 | **Availability status.** Leave `site.availability` as `null`, or set something accurate such as "Open to product engineering roles". It shows as a pill in the hero. | `content/site.ts` | Decision |

## Decisions I made (easy to change)

- **Hero headline** is your brand line ("I build technology and growth systems that help businesses move forward."), from your 24 Dec identity document. The original brief's line ("Building software products from idea to production.") was replaced. Change `site.headline` to switch.
- **Eyebrow roles** are "Product Engineer · Full-Stack Developer · Growth Strategist". "Entrepreneur" and "agency founder" are deliberately left out until the business exists.
- **Not on the public site:** sole-trader/Pty Ltd plans, offshore collaborators and revenue milestones.
- **Excluded projects:** `nexus-deployment` (its copy claims "150+ clients, 3000+ projects", which reads as fabricated; consider making it private), `DSA-IN-PYTHON` (only a rough folder) and `Food-Delivery-Time-Prediction` (mostly scaffolding).
- **Old blog posts** (Sales Ops positioning) were removed. `/blog/*` redirects to `/journal`, and the posts remain in git history.
- **Project names** match your resume: "Company Platform" (URL kept as `/work/agency-platform`) and "Customer Churn Analysis".

## Publishing a journal post

Add `content/journal/my-post.md`:

```md
---
title: "Post title"
description: "One-sentence summary."
date: "2027-01-15"
tags: ["Architecture"]
draft: false
---

Your Markdown here.
```

Drafts (`draft: true`) appear in `npm run dev` only. The post gets its page, OG image, sitemap entry and JSON-LD automatically.
