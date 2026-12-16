import type { APIRoute, GetStaticPaths } from "astro";
import { buildLlmsFullTxt, getLocaleFromParam, getNonDefaultLocaleStaticPaths } from "../../i18n";

export const getStaticPaths: GetStaticPaths = () => getNonDefaultLocaleStaticPaths();

export const GET: APIRoute = ({ params }) =>
  new Response(buildLlmsFullTxt(getLocaleFromParam(params.locale)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
