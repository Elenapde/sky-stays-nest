import logo from "@/assets/sky-stays-logo-beige.png.asset.json";
import { nav, social, wa } from "@/data/sky";
import { CtaAnchor, LocalA } from "./ui";
import { useI18n } from "@/lib/use-i18n";
import { RiverNav } from '@/components/river/RiverExperience';

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="bg-carbon text-carbon-foreground">
      <div className="mx-auto grid w-full max-w-[80rem] gap-12 px-6 py-16 md:grid-cols-[1.2fr_2fr] md:px-10">
        <div>
          <img src={logo.url} alt="Sky Stays" className="h-16 w-auto" />
          <p translate="no" className="notranslate mt-6 max-w-xs text-sm leading-relaxed text-nude/60">
            {t.footer.blurb}
          </p>
          <p className="kicker mt-6 text-nude/45">{social.badge}</p>

          <CtaAnchor
            href={wa("Hola, quiero consultar disponibilidad en Sky Stays.")}
            target="_blank"
            rel="noreferrer"
            variant="ghostLight"
            size="sm"
            translate="no"
            className="notranslate mt-6"
          >
            {t.nav.whatsapp}
          </CtaAnchor>
        </div>

        <div translate="no" className="notranslate grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {nav.map((group) => (
            <nav key={group.label} aria-label={t.nav.labels[group.label] ?? group.label}>
              <p className="kicker text-nude/45">{t.nav.labels[group.label] ?? group.label}</p>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.to + item.label}>
                    <LocalA
                      href={item.to}
                      className="text-sm text-nude/70 transition-colors duration-300 hover:text-nude"
                    >
                      {t.nav.labels[item.label] ?? item.label}
                    </LocalA>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <RiverNav footer />
        </div>
      </div>

      <div className="border-t border-nude/10 px-6 py-6 md:px-10">
        <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-3 text-[0.6875rem] tracking-wide text-nude/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Sky Stays · Asunción, Paraguay</p>
          <p>Hospitalidad respaldada por Grupo Petra</p>
        </div>
      </div>
    </footer>
  );
}
