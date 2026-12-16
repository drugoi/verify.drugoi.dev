import type { APIRoute, GetStaticPaths } from "astro";
import { buildRssXml, getLocaleFromParam, getNonDefaultLocaleStaticPaths } from "../../i18n";

export const getStaticPaths: GetStaticPaths = () => getNonDefaultLocaleStaticPaths();

export const GET: APIRoute = ({ params }) =>
  new Response(buildRssXml(getLocaleFromParam(params.locale)), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
