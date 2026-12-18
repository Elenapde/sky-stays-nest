import { PhotoSlot } from "@/components/sky/PhotoSlot";
import { CtaAnchor } from "@/components/sky/ui";
import { bookingUrl, formatPrice, type Listing, type StayParams } from "@/lib/guesty-config";
import { useI18n } from "@/lib/use-i18n";

export function PropertyCard({ p, stay }: { p: Listing; stay?: StayParams | undefined }) {
  const { t, locale } = useI18n();
  const c = t.card;
  const price = formatPrice(p.price, p.currency);
  const details = [
    p.bedrooms ? `${p.bedrooms} ${p.bedrooms === 1 ? c.bedroom1 : c.bedroomN}` : null,
    p.beds ? `${p.beds} ${p.beds === 1 ? c.bed1 : c.bedN}` : null,
  ].filter(Boolean);
  return (
    <article translate="no" className="notranslate flex h-full min-w-0 flex-col bg-card shadow-soft">
      <PhotoSlot srcs={p.photos} alt={p.photos.length ? p.name : `${p.name} — ${c.photoMissing}`} ratio="4/3" />
      <div className="flex min-w-0 flex-1 flex-col p-6">
        {p.category && <p className="kicker text-primary-soft">{p.category}</p>}
        <h3 className="mt-3 text-xl break-words text-primary">{p.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {[p.building, p.zone].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-4 text-sm text-foreground/80">
          {[`${p.guests} ${p.guests === 1 ? t.search.guest1 : t.search.guestN}`, ...details].join(" · ")}
        </p>
        {p.amenities.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.amenities.map((a) => (
              <li key={a} className="border border-border-strong/25 px-2.5 py-1 text-[0.6875rem] text-primary">
                {c.amenities[a] ?? a}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-6">
          {price && (
            <p className="border-t border-border pt-5 text-sm text-muted-foreground">
              {c.from} <span className="font-display text-xl text-primary">{price}</span> / {c.night}
            </p>
          )}
          <CtaAnchor href={bookingUrl(p.id, stay, locale)} target="_blank" rel="noreferrer" size="sm" className="mt-5">
            {c.availability}
          </CtaAnchor>
        </div>
      </div>
    </article>
  );
}

export function PropertyCardSkeleton() {
  return (
    <div aria-hidden className="flex h-full min-w-0 animate-pulse flex-col bg-card shadow-soft">
      <div className="aspect-[4/3] w-full shrink-0 bg-muted" />
      <div className="space-y-3 p-6">
        <div className="h-3 w-20 bg-muted" />
        <div className="h-5 w-3/4 bg-muted" />
        <div className="h-3 w-1/2 bg-muted" />
        <div className="h-10 w-full bg-muted" />
      </div>
    </div>
  );
}
