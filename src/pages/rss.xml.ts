import type { APIRoute } from "astro";
import { SITE_CONFIG } from "../config/site";
import { CHANGELOG_ENTRIES } from "../data/verification";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = () => {
  const lastBuildDate = new Date(`${SITE_CONFIG.updatedIso}T12:00:00Z`).toUTCString();

  const itemsXml = CHANGELOG_ENTRIES.map((entry) => {
    const link = `${SITE_CONFIG.url}${entry.affectedPath}`;
    const pubDate = new Date(`${entry.dateIso}T12:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(`${SITE_CONFIG.url}/changelog/#${entry.id}`)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(entry.summary)}</description>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml("verify.drugoi.dev — Верификация Google Play в Казахстане и СНГ")}</title>
    <link>${SITE_CONFIG.url}/</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>ru</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_CONFIG.url}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
