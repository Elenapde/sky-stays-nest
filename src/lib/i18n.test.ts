import { describe, expect, test } from "vitest";
import { canonicalUrl, localizeHref, localizePath, splitLocale, switchLocaleHref } from "./i18n";
import { pageHead } from "./i18n-head";
import { dict } from "./i18n-dict";

describe("idioma en la URL", () => {
  test("entrada directa a /es, /pt y /en y a sus subpáginas", () => {
    expect(splitLocale("/en")).toEqual({ locale: "en", prefix: "/en", pathname: "/" });
    expect(splitLocale("/pt/alojamientos")).toEqual({ locale: "pt", prefix: "/pt", pathname: "/alojamientos" });
    expect(splitLocale("/es/guia-de-asuncion")).toEqual({ locale: "es", prefix: "/es", pathname: "/guia-de-asuncion" });
  });
  test("las rutas antiguas sin prefijo siguen en español", () => {
    expect(splitLocale("/alojamientos")).toEqual({ locale: "es", prefix: "", pathname: "/alojamientos" });
    expect(splitLocale("/")).toEqual({ locale: "es", prefix: "", pathname: "/" });
  });
  test("no confunde rutas parecidas ni localiza administración o archivos", () => {
    expect(splitLocale("/english").prefix).toBe("");
    expect(splitLocale("/en/admin/experiencias").prefix).toBe("");
    expect(localizePath("/en", "/admin/experiencias")).toBe("/admin/experiencias");
    expect(localizePath("/en", "/sitemap.xml")).toBe("/sitemap.xml");
  });
  test("los enlaces internos conservan el idioma, la búsqueda y el ancla", () => {
    expect(localizeHref("/en", "/alojamientos?tag=Sky%20Rooms")).toBe("/en/alojamientos?tag=Sky%20Rooms");
    expect(localizeHref("/pt", "/#buscador")).toBe("/pt#buscador");
    expect(localizeHref("", "/alojamientos")).toBe("/alojamientos");
    expect(localizeHref("/en", "https://wa.me/595")).toBe("https://wa.me/595");
    expect(localizeHref("/en", "#buscador")).toBe("#buscador");
  });
  test("cambiar idioma conserva ruta, fechas, huéspedes, filtro, UTMs y ancla", () => {
    const here = "/alojamientos?checkIn=2026-12-20&checkOut=2026-12-22&guests=2&tag=Negocios&utm_source=meta#resultados";
    expect(switchLocaleHref(here, "en")).toBe(`/en${here}`);
    expect(switchLocaleHref(`/en${here}`, "pt")).toBe(`/pt${here}`);
    expect(switchLocaleHref("/pt", "es")).toBe("/es");
    expect(switchLocaleHref("/pt/experiencias/sky-stays-on-the-river?utm_campaign=x", "en")).toBe(
      "/en/experiencias/sky-stays-on-the-river?utm_campaign=x",
    );
  });
  test("canónica y alternates apuntan solo a rutas que existen", () => {
    expect(canonicalUrl("es", "/alojamientos")).toBe("https://sky-stays.com/alojamientos");
    expect(canonicalUrl("en", "/")).toBe("https://sky-stays.com/en");
    const head = pageHead("/pt", "stays", "/alojamientos");
    expect(head.links.find((l) => l.rel === "canonical")?.href).toBe("https://sky-stays.com/pt/alojamientos");
    expect(head.links.filter((l) => l.rel === "alternate").map((l) => l.href)).toEqual([
      "https://sky-stays.com/alojamientos",
      "https://sky-stays.com/pt/alojamientos",
      "https://sky-stays.com/en/alojamientos",
      "https://sky-stays.com/alojamientos",
    ]);
    expect(head.meta[0]).toEqual({ title: dict.pt.meta.stays.title });
  });
  test("el buscador tiene textos propios en cada idioma", () => {
    expect([dict.es.search.submit, dict.pt.search.guests, dict.en.search.submit]).toEqual(["Buscar", "Hóspedes", "Search"]);
  });
});
