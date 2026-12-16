import type { APIRoute } from "astro";
import { DEFAULT_LOCALE, buildRssXml } from "../i18n";

export const GET: APIRoute = () =>
  new Response(buildRssXml(DEFAULT_LOCALE), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
