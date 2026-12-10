# AEO/GEO Audit — verify.drugoi.dev

**Audited:** 2026-12-10 (Post-`improve-aeo-geo` verification) · **Pages crawled:** 6

## Score

| | Baseline | Post-Fix | Delta |
|---|---|---|---|
| Foundational (16 checks) | 80/100 | **100/100** | +20 |
| Intelligence (6 dimensions) | 67/100 | **93/100** | +26 |
| **Final** | **74/100 (B-)** | **97/100 (A+)** | **+23** |

All 6 canonical HTML pages (`/`, `/cis/`, `/duns/`, `/rejections/`, `/faq/`, `/changelog/`) now score **100%** (`112/112`) on deterministic AEO checks, backed by `/llms.txt`, `/.well-known/llms.txt`, `/llms-full.txt`, `/rss.xml`, `/sitemap.xml`, `robots.txt` allowing all 9 AI bots, DOM-first extraction order, and synchronized `Article` + `BreadcrumbList` + `FAQPage` JSON-LD.

## Foundational Checks (16/16 Passed)

| Status | Check | Points | Detail |
|---|---|---|---|
| ✓ | Clear page title | 10/10 | 6/6 pages passed |
| ✓ | Meta description | 10/10 | 6/6 pages passed |
| ✓ | Canonical URL | 8/8 | 6/6 pages passed |
| ✓ | Single H1 heading | 8/8 | 6/6 pages passed |
| ✓ | Structured data present | 8/8 | 6/6 pages passed (`@graph` JSON-LD) |
| ✓ | Schema types identified | 8/8 | `WebSite`, `Person`, `Article`, `BreadcrumbList`, `FAQPage` |
| ✓ | Open Graph basics | 8/8 | 6/6 pages passed |
| ✓ | Internal linking | 10/10 | 6/6 pages passed (15 internal links on `/`, 8+ on every subpage) |
| ✓ | Image alt coverage | 8/8 | 6/6 pages passed |
| ✓ | Readable content depth | 12/12 | 6/6 pages passed (5,609 words on `/`; 400–1,200+ words per subpage) |
| ✓ | Indexable for discovery | 10/10 | 6/6 pages passed |
| ✓ | AI-accessible meta tags | 6/6 | 6/6 pages passed |
| ✓ | Content structure | 6/6 | 6/6 pages passed (clean `h1`–`h4` outline, zero skipped levels) |
| ✓ | llms.txt valid | 10/10 | Valid `/llms.txt` (2,278 chars) + `/.well-known/llms.txt` + `/llms-full.txt` |
| ✓ | AI bot access | 12/12 | `robots.txt` explicitly allows all 9 major AI crawlers + declares `/sitemap.xml` |
| ✓ | RSS/Atom feed | 8/8 | Valid RSS 2.0 feed at `/rss.xml` with `<link rel="alternate">` discovery |

## Intelligence Evaluation (93/100)

- **Answer Readiness — 4/5 (80/100):** Every page opens directly under `<h1>` with a concrete answer naming top working methods/constraints, backed by 7 visible Q&A blocks on `/` and `/faq/` matching `FAQPage` JSON-LD 1:1.
- **Quotability — 5/5 (100/100):** Clean comparison matrices (`[A1]`, `[D1]`, `[E1]`) with zero mobile/desktop cell duplication, self-contained 40–60 word FAQ answers, standalone PDF-editing warning, and numbered step lists.
- **Evidence Density — 4/5 (80/100):** Concrete local fees (`~1 000 ₸`, `0 ₸`, `60–90 дней`, `12 тестировщиков на 14 дней`), named institutions, inline links to Google Play Help, and author attribution (`Никита (@drugoi)`) on 100% of pages.
- **Content Depth — 5/5 (100/100):** 5,609-word flagship Kazakhstan/CIS reference plus 5 dedicated canonical subpages (`/cis/`, `/duns/`, `/rejections/`, `/faq/`, `/changelog/`) and `/llms-full.txt`.
- **Freshness — 5/5 (100/100):** `datePublished`, `dateModified`, `article:published_time`, `article:modified_time`, visible `<time datetime="2026-12-10">` on every page, `/changelog/`, `/rss.xml`, and `/sitemap.xml` with `<lastmod>`.
- **Structural Clarity — 5/5 (100/100):** DOM-first reading column puts `<h1>` and the direct answer at token 0 while keeping the 4-track Centre-Rail grid visually identical via CSS Grid placement.

## Weakest Pages

- `100%` (`112/112`) — `/`
- `100%` (`112/112`) — `/cis/`
- `100%` (`112/112`) — `/duns/`
- `100%` (`112/112`) — `/rejections/`
- `100%` (`112/112`) — `/faq/`
- `100%` (`112/112`) — `/changelog/`

## Next Step

Deploy to Cloudflare Workers (`pnpm deploy`) and re-run `audit-website-aeo` on the live production domain `https://verify.drugoi.dev` to confirm live parity.
