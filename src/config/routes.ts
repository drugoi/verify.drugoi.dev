import { DEFAULT_LOCALE, buildLlmsTxt as buildLocalizedLlmsTxt, getLocalizedRoutes } from "../i18n";

export type { LocalizedSiteRouteMeta as SiteRouteMeta } from "../i18n";

export const SITE_ROUTES = getLocalizedRoutes(DEFAULT_LOCALE);

export function buildLlmsTxt(): string {
  return buildLocalizedLlmsTxt(DEFAULT_LOCALE);
}
