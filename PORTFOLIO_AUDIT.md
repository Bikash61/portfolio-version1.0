# Portfolio Audit — Bikash Bashyal

_Audit date: 22 December 2026 · Audited before any changes were made._

## 0. What was inspected

| Source | What I looked at |
| --- | --- |
| **Local repository** (`portfolio/`, remote `github.com/Bikash61/portfolio-version1.0`) | Every source file, config, dependency, the git history (3 commits) and the `public/resume.pdf` |
| **Live site** `https://bikashbashyaldev.vercel.app` | The deployed portfolio ("Full Stack Developer"). It comes from the older `bikashbashyaldev` repo, **not** from this repository |
| **GitHub** `github.com/Bikash61` | Profile bio and all 44 public repositories; shallow clones of the 5 most substantial recent repos to verify what the code does (not only what the READMEs claim) |
| **wopro.com.au** | Home, About, How it works and Pricing pages, used to describe WOPRO from public information only |
| **Lighthouse 12.6** | Run against the live site (mobile and desktop) and against a local production build of this repository |

> The live URL, GitHub, LinkedIn and repository fields in the brief were placeholders. I used the GitHub and LinkedIn links already in the code and the Vercel deployment found through the GitHub profile.

---

## 1. Headline findings

1. **The positioning is inconsistent across three public surfaces.**
   - Live site: *"Full Stack Developer … MERN Stack … Based in Nepal."*
   - This repository (latest commit, not deployed): *"Sales Operations & Growth Partner"*, *"Sales Operations Analyst transitioning from engineering"*.
   - `public/resume.pdf`: *"Software Engineer and Business Development professional"*.
   - GitHub bio: *"Software Engineer | Technical Officer @WoPro-com-au"*.

   None of these is the target positioning (Product Engineer / Full-Stack Developer), and **WOPRO, the most important engineering experience, does not appear anywhere on the portfolio or resume**. Ablepoint Australia is missing too.

2. **The project section undermines credibility.** `Projects.tsx` (no longer rendered, but still in the codebase) lists *"AI-Assisted Prospecting System"*, *"Customer Follow-up Automation"* and similar sales projects. Their "View Details" buttons link to **unrelated repositories** (a movie recommender, an inventory notebook, a Python practice repo) and use Unsplash stock photos. A technical reviewer who clicks through would conclude that the projects are invented.

3. **The best evidence of engineering ability isn't shown at all.** The GitHub account has three substantial, well-structured full-stack and ML systems that the portfolio ignores (see §8).

4. **Performance is poor because of decorative 3D.** Three separate WebGL canvases (3,000-particle hero, floating "skill orbs", wireframe sphere) plus GSAP, Lenis and Swiper produce **2.6–3.3 s of main-thread blocking on mobile**.

5. **Claims and numbers disagree between documents.** Students taught: "1000+" on the site, "500+" twice on the PDF. Events: "20+" in the GitHub bio, "30+" in the brief. Alpha Intern end date: "May 2025" on the site, "Present" on the PDF. Revenue: "INR 1M+" (freelance) on the site, "INR 2M+" (Alpha Intern) in the brief. Recruiters cross-check these, so one source of truth is needed.

---

## 2. Current architecture

| Area | Current state | Verdict |
| --- | --- | --- |
| Framework | Next.js **16.1.6** App Router, React **19.2.3**, TypeScript (strict) | ✅ Modern and sound. **Keep.** |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss`, a `@theme` block of 6 colours | ✅ Keep Tailwind. The token system needs a rebuild (dark only, no semantic tokens). |
| Animation | GSAP + ScrollTrigger + TextPlugin, `@gsap/react`, Lenis smooth scroll | ⚠️ ~6 MB of dependencies for fade-ins. Lenis hijacks native scrolling, and nothing respects `prefers-reduced-motion`. |
| 3D | `three`, `@react-three/fiber`, `@react-three/drei` (3 canvases) | ❌ Main cause of poor mobile performance. Decorative only. |
| Carousel | `swiper` | ❌ Only used by the unrendered `Projects.tsx`. |
| Unused deps | `framer-motion`, `date-fns`, `gray-matter`, `remark`, `remark-html`, `react-intersection-observer` | ❌ Installed but never imported. |
| Content | Hard-coded inside components. Blog posts are TS template strings in `data/blog.ts`. | ⚠️ No single source of truth; the resume page duplicates experience data. |
| Contact | EmailJS via `NEXT_PUBLIC_*` env vars, with a guard when they are unset | ✅ A real integration. ⚠️ Uses `alert()` for feedback and has no accessible labels (see §6). |
| Hosting | README targets Vercel (root dir `portfolio`). The live deployment comes from a different repo. | ⚠️ Need to confirm which Vercel project is the target. |
| Routes | `/`, `/resume`, `/blog/[slug]` ×3, `/robots.txt`, `/sitemap.xml` | No project/case-study pages, no custom 404 |
| Quality gates | `npm run lint` ✅ passes · `npm run build` ✅ passes · no tests | Healthy baseline to build on |

**Dead code:** `app/components/Projects.tsx` (not rendered), the empty `hooks/` directory, 5 default Next.js SVGs in `public/`, and `styles/animations.css` (classes barely used).

---

## 3. Design evaluation

**Worth keeping**
- Dark-first aesthetic and generous section spacing.
- The single-page flow (Hero → About → Experience → Skills → Contact) is easy to follow.
- The A4 print-friendly resume page is a good idea.
- The real GitHub avatar instead of an illustration.

**Problems**
- **Visual identity reads as a template:** a full-screen name in gradient text, particle field, wireframe orbs, "Who is Bikash?" headings, and coloured pill badges everywhere. It matches the "generic developer template" the brief wants to avoid.
- **No hierarchy of evidence.** Every section uses the same card style, so nothing signals "this is the important work".
- **Typography:** three typefaces (Outfit, Plus Jakarta Sans, IBM Plex Mono). Headings use `serif` as their fallback while the font itself is sans.
- **Colour:** `text-secondary` (#1e293b) is used for heading accents ("Who is **Bikash?**", "Latest **Insights**") on a #1e293b/#0f172a background, so the accent word is close to invisible. This is one of the Lighthouse contrast failures.
- **No light theme.**
- **Achievement cards** with icons ("AI-First Workflows", "Revenue-Focused Execution") are vague, have no evidence, and read as filler.

---

## 4. UX evaluation

| Issue | Impact |
| --- | --- |
| Hero says only the name plus a Sales-Ops subtitle. There is no statement of what you build, and the CTAs go to "View Skills" rather than work. | The 5-second test fails for engineering hiring managers. |
| No projects are rendered on the homepage. | The most important question ("what have you built?") is unanswered. |
| Navigation has a "Blog" link, but the posts are about sales operations. | Mixed signals. |
| Contact form feedback uses `alert()`. | Jarring, and screen-reader users lose context. |
| On `/resume`, "Download PDF" calls `window.print()`, while a different, outdated `resume.pdf` sits in `/public`. | Two inconsistent resumes. |
| The fixed social rail uses `mix-blend-difference` and overlaps content. | Visual noise. |
| Lenis smooth scrolling | Changes native scroll feel, which some users find disorienting, and it ignores reduced-motion preferences. |

## 5. Mobile experience

- Hero heading at `text-5xl` with per-character spans for "BIKASH BASHYAL" wraps awkwardly on 360 px screens.
- The particle canvas runs continuously on mobile GPUs and drains battery (TBT 3.3 s on Lighthouse's mobile profile).
- The About photo is hidden on mobile (`hidden md:block`), so mobile visitors never see who you are.
- The mobile menu sets `document.body.style.overflow` but doesn't trap focus or close on Escape.
- The timeline layout works acceptably on mobile.

## 6. Accessibility (Lighthouse 92 on both live and local)

- ❌ **Colour contrast:** 3 failing elements (the `text-secondary` heading accents, grey-on-dark captions).
- ❌ **Link names:** 2 icon-only links (GitHub, LinkedIn, Mail in the hero rail) have no accessible name.
- ❌ **Form labels:** the `<label>` elements have no `htmlFor`/`id` association.
- ❌ No skip link. No visible focus styles beyond browser defaults (several are removed with `focus:outline-none`).
- ❌ No `prefers-reduced-motion` handling for GSAP, Lenis, the bounce arrow or the 3D animations.
- ⚠️ Per-character `<span>`s in the `<h1>` can make screen readers read the name letter by letter.

## 7. SEO and discoverability (Lighthouse SEO 100, but the content strategy is wrong)

- ✅ `metadataBase`, canonical, Open Graph and Twitter metadata, `robots.ts` and `sitemap.ts` all exist.
- ❌ Title and description target **"Sales Operations & Growth Partner"**, the wrong keywords for the brief.
- ❌ No Open Graph **image**, so link previews on LinkedIn and Slack are blank.
- ❌ No JSON-LD (`Person`, `WebSite`, `Article`), which hurts name-query rich results.
- ❌ Per-page metadata is missing: blog posts and `/resume` inherit the homepage title.
- ❌ The fallback site URL is the placeholder `https://your-domain.vercel.app`, so canonical and sitemap URLs would be wrong if the env var is missing.
- ❌ No pages exist for projects, so there is nothing for "Bikash Bashyal + project" queries to land on.
- ⚠️ `keywords` meta includes "Nepal", "CRM" and "Sales Operations", which are irrelevant to the new positioning.

## 8. Performance (measured)

| Run | Perf | A11y | Best Pr. | SEO | LCP | TBT | CLS | Weight |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Live site — mobile | **49** | 92 | 100 | 100 | 5.0 s | 3,340 ms | 0 | 683 KiB |
| Live site — desktop | 76 | 92 | 100 | 100 | 0.9 s | 370 ms | 0.144 | 709 KiB |
| This repo (local prod build) — mobile | **54** | 92 | 100 | 100 | 4.7 s | 2,610 ms | 0 | 634 KiB |

Root causes: three WebGL canvases (`three` + R3F + drei), GSAP plus plugins, Lenis, ~200 KiB of unused JavaScript, a remote font fetched by drei's `<Text>` from `fonts.gstatic.com`, and Unsplash images on blog cards.

## 9. Security

| Check | Result |
| --- | --- |
| Hard-coded secrets | ✅ None. EmailJS IDs come from env vars (the EmailJS public key is designed to be public). |
| `.env*` committed | ✅ No. ⚠️ But `.gitignore`'s `.env*` also ignores **`.env.example`**, so contributors never receive it. |
| Security headers | ✅ `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` are set. ❌ No CSP and no HSTS. |
| `poweredByHeader` | ✅ Disabled |
| External links | ⚠️ The project "View Details" links use `target="_blank"` without `rel="noopener"` |
| Personal data | ⚠️ A personal **phone number** is published on the website and resume page, which invites spam and scraping. I recommend email and LinkedIn only on the public web. |
| Contact form abuse | ⚠️ No honeypot or rate limiting, and EmailJS quotas can be drained by bots. |

## 10. Missing content

- **WOPRO** (flagship) and **Ablepoint Australia** are absent.
- **Education** isn't on the website at all. The resume page skips it with a code comment saying the data wasn't available.
- **No case studies** and no explanation of decisions, trade-offs or architecture.
- **No real project evidence**, although strong repositories exist:

| Repo | What the code shows (verified by reading it) | Showcase? |
| --- | --- | --- |
| `company-system` | Next.js client with admin CMS, **NestJS** API (JWT auth, `ValidationPipe` whitelisting, Helmet, global rate limiting, unit tests), **FastAPI** AI microservice, MongoDB, Docker Compose with segmented networks, **GitHub Actions CI for all 3 services**, an SRS, a system-design doc and a written decision log (Express → NestJS pivot) | ✅ **Yes.** Strongest engineering artefact. |
| `AI-Meeting-Analyzer` | React 19 + TS SPA, **Django 6 + DRF + SimpleJWT**, **Celery + Redis** async processing with retries, PostgreSQL, OpenAI GPT-4o with JSON-mode output and graceful fallback, Docker Compose with health checks, gunicorn and nginx | ✅ **Yes** |
| `customer-churn` | XGBoost + SMOTE + Optuna + MLflow + SHAP pipeline, PostgreSQL schema, Streamlit dashboard, Docker. **Note:** trained on ~500 synthetic seeded rows, so the README's ROC-AUC 0.99 must be labelled as synthetic. | ✅ Yes, as the data-science project, presented honestly |
| `Dynamic-Pricing-…` | Academic team notebook (Random Forest, revenue simulation) | Secondary list |
| `Office-Task-Performance-Dashboard` | Early scaffold (auth only) | Secondary, "in progress" |
| `nexus-deployment` | Agency marketing template claiming "150+ clients, 3000+ projects" | ❌ **No.** The stats appear fabricated and would hurt credibility. Consider making it private or editing the copy. |

## 11. Missing features

Light/dark toggle · case-study pages · project index · Open Graph images · JSON-LD · custom 404 · accessible contact feedback · reduced-motion support · a single consistent resume PDF · an easy Markdown-based journal · a link-check script.

---

## 12. Recommendations

**Preserve:** Next.js 16 / React 19 / TS / Tailwind v4 stack · the EmailJS contact integration (made accessible and honest about its configuration state) · the printable resume concept · the dark-first feel · the robots and sitemap setup · the security headers.

**Remove:** three.js / R3F / drei, GSAP, Lenis, Swiper, framer-motion and the other unused dependencies · stock imagery · the Sales-Ops copy and unrelated repo links · the phone number from public pages · vague achievement cards.

**Add or rebuild:**
1. A content layer as the single source of truth (`content/*.ts` + Markdown journal) that feeds the site, the resume page and the PDF.
2. A semantic design-token system with light and dark themes and accessible contrast.
3. A homepage built around evidence: Hero → Selected work → About → Approach → Expertise (tiered honestly) → Journey → Journal → Contact.
4. Case studies at `/work/[slug]`: WOPRO (flagship, public info only, confidentiality respected), Alpha Intern, company-system, AI Meeting Analyzer, Churn platform.
5. SEO: per-page metadata, generated OG images, `Person`/`WebSite`/`Article`/`Breadcrumb` JSON-LD, a correct fallback URL.
6. Performance: server components by default, client JS only for the theme, menu, reveal and contact form; CSS-only motion that respects `prefers-reduced-motion`.

## 13. Prioritised roadmap

| # | Priority | Work | Why |
| --- | --- | --- | --- |
| 1 | P0 | Correct positioning and content, add WOPRO and the real projects, remove the unverifiable project cards | Credibility is the main thing the portfolio is selling |
| 2 | P0 | Remove 3D and animation libraries; server-render content | Mobile perf 49 → 90+ |
| 3 | P0 | Accessibility fixes (contrast, labels, link names, focus, reduced motion) | 92 → 95+; signals engineering care |
| 4 | P1 | Case-study pages with architecture diagrams | Shows depth and trade-off thinking |
| 5 | P1 | SEO: metadata, OG images, JSON-LD, sitemap | Discoverability for name queries |
| 6 | P1 | Single resume source → regenerated PDF | Consistency across site and PDF |
| 7 | P2 | Markdown journal | Ongoing evidence of thinking |
| 8 | P2 | CSP and HSTS headers, contact honeypot, `.env.example` tracking | Hardening |
| 9 | P3 | Real screenshots for case studies (needs your assets and permission for WOPRO) | Visual proof |

## 14. Open questions — status after your resume and identity document

Resolved by your resume PDF and your 24 Dec identity document:
- WOPRO is Ablepoint Australia's flagship product. You were Technical Officer, Software & Product Development, Sep 2026 – 24 Dec 2026, in a small team, using Next.js, NestJS, PostgreSQL and AWS.
- The Quality SEO role was Python Developer (Sep 2025 – May 2026), not a Node.js backend internship.
- Alpha Intern dates are Jul 2023 – Mar 2024 and Feb 2025 – Apr 2025.
- You're in Sydney, NSW, with full working rights, so the "Sydney / Australia" SEO is now accurate.
- Positioning is Product Engineer + Full-Stack Developer, with a growth practice in progress.

Still open: see `CONTENT_TODO.md` (photo file, PDF end-date update, WOPRO visuals and permission, availability status, target Vercel project).
