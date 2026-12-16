import type { APIRoute } from "astro";
import { SITE_CONFIG } from "../config/site";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  getLocalizedRoutes,
  localizePath,
} from "../i18n";

function absoluteUrl(path: string): string {
  return new URL(path === "/" ? "/" : path, SITE_CONFIG.url).toString();
}

export const GET: APIRoute = () => {
  const urlsXml = SUPPORTED_LOCALES.flatMap((locale) => {
    const routes = getLocalizedRoutes(locale);
    return routes.map((route) => {
      const loc = absoluteUrl(route.path);
      const alternates = [
        ...SUPPORTED_LOCALES.map((altLocale) => {
          const href = absoluteUrl(localizePath(route.canonicalPath, altLocale));
          return `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[altLocale].htmlLang}" href="${href}" />`;
        }),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(localizePath(route.canonicalPath, DEFAULT_LOCALE))}" />`,
      ].join("\n");

      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${SITE_CONFIG.updatedIso}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
${alternates}
  </url>`;
    });
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
