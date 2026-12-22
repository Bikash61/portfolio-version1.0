# Development progress

All tests below were run against a local **production build** (`next build && next start`). Lighthouse 12.6.0 with default simulated throttling, system Chrome in headless mode.

## Stage log

| Stage | Status | Notes |
| --- | --- | --- |
| 1. Research & audit | ✅ | `PORTFOLIO_AUDIT.md`. Baseline Lighthouse runs on the live site and the local build. 44 repos reviewed; 5 cloned and read. |
| 2. Information architecture & content | ✅ | `content/*` is the single source of truth for the site, case studies and `/resume`. Content updated from your resume PDF and your 24 Dec identity document. |
| 3. Visual direction | ✅ | Neutral palette with one accent (emerald), Geist Sans + Mono, a hairline grid motif, and a CSS-only "idea → production" schematic in place of 3D. |
| 4. Design system & components | ✅ | Semantic tokens with light/dark themes (`app/globals.css`); shared `components/ui.tsx`, diagrams, cards. |
| 5. Homepage | ✅ | Hero → Work → About → Now (next chapter) → Approach → Expertise → Journey → Journal → Contact |
| 6. Projects & case studies | ✅ | `/work`, `/work/[slug]` ×5 with architecture/flow diagrams. WOPRO uses public info plus your resume only. |
| 7. About, experience, skills, journal, contact | ✅ | Skills grouped by where they were used. Markdown journal (2 posts). EmailJS form shown only when configured. |
| 8. SEO & performance | ✅ | Per-page metadata, canonical URLs, OG images for every page, Person/WebSite/BlogPosting/Breadcrumb JSON-LD, sitemap, robots, manifest, CSP and HSTS. |
| 9. Testing & bug fixing | ✅ | QA harness and Lighthouse (below). Bugs found and fixed: header overflow at 768 px, heading order on `/work`, logo label mismatch, colour-only link on `/resume`. |
| 10. Deployment preparation | ✅ | README deployment steps and env vars documented. **Not deployed.** That needs your go-ahead and access to the target Vercel project. |

## Lighthouse — after (mobile unless noted)

| Page | Perf | A11y | Best Pr. | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 93–95 | 100 | 100 | 100 | 2.9 s | 100–160 ms | 0 |
| `/` (desktop) | 100 | 100 | 100 | 100 | 0.7 s | 0 ms | 0 |
| `/work` | 97 | 100 | 100 | 100 | 2.5 s | 40 ms | 0 |
| `/work/wopro` | 96 | 100 | 100 | 100 | 2.7 s | 70 ms | 0 |
| `/journal` | 95 | 100 | 100 | 100 | 2.9 s | 100 ms | 0 |
| `/journal/llm-calls-off-the-request-path` | 95 | 100 | 100 | 100 | 2.9 s | 70 ms | 0 |
| `/resume` | 97 | 100 | 100 | 100 | 2.6 s | 80 ms | 0 |

`/work` first scored 98 for accessibility because of a skipped heading level. After adding a visually hidden `h2` it was re-measured at 100.

**Before:** live site mobile 49 / 92 / 100 / 100 (LCP 5.0 s, TBT 3,340 ms, 683 KiB). Local Sales-Ops build mobile 54 / 92 / 100 / 100.
**Home page weight:** 683 KiB → ~284 KiB.

## QA harness (puppeteer-core + system Chrome) — passing

- **Horizontal overflow:** none at 360 / 390 / 768 / 1024 / 1440 px across all 11 routes.
- **Console:** no console errors, page errors, failed requests or 4xx/5xx responses.
- **Internal links:** all resolve, including every `#anchor` target.
- **External links:** all return 200 (LinkedIn returns 999 to bots, which is expected). Every `target="_blank"` has `rel="noopener"`.
- **Special routes:** `/does-not-exist` → 404 page; `/blog/*` → 308 to `/journal`. `/resume.pdf`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon.svg` and OG images all return 200.
- **Keyboard:** the first Tab focuses "Skip to content".
- **Mobile menu:** opens, sets `aria-expanded`, and closes on Escape.
- **Theme toggle:** switches theme, persists in `localStorage` and survives a reload with no flash.

## Not tested / known gaps

- **Contact form sending:** not tested end to end, because no EmailJS keys are configured locally, so the site correctly shows the email fallback instead of a form. Once keys are set, send one test message. Template params: `from_name`, `from_email`, `reply_to`, `to_name`, `topic`, `message`.
- **Other browsers:** Safari and Firefox weren't available. Scroll-reveal animations use CSS scroll timelines, which Firefox doesn't support; there, content simply appears without animation.
- **Remaining Lighthouse notes:** ~28 KiB of unused JS and ~13 KiB of legacy polyfills, both from the Next.js runtime. Mobile LCP of ~2.7–2.9 s is the hero heading under 4× CPU throttling.
- **No unit tests:** the site is static content. Verification is the build, typecheck, lint, the QA harness and Lighthouse.
