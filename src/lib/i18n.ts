/**
 * Idiomas por URL: /es, /pt y /en (y sus subpáginas). Las rutas sin prefijo
 * siguen funcionando y se muestran en español.
 */
export const LOCALES = ["es", "pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export type LocalePrefix = "" | `/${Locale}`;
export const DEFAULT_LOCALE: Locale = "es";
export const SITE_ORIGIN = "https://sky-stays.com";

/** Rutas que nunca llevan prefijo de idioma (administración, archivos, API). */
const NOT_LOCALIZED = /^\/(admin|api|_serverFn|sitemap\.xml|robots\.txt|favicon)(\/|$|\.)/;
const PREFIXED = /^\/(es|pt|en)(?=\/|$)/;

export function isLocalizable(pathname: string) {
  return pathname.startsWith("/") && !NOT_LOCALIZED.test(pathname);
}

/** Separa el prefijo de idioma de un pathname público. */
export function splitLocale(pathname: string): { locale: Locale; prefix: LocalePrefix; pathname: string } {
  const m = PREFIXED.exec(pathname);
  if (m) {
    const rest = pathname.slice(m[0].length) || "/";
    if (isLocalizable(rest)) return { locale: m[1] as Locale, prefix: m[0] as LocalePrefix, pathname: rest };
  }
  return { locale: DEFAULT_LOCALE, prefix: "", pathname: pathname || "/" };
}

/** Agrega el prefijo a un pathname interno (sin prefijo). */
export function localizePath(prefix: LocalePrefix, pathname: string) {
  if (!prefix || !isLocalizable(pathname) || PREFIXED.test(pathname)) return pathname;
  return pathname === "/" ? prefix : `${prefix}${pathname}`;
}

function parts(href: string) {
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const noHash = hashAt >= 0 ? href.slice(0, hashAt) : href;
  const qAt = noHash.indexOf("?");
  return { path: qAt >= 0 ? noHash.slice(0, qAt) : noHash, query: qAt >= 0 ? noHash.slice(qAt) : "", hash };
}

/** Localiza un enlace interno ("/ruta?x=1#y"); deja intactos externos y anclas. */
export function localizeHref(prefix: LocalePrefix, href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const { path, query, hash } = parts(href);
  return `${localizePath(prefix, path)}${query}${hash}`;
}

/** Misma página en otro idioma, conservando fechas, filtros, UTMs y ancla. */
export function switchLocaleHref(currentHref: string, target: Locale) {
  const { path, query, hash } = parts(currentHref);
  const internal = splitLocale(path || "/").pathname;
  return `${localizePath(`/${target}`, internal)}${query}${hash}`;
}

/** Pathname público de un href (sin query ni ancla). */
export function pathOf(href: string) {
  return parts(href).path || "/";
}

/** Dirección canónica: español sin prefijo (URL histórica), pt/en con prefijo. */
export function canonicalUrl(locale: Locale, internalPath: string) {
  const p = locale === DEFAULT_LOCALE ? internalPath : localizePath(`/${locale}`, internalPath);
  return `${SITE_ORIGIN}${p === "/" ? "/" : p}`;
}
