import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { PropertyCard, PropertyCardSkeleton } from "@/components/sky/PropertyCard";
import { SiteFooter } from "@/components/sky/SiteFooter";
import { SiteHeader } from "@/components/sky/SiteHeader";
import { StaySearch } from "@/components/sky/StaySearch";
import { WhatsAppFab } from "@/components/sky/WhatsAppFab";
import { CtaAnchor, Section, SectionHead } from "@/components/sky/ui";
import { wa } from "@/data/sky";
import { getListings, searchListings } from "@/lib/guesty.functions";
import { pageHead } from "@/lib/i18n-head";
import { goToResults, hasValidDates, parseStaySearch, RESULTS_ID, type StaySearchParams } from "@/lib/stay-search";
import { useI18n } from "@/lib/use-i18n";

export const Route = createFileRoute("/alojamientos")({
  validateSearch: (s: Record<string, unknown>): StaySearchParams => parseStaySearch(s),
  head: ({ match }) => pageHead(match.context.i18n.prefix, "stays", "/alojamientos"),
  component: AlojamientosPage,
});

function fmt(d: string) {
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y}`;
}

const grid = "mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

function AlojamientosPage() {
  const { checkIn, checkOut, guests, tag } = Route.useSearch();
  const { t } = useI18n();
  const r = t.results;
  const hasDates = hasValidDates({ checkIn, checkOut });
  const stay = hasDates ? { checkIn, checkOut, guests: guests ?? 2 } : undefined;

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["listings", hasDates ? { checkIn, checkOut, guests, tag } : "all"],
    queryFn: () =>
      hasDates
        ? searchListings({ data: { checkIn: checkIn!, checkOut: checkOut!, guests: guests ?? 2, tag } })
        : getListings(),
    staleTime: 60_000,
  });

  // Entrada directa con fechas (p. ej. desde un anuncio): mostrar los resultados,
  // salvo que el navegador ya haya restaurado otra posición.
  useEffect(() => {
    if (!hasDates) return;
    const id = requestAnimationFrame(() => {
      if (window.scrollY < 8) goToResults("auto");
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-24">
        <Section tone="cream">
          <StaySearch />
          <div
            id={RESULTS_ID}
            tabIndex={-1}
            translate="no"
            className="notranslate mt-14 scroll-mt-24 outline-hidden"
          >
            <SectionHead as="h1" kicker={r.kicker} title={hasDates ? r.titleDated : r.titleAll} />
            {hasDates && (
              <p className="mt-3 text-sm text-muted-foreground">
                {fmt(checkIn!)} → {fmt(checkOut!)} · {guests ?? 2} {(guests ?? 2) === 1 ? t.search.guest1 : t.search.guestN}
                {tag ? ` · ${tag}` : ""}
              </p>
            )}
          </div>

          <div translate="no" className="notranslate" aria-live="polite" aria-busy={isPending}>
            {isError ? (
              <div role="alert" className="mt-12 bg-card p-8 text-center shadow-soft">
                <p className="text-primary">{r.error}</p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={() => refetch()} className="text-sm text-primary underline">
                    {r.retry}
                  </button>
                  <CtaAnchor href={wa("Hola, quiero consultar disponibilidad.")} target="_blank" rel="noreferrer" size="sm">
                    {r.whatsapp}
                  </CtaAnchor>
                </div>
              </div>
            ) : isPending ? (
              <>
                <p className="sr-only">{r.loading}</p>
                <ul className={grid}>
                  {Array.from({ length: 6 }, (_, i) => (
                    <li key={i} className="min-w-0">
                      <PropertyCardSkeleton />
                    </li>
                  ))}
                </ul>
              </>
            ) : data.length === 0 ? (
              <div className="mt-12 bg-card p-8 text-center shadow-soft">
                <p className="text-primary">{r.empty}</p>
                <p className="mt-2 text-sm text-muted-foreground">{r.emptyHelp}</p>
                <CtaAnchor
                  href={wa("Hola, no encontré disponibilidad para mis fechas. ¿Me ayudan?")}
                  target="_blank"
                  rel="noreferrer"
                  size="sm"
                  className="mt-5"
                >
                  {r.whatsapp}
                </CtaAnchor>
              </div>
            ) : (
              <ul className={grid}>
                {data.map((p) => (
                  <li key={p.id} className="min-w-0">
                    <PropertyCard p={p} stay={stay} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Section>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
