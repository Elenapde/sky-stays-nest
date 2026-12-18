import { describe, expect, test } from "vitest";
import { hasValidDates, parseStaySearch, pickTracking } from "./stay-search";
import { bookingUrl } from "./guesty-config";

describe("parámetros del buscador", () => {
  test("lee fechas, huéspedes y filtro de la URL", () => {
    expect(parseStaySearch({ checkIn: "2026-12-20", checkOut: "2026-12-22", guests: 2, tag: "Negocios" })).toEqual({
      checkIn: "2026-12-20",
      checkOut: "2026-12-22",
      guests: 2,
      tag: "Negocios",
    });
  });
  test("descarta valores inválidos", () => {
    expect(parseStaySearch({ checkIn: "20/12/2026", checkOut: 5, guests: "0", tag: "" })).toEqual({});
  });
  test("conserva UTMs y click IDs", () => {
    const raw = { utm_source: "google", utm_campaign: 123, gclid: "abc", otro: "x" };
    expect(pickTracking(raw)).toEqual({ utm_source: "google", utm_campaign: "123", gclid: "abc" });
    expect(parseStaySearch({ ...raw, checkIn: "2026-12-20" })).toEqual({
      utm_source: "google",
      utm_campaign: "123",
      gclid: "abc",
      checkIn: "2026-12-20",
    });
  });
  test("el check-out debe ser posterior al check-in", () => {
    expect(hasValidDates({ checkIn: "2026-12-20", checkOut: "2026-12-22" })).toBe(true);
    expect(hasValidDates({ checkIn: "2026-12-22", checkOut: "2026-12-22" })).toBe(false);
    expect(hasValidDates({ checkIn: "2026-12-20" })).toBe(false);
  });
});

describe("enlace al motor de reservas", () => {
  const stay = { checkIn: "2026-12-20", checkOut: "2026-12-22", guests: 2 };
  test("usa el idioma de la página y conserva la estadía", () => {
    expect(bookingUrl("abc", stay, "en")).toBe(
      "https://reservas.sky-stays.com/en/properties/abc?checkIn=2026-12-20&checkOut=2026-12-22&minOccupancy=2",
    );
    expect(bookingUrl("abc", stay, "pt")).toContain("/pt/properties/abc?checkIn=2026-12-20");
    expect(bookingUrl("abc", stay)).toContain("/es/properties/abc?");
  });
  test("un idioma que el motor no sirve vuelve a español; sin fechas va sin parámetros", () => {
    expect(bookingUrl("abc", {}, "fr")).toBe("https://reservas.sky-stays.com/es/properties/abc");
  });
});
