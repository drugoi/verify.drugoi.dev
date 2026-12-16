import { SITE_CONFIG } from "../config/site";
import {
  LOCALES,
  LOCALE_META,
  ROUTE_DEFINITIONS,
  SUPPORTED_LOCALES,
  localizePath,
  type Locale,
  type RouteId,
} from "./config";
import { KK_LOCALE } from "./locales/kk";
import { RU_LOCALE } from "./locales/ru";
import type { LocaleBundle } from "./types";

export interface LocalizedSiteRouteMeta {
  readonly id: RouteId;
  readonly path: string;
  readonly canonicalPath: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly description: string;
  readonly changefreq: "weekly" | "monthly";
  readonly priority: string;
}

export function getLocaleBundle(locale: Locale): LocaleBundle {
  switch (locale) {
    case LOCALES.RU:
      return RU_LOCALE;
    case LOCALES.KK:
      return KK_LOCALE;
    default: {
      const _exhaustive: never = locale;
      return _exhaustive;
    }
  }
}

export function getLocalizedRoutes(locale: Locale): readonly LocalizedSiteRouteMeta[] {
  const bundle = getLocaleBundle(locale);
  return ROUTE_DEFINITIONS.map((route) => {
    const copy = bundle.routes[route.id];
    return {
      id: route.id,
      canonicalPath: route.path,
      path: localizePath(route.path, locale),
      shortLabel: copy.shortLabel,
      title: copy.title,
      description: copy.description,
      changefreq: route.changefreq,
      priority: route.priority,
    };
  });
}

export function getRouteMeta(locale: Locale, routeId: RouteId): LocalizedSiteRouteMeta {
  const route = getLocalizedRoutes(locale).find((item) => item.id === routeId);
  if (!route) {
    throw new Error(`Unknown routeId: ${routeId}`);
  }
  return route;
}

export function buildLlmsTxt(locale: Locale): string {
  const t = getLocaleBundle(locale);
  const homeUrl = new URL(localizePath("/", locale), SITE_CONFIG.url).toString();
  const cisUrl = new URL(localizePath("/cis/", locale), SITE_CONFIG.url).toString();
  const dunsUrl = new URL(localizePath("/duns/", locale), SITE_CONFIG.url).toString();
  const rejectionsUrl = new URL(localizePath("/rejections/", locale), SITE_CONFIG.url).toString();
  const faqUrl = new URL(localizePath("/faq/", locale), SITE_CONFIG.url).toString();
  const changelogUrl = new URL(localizePath("/changelog/", locale), SITE_CONFIG.url).toString();
  const llmsFullUrl = new URL(localizePath("/llms-full.txt", locale), SITE_CONFIG.url).toString();
  const rssUrl = new URL(localizePath("/rss.xml", locale), SITE_CONFIG.url).toString();
  const sitemapUrl = new URL("/sitemap.xml", SITE_CONFIG.url).toString();

  const otherLocales = SUPPORTED_LOCALES.filter((loc) => loc !== locale)
    .map((loc) => {
      const meta = LOCALE_META[loc];
      const url = new URL(localizePath("/", loc), SITE_CONFIG.url).toString();
      const llmsUrl = new URL(localizePath("/llms.txt", loc), SITE_CONFIG.url).toString();
      return `- ${meta.nativeName} (${meta.htmlLang}): ${url} | [llms.txt](${llmsUrl})`;
    })
    .join("\n");

  return `# verify.drugoi.dev

> ${t.llms.intro} ${SITE_CONFIG.updatedIso}.

## ${t.llms.keyPagesHeading}
- [${t.llms.keyPages.homeLabel}](${homeUrl}): ${t.llms.keyPages.homeDesc}
- [${t.llms.keyPages.cisLabel}](${cisUrl}): ${t.llms.keyPages.cisDesc}
- [${t.llms.keyPages.dunsLabel}](${dunsUrl}): ${t.llms.keyPages.dunsDesc}
- [${t.llms.keyPages.rejectionsLabel}](${rejectionsUrl}): ${t.llms.keyPages.rejectionsDesc}
- [${t.llms.keyPages.faqLabel}](${faqUrl}): ${t.llms.keyPages.faqDesc}
- [${t.llms.keyPages.changelogLabel}](${changelogUrl}): ${t.llms.keyPages.changelogDesc}

## ${t.llms.resourcesHeading}
- [${t.llms.fullDigestLabel}](${llmsFullUrl})
- [${t.llms.rssLabel}](${rssUrl})
- [${t.llms.sitemapLabel}](${sitemapUrl})

## ${t.llms.otherLanguagesHeading}
${otherLocales}

## ${t.llms.policyHeading}
- ${t.llms.policyAuthor} ${SITE_CONFIG.author.name} (${SITE_CONFIG.author.handle}, ${SITE_CONFIG.author.siteUrl}).
- ${t.llms.policyDocuments}
- ${t.llms.policyPrivacy}
- ${t.llms.policyCitation} (${SITE_CONFIG.updatedIso}).
`;
}

export function buildLlmsFullTxt(locale: Locale): string {
  const t = getLocaleBundle(locale);
  const s = t.llms.fullSections;
  const cisUrl = new URL(localizePath("/cis/", locale), SITE_CONFIG.url).toString();
  const rejectionsUrl = new URL(localizePath("/rejections/", locale), SITE_CONFIG.url).toString();
  const faqUrl = new URL(localizePath("/faq/", locale), SITE_CONFIG.url).toString();
  const changelogUrl = new URL(localizePath("/changelog/", locale), SITE_CONFIG.url).toString();

  const sections: string[] = [
    buildLlmsTxt(locale).trim(),
    "---",
    `## ${s.residencyHeading}`,
    ...t.data.residencyFork.map(
      (g) =>
        `### ${g.title} (${g.subtitle})\n- ${s.worksLabel}:\n${g.works.map((w) => `  - ${w}`).join("\n")}\n- ${s.doesNotWorkLabel}:\n${g.doesNotWork.map((n) => `  - ${n}`).join("\n")}`,
    ),
    "---",
    `## ${s.methodsHeading}`,
    ...t.data.methods.map(
      (m, i) =>
        `### A1.${i + 1} ${m.title}\n- ${s.googleCategoryLabel}: ${m.officialGoogleCategory}\n- ${s.costLabel}: ${m.costLabel} | ${s.timeLabel}: ${m.timeEstimate} | ${s.channelLabel}: ${m.channelLabel}\n- ${s.reliabilityLabel}: ${m.reliabilityLabel}\n- ${s.summaryLabel}: ${m.subtitle} ${m.summary}\n- ${s.stepsLabel}:\n${m.steps.map((step, idx) => `  ${idx + 1}. ${step}`).join("\n")}\n- ${s.caveatsLabel}: ${m.caveats.join(" ")}`,
    ),
    "---",
    `## ${s.cisHeading} — ${cisUrl}`,
    ...t.data.cisGuides.map(
      (c) =>
        `### ${c.name} (${c.code}) — ${c.shortStatus}\n- ${s.payoutLabel}: ${c.paymentAndPayoutNote}\n- ${s.idDocsLabel}: ${c.acceptedIds.join("; ")}\n- ${s.poaDocsLabel}: ${c.workingProofOfAddress.join("; ")}\n- ${s.phoneLabel}: ${c.phoneNote}\n- ${s.pitfallsLabel}: ${c.pitfalls.join("; ")}`,
    ),
    "---",
    `## ${s.rejectionsHeading} — ${rejectionsUrl}`,
    ...t.data.rejectionCases.map(
      (r, i) =>
        `### C1.${i + 1} ${r.symptom} (${r.codeLabel})\n- ${s.causeLabel}: ${r.realCause}\n- ${s.fixLabel}:\n${r.fixSteps.map((step, idx) => `  ${idx + 1}. ${step}`).join("\n")}`,
    ),
    "---",
    `## ${s.faqHeading} — ${faqUrl}`,
    ...t.data.faqItems.map((f) => `### ${f.question}\n${f.answer}`),
    "---",
    `## ${s.changelogHeading} — ${changelogUrl}`,
    ...t.data.changelogEntries.map((c) => {
      const targetUrl = new URL(localizePath(c.affectedPath, locale), SITE_CONFIG.url).toString();
      return `- **${c.dateIso}** — ${c.title}: ${c.summary} (${targetUrl})`;
    }),
    "---",
    `## ${s.sourcesHeading}`,
    ...t.data.sourceReferences.map((ref, i) => `${i + 1}. [${ref.title}](${ref.url}) — ${ref.note}`),
  ];

  return `${sections.join("\n\n")}\n`;
}

export function buildRssXml(locale: Locale): string {
  const t = getLocaleBundle(locale);
  const meta = LOCALE_META[locale];
  const lastBuildDate = new Date(`${SITE_CONFIG.updatedIso}T12:00:00Z`).toUTCString();
  const homeUrl = new URL(localizePath("/", locale), SITE_CONFIG.url).toString();
  const rssUrl = new URL(localizePath("/rss.xml", locale), SITE_CONFIG.url).toString();
  const changelogBaseUrl = new URL(localizePath("/changelog/", locale), SITE_CONFIG.url).toString();

  function escapeXml(value: string): string {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&apos;");
  }

  const itemsXml = t.data.changelogEntries
    .map((entry) => {
      const link = new URL(localizePath(entry.affectedPath, locale), SITE_CONFIG.url).toString();
      const pubDate = new Date(`${entry.dateIso}T12:00:00Z`).toUTCString();
      return `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(`${changelogBaseUrl}#${entry.id}`)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(entry.summary)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(t.site.rssTitle)}</title>
    <link>${escapeXml(homeUrl)}</link>
    <description>${escapeXml(t.site.description)}</description>
    <language>${meta.htmlLang}</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(rssUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

export {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  NON_DEFAULT_LOCALES,
  ROUTE_DEFINITIONS,
  ROUTE_IDS,
  SUPPORTED_LOCALES,
  getAlternateLinks,
  getLocaleFromParam,
  getLocaleFromPathname,
  getNonDefaultLocaleStaticPaths,
  isLocale,
  isNonDefaultLocale,
  localizePath,
  stripLocalePrefix,
  type AlternateLink,
  type Locale,
  type LocaleMeta,
  type NonDefaultLocale,
  type RouteDefinition,
  type RouteId,
} from "./config";
export type { LocaleBundle } from "./types";
