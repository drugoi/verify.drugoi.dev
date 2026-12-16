import type { APIRoute } from "astro";
import { DEFAULT_LOCALE, buildLlmsFullTxt } from "../i18n";

export const GET: APIRoute = () =>
  new Response(buildLlmsFullTxt(DEFAULT_LOCALE), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
