/** Parámetros de búsqueda de estadías (compartidos por el buscador y la página de resultados). */
export const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
] as const;
type TrackingKey = (typeof TRACKING_KEYS)[number];
export type Tracking = { [K in TrackingKey]?: string };

export type StaySearchParams = {
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  tag?: string;
} & Tracking;

const DATE = /^\d{4}-\d{2}-\d{2}$/;
export const RESULTS_ID = "resultados";

/** UTMs y click IDs presentes en la URL, para conservarlos al navegar. */
export function pickTracking(raw: Record<string, unknown>): Tracking {
  const out: Tracking = {};
  for (const k of TRACKING_KEYS) {
    const v = raw[k];
    if ((typeof v === "string" || typeof v === "number") && String(v)) out[k] = String(v).slice(0, 200);
  }
  return out;
}

export function parseStaySearch(raw: Record<string, unknown>): StaySearchParams {
  const out: StaySearchParams = pickTracking(raw);
  const checkIn = raw["checkIn"];
  const checkOut = raw["checkOut"];
  const tag = raw["tag"];
  if (typeof checkIn === "string" && DATE.test(checkIn)) out.checkIn = checkIn;
  if (typeof checkOut === "string" && DATE.test(checkOut)) out.checkOut = checkOut;
  if (Number(raw["guests"]) > 0) out.guests = Math.floor(Number(raw["guests"]));
  if (typeof tag === "string" && tag) out.tag = tag;
  return out;
}

export function hasValidDates(s: { checkIn?: string | undefined; checkOut?: string | undefined }) {
  return !!s.checkIn && !!s.checkOut && s.checkOut > s.checkIn;
}

/** Lleva al encabezado de resultados (queda debajo del header fijo por scroll-margin). */
export function goToResults(behavior: ScrollBehavior = "smooth") {
  const el = document.getElementById(RESULTS_ID);
  if (!el) return;
  el.scrollIntoView({ block: "start", behavior });
  el.focus({ preventScroll: true });
}
