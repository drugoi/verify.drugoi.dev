export const LOCALES = {
  RU: "ru",
  KK: "kk",
} as const;

export type Locale = (typeof LOCALES)[keyof typeof LOCALES];

export const DEFAULT_LOCALE: Locale = LOCALES.RU;

export const SUPPORTED_LOCALES: readonly Locale[] = [LOCALES.RU, LOCALES.KK] as const;

export type NonDefaultLocale = Exclude<Locale, typeof DEFAULT_LOCALE>;

export const NON_DEFAULT_LOCALES: readonly NonDefaultLocale[] = [LOCALES.KK] as const;

export interface LocaleMeta {
  readonly code: Locale;
  readonly htmlLang: string;
  readonly ogLocale: string;
  readonly shortLabel: string;
  readonly nativeName: string;
  readonly needsCyrillicExtPreload: boolean;
}

export const LOCALE_META: Readonly<Record<Locale, LocaleMeta>> = {
  [LOCALES.RU]: {
    code: LOCALES.RU,
    htmlLang: "ru",
    ogLocale: "ru_RU",
    shortLabel: "RU",
    nativeName: "Русский",
    needsCyrillicExtPreload: false,
  },
  [LOCALES.KK]: {
    code: LOCALES.KK,
    htmlLang: "kk",
    ogLocale: "kk_KZ",
    shortLabel: "ҚАЗ",
    nativeName: "Қазақша",
    needsCyrillicExtPreload: true,
  },
};

export const ROUTE_IDS = {
  HOME: "home",
  CIS: "cis",
  DUNS: "duns",
  REJECTIONS: "rejections",
  FAQ: "faq",
  CHANGELOG: "changelog",
} as const;

export type RouteId = (typeof ROUTE_IDS)[keyof typeof ROUTE_IDS];

export interface RouteDefinition {
  readonly id: RouteId;
  readonly path: string;
  readonly changefreq: "weekly" | "monthly";
  readonly priority: string;
}

export const ROUTE_DEFINITIONS: readonly RouteDefinition[] = [
  { id: ROUTE_IDS.HOME, path: "/", changefreq: "weekly", priority: "1.0" },
  { id: ROUTE_IDS.CIS, path: "/cis/", changefreq: "monthly", priority: "0.9" },
  { id: ROUTE_IDS.DUNS, path: "/duns/", changefreq: "monthly", priority: "0.9" },
  { id: ROUTE_IDS.REJECTIONS, path: "/rejections/", changefreq: "monthly", priority: "0.9" },
  { id: ROUTE_IDS.FAQ, path: "/faq/", changefreq: "weekly", priority: "0.85" },
  { id: ROUTE_IDS.CHANGELOG, path: "/changelog/", changefreq: "weekly", priority: "0.75" },
] as const;

export function isLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale);
}

export function getLocaleFromPathname(pathname: string): Locale {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  for (const locale of NON_DEFAULT_LOCALES) {
    if (normalized === `/${locale}` || normalized.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return DEFAULT_LOCALE;
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return NON_DEFAULT_LOCALES.includes(value as NonDefaultLocale);
}

export function getLocaleFromParam(value: string | undefined): NonDefaultLocale {
  if (value && isNonDefaultLocale(value)) {
    return value;
  }
  throw new Error(`Unsupported locale param: ${value ?? ""}`);
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  for (const locale of NON_DEFAULT_LOCALES) {
    if (normalized === `/${locale}` || normalized === `/${locale}/`) {
      return "/";
    }
    if (normalized.startsWith(`/${locale}/`)) {
      return normalized.slice(locale.length + 1);
    }
  }
  return normalized === "/index.html" ? "/" : normalized;
}

export function localizePath(path: string, locale: Locale): string {
  const [rawPath, hash] = path.split("#");
  const cleanPath = stripLocalePrefix(rawPath || "/");
  const normalizedPath =
    cleanPath === "/"
      ? "/"
      : cleanPath.endsWith("/") || cleanPath.includes(".")
        ? cleanPath
        : `${cleanPath}/`;

  const localized =
    locale === DEFAULT_LOCALE
      ? normalizedPath
      : normalizedPath === "/"
        ? `/${locale}/`
        : `/${locale}${normalizedPath}`;

  return hash ? `${localized}#${hash}` : localized;
}

export interface AlternateLink {
  readonly hreflang: string;
  readonly href: string;
}

export function getAlternateLinks(pathname: string, siteUrl: string): readonly AlternateLink[] {
  const canonicalPath = stripLocalePrefix(pathname);
  const links: AlternateLink[] = SUPPORTED_LOCALES.map((locale) => ({
    hreflang: LOCALE_META[locale].htmlLang,
    href: new URL(localizePath(canonicalPath, locale), siteUrl).toString(),
  }));

  links.push({
    hreflang: "x-default",
    href: new URL(localizePath(canonicalPath, DEFAULT_LOCALE), siteUrl).toString(),
  });

  return links;
}

export function getNonDefaultLocaleStaticPaths(): { params: { locale: NonDefaultLocale } }[] {
  return NON_DEFAULT_LOCALES.map((locale) => ({ params: { locale } }));
}
