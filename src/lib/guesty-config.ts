/**
 * Datos públicos de Guesty, seguros para el navegador (sin credenciales).
 */

/** URL base del booking engine de Sky Stays en Guesty. */
export const GUESTY_BOOKING_BASE_URL = "https://reservas.sky-stays.com";

export type Listing = {
  id: string;
  name: string;
  category: string | null;
  building: string | null;
  zone: string | null;
  guests: number;
  bedrooms: number;
  beds: number;
  amenities: string[];
  price: number | null;
  currency: string;
  photos: string[];
};

export type StayParams = { checkIn?: string | undefined; checkOut?: string | undefined; guests?: number | undefined };

/** Idiomas que el motor de reservas sirve en su URL (verificado: /es, /pt y /en). */
const BOOKING_LOCALES = ["es", "pt", "en"];

export function bookingUrl(id: string, p: StayParams = {}, locale = "es") {
  const lang = BOOKING_LOCALES.includes(locale) ? locale : "es";
  const url = new URL(`/${lang}/properties/${encodeURIComponent(id)}`, GUESTY_BOOKING_BASE_URL);
  if (p.checkIn && p.checkOut) {
    url.searchParams.set("checkIn", p.checkIn);
    url.searchParams.set("checkOut", p.checkOut);
    if (p.guests) url.searchParams.set("minOccupancy", String(p.guests));
  }
  return url.toString();
}

export function formatPrice(price: number | null, currency: string) {
  if (price == null) return null;
  const symbol = currency === "USD" ? "US$" : currency === "PYG" ? "Gs." : currency;
  return `${symbol} ${Math.round(price).toLocaleString("es-PY")}`;
}
