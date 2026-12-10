import type { APIRoute } from "astro";
import { buildLlmsTxt } from "../config/routes";

export const GET: APIRoute = () =>
  new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
