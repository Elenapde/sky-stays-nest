import { useEffect, useState } from "react";
import logo from "@/assets/sky-stays-logo-beige.png.asset.json";
import { nav, wa } from "@/data/sky";
import { cn } from "@/lib/utils";
import { CtaAnchor, LocalA } from "./ui";
import { RiverNav } from '@/components/river/RiverExperience';
import { LOCALES, switchLocaleHref, type Locale } from "@/lib/i18n";
import { useI18n } from "@/lib/use-i18n";

const GT_LANG = { pt: "pt", en: "en" } as const;

/** El traductor automático sigue al idioma de la URL, nunca a una cookie anterior. */
function syncTranslateCookie(locale: Locale) {
  const host = window.location.hostname;
  const domains = ["", host, `.${host.split(".").slice(-2).join(".")}`];
  for (const d of domains) {
    const dom = d ? `; domain=${d}` : "";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${dom}`;
  }
  if (locale !== "es") document.cookie = `googtrans=/es/${GT_LANG[locale]}; path=/`;
}

/** Traduce el contenido editorial restante; la interfaz crítica usa textos propios. */
function loadTranslator() {
  if (document.getElementById("gt-script")) return;
  const w = window as unknown as Record<string, unknown>;
  w["googleTranslateElementInit"] = () => {
    const g = (w["google"] as { translate: { TranslateElement: new (o: object, id: string) => unknown } });
    new g.translate.TranslateElement({ pageLanguage: "es", includedLanguages: "es,pt,en", autoDisplay: false }, "gt-element");
  };
  const el = document.createElement("div");
  el.id = "gt-element";
  el.style.display = "none";
  document.body.appendChild(el);
  const s = document.createElement("script");
  s.id = "gt-script";
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.body.appendChild(s);
}

/** Enlaces reales a /es, /pt y /en de la misma página (con fechas, filtros, UTMs y ancla). */
function LangSwitch({ className }: { className?: string }) {
  const { locale, publicHref, t } = useI18n();
  const noHash = publicHref.split("#")[0] ?? "/";
  return (
    <div className={cn("items-center gap-1", className)} role="group" aria-label={t.nav.language}>
      {LOCALES.map((code) => (
        <a
          key={code}
          href={switchLocaleHref(noHash, code)}
          hrefLang={code}
          onClick={(e) => {
            e.preventDefault();
            if (code === locale) return;
            const here = window.location.pathname + window.location.search + window.location.hash;
            window.location.assign(switchLocaleHref(here, code));
          }}
          aria-current={locale === code ? "true" : undefined}
          translate="no"
          className={cn(
            "notranslate kicker px-1.5 py-1 transition-colors duration-300",
            locale === code ? "text-nude" : "text-nude/45 hover:text-nude/80",
          )}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { locale, t } = useI18n();
  const n = t.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    syncTranslateCookie(locale);
    if (locale !== "es") loadTranslator();
  }, [locale]);

  return (
    <header
      translate="no"
      className={cn(
        "notranslate",
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-brand",
        scrolled || open
          ? "bg-primary/95 shadow-panel backdrop-blur-md"
          : "bg-gradient-to-b from-carbon/55 to-transparent",
      )}
    >
      <div className="flex w-full items-center justify-between gap-6 px-6 py-4 md:px-10">
        <LocalA href="/" className="shrink-0" aria-label={n.home}>
          <img
            src={logo.url}
            alt="Sky Stays"
            className={cn(
              "w-auto transition-all duration-500 ease-brand",
              scrolled ? "h-9" : "h-11 md:h-14",
            )}
          />
        </LocalA>

        <nav aria-label={n.main} className="hidden items-center gap-1 lg:flex">
          {nav.map((group) => (
            <div key={group.label} className="group relative">
              <button
                className="kicker flex h-11 items-center px-4 text-nude/85 transition-colors duration-300 group-hover:text-nude"
                aria-haspopup="true"
              >
                {n.labels[group.label] ?? group.label}
              </button>
              <div className="invisible absolute top-full left-0 w-64 translate-y-2 border border-nude/15 bg-primary p-2 opacity-0 shadow-panel transition-all duration-300 ease-brand group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {group.items.map((item) => (
                  <LocalA
                    key={item.to + item.label}
                    href={item.to}
                    className="block px-4 py-2.5 text-sm text-nude/75 transition-colors duration-200 hover:bg-primary-soft hover:text-nude"
                  >
                    {n.labels[item.label] ?? item.label}
                  </LocalA>
                ))}
              </div>
            </div>
          ))}
          <LocalA href="/corporate-long-stay" className="kicker px-4 py-3 text-nude/85 hover:text-nude">
            {n.corporate}
          </LocalA>
          <RiverNav />
          <LocalA href="/guia-de-asuncion" className="kicker px-4 py-3 text-nude/85 hover:text-nude">
            {n.guide}
          </LocalA>
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch className="hidden md:flex" />
          <CtaAnchor href="/#buscador" variant="nude" size="sm" className="hidden sm:inline-flex">
            {n.book}
          </CtaAnchor>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-label={n.openMenu}
          >
            <span
              className={cn(
                "h-px w-6 bg-nude transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-nude transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </div>

      {open ? (
        <div className="max-h-[75vh] overflow-y-auto border-t border-nude/10 bg-primary px-6 pt-4 pb-8 lg:hidden">
          {nav.map((group) => (
            <div key={group.label} className="border-b border-nude/10 py-4">
              <p className="kicker text-nude/50">{n.labels[group.label] ?? group.label}</p>
              <div className="mt-3 grid gap-2">
                {group.items.map((item) => (
                  <LocalA
                    key={item.to + item.label}
                    href={item.to}
                    className="text-sm text-nude/85"
                  >
                    {n.labels[item.label] ?? item.label}
                  </LocalA>
                ))}
              </div>
            </div>
          ))}
          <LangSwitch className="flex border-b border-nude/10 py-4 md:hidden" />
          <div className="grid gap-3 py-5">
            <LocalA href="/corporate-long-stay" className="kicker text-nude">
              {n.corporate}
            </LocalA>
            <RiverNav mobile />
            <LocalA href="/guia-de-asuncion" className="kicker text-nude">
              {n.guide}
            </LocalA>
          </div>
          <div className="grid gap-3">
            <CtaAnchor href="/#buscador" variant="nude" onClick={() => setOpen(false)}>
              {n.availability}
            </CtaAnchor>
            <CtaAnchor
              href={wa("Hola, quiero consultar disponibilidad en Sky Stays.")}
              variant="ghostLight"
              target="_blank"
              rel="noreferrer"
            >
              {n.whatsapp}
            </CtaAnchor>
          </div>
        </div>
      ) : null}
    </header>
  );
}
