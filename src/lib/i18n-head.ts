import { LOCALES, canonicalUrl, splitLocale, type Locale, type LocalePrefix } from "./i18n";
import { dict, type PageKey } from "./i18n-dict";

/** Idioma de la URL pública a partir del prefijo guardado por el router. */
export function localeOfPrefix(prefix: LocalePrefix): Locale {
  return splitLocale(prefix || "/").locale;
}

/** Título, descripción, canónica y alternates (solo a rutas que existen). */
export function pageHead(prefix: LocalePrefix, page: PageKey, path: string, description?: string) {
  const locale = localeOfPrefix(prefix);
  const m = dict[locale].meta[page];
  const desc = locale === "es" && description ? description : m.description;
  return {
    meta: [
      { title: m.title },
      { name: "description", content: desc },
      { property: "og:title", content: m.title },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl(locale, path) },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl(locale, path) },
      ...LOCALES.map((l) => ({ rel: "alternate", hrefLang: l, href: canonicalUrl(l, path) })),
      { rel: "alternate", hrefLang: "x-default", href: canonicalUrl("es", path) },
    ],
  };
}
