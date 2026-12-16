import type { APIRoute } from "astro";
import { DEFAULT_LOCALE, buildLlmsTxt } from "../i18n";

export const GET: APIRoute = () =>
  new Response(buildLlmsTxt(DEFAULT_LOCALE), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
