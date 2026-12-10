import type { APIRoute } from "astro";
import { SITE_ROUTES } from "../config/routes";
import { SITE_CONFIG } from "../config/site";

export const GET: APIRoute = () => {
  const urlsXml = SITE_ROUTES.map(
    (route) => `  <url>
    <loc>${SITE_CONFIG.url}${route.path}</loc>
    <lastmod>${SITE_CONFIG.updatedIso}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
