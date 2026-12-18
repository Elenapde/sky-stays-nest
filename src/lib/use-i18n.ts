import { useRouterState } from "@tanstack/react-router";
import { localizeHref, pathOf, splitLocale } from "./i18n";
import { dict } from "./i18n-dict";

/** Idioma activo según la URL pública (/es, /pt, /en; sin prefijo = español). */
export function useI18n() {
  const publicHref = useRouterState({ select: (s) => s.location.publicHref });
  const { locale, prefix } = splitLocale(pathOf(publicHref));
  return {
    locale,
    prefix,
    publicHref,
    t: dict[locale],
    /** Enlace interno con el prefijo del idioma actual. */
    href: (h: string) => localizeHref(prefix, h),
  };
}
