import { useEffect, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Cta } from "./ui";
import { wa } from "@/data/sky";
import { goToResults, parseStaySearch, pickTracking, RESULTS_ID } from "@/lib/stay-search";
import { useI18n } from "@/lib/use-i18n";

type PresetId = "weekend" | "dayuse" | "business" | "longstay";
/** `tag` es el filtro de Guesty que agrega el acceso rápido (si tiene). */
const quick: { id: PresetId; tag?: string }[] = [
  { id: "weekend" },
  { id: "dayuse" },
  { id: "business", tag: "Negocios" },
  { id: "longstay" },
];

function ymd(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function nextWeekend() {
  const fri = new Date();
  fri.setDate(fri.getDate() + (((5 - fri.getDay() + 7) % 7) || 7));
  const sun = new Date(fri);
  sun.setDate(fri.getDate() + 2);
  return { checkIn: ymd(fri), checkOut: ymd(sun) };
}

export function StaySearch() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const s = t.search;
  const raw = useSearch({ strict: false }) as Record<string, unknown>;
  const url = parseStaySearch(raw);
  const urlPreset = quick.find((q) => q.tag && q.tag === url.tag)?.id ?? null;

  const [preset, setPreset] = useState<PresetId | null>(urlPreset);
  const [checkIn, setCheckIn] = useState(url.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(url.checkOut ?? "");
  const [guests, setGuests] = useState(String(url.guests ?? 2));
  const [error, setError] = useState<"dates" | "order" | null>(null);
  const [today, setToday] = useState("");

  // El formulario sigue a la URL: entrada directa, volver atrás y cambio de idioma.
  useEffect(() => {
    setCheckIn(url.checkIn ?? "");
    setCheckOut(url.checkOut ?? "");
    setGuests(String(url.guests ?? 2));
    setPreset(urlPreset);
    setError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url.checkIn, url.checkOut, url.guests, url.tag]);

  useEffect(() => setToday(ymd(new Date())), []);

  function onPreset(id: PresetId) {
    if (id === "dayuse") {
      window.open(wa("Hola, quiero consultar por un Day Stay en Sky Stays."), "_blank", "noreferrer");
      return;
    }
    const next = preset === id ? null : id;
    setPreset(next);
    if (next === "weekend") {
      const w = nextWeekend();
      setCheckIn(w.checkIn);
      setCheckOut(w.checkOut);
      setError(null);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!checkIn || !checkOut) return setError("dates");
    if (checkOut <= checkIn) return setError("order");
    setError(null);
    // Un filtro que vino en la URL (p. ej. Sky Suites) se conserva al repetir la búsqueda.
    const presetTag = quick.find((q) => q.id === preset)?.tag;
    const keptTag = url.tag && !quick.some((q) => q.tag === url.tag) ? url.tag : undefined;
    const tag = presetTag ?? keptTag;
    await navigate({
      to: "/alojamientos",
      search: { ...pickTracking(raw), checkIn, checkOut, guests: Number(guests), ...(tag ? { tag } : {}) },
      hash: RESULTS_ID,
    });
    requestAnimationFrame(() => goToResults());
  }

  const guestOptions = Array.from(new Set([1, 2, 3, 4, 5, 6, Number(guests) || 2])).sort((a, b) => a - b);

  return (
    <div id="buscador" translate="no" className="notranslate min-w-0 scroll-mt-24">
      <div className="bg-card p-6 shadow-lift md:p-9">
        <h2 className="text-2xl text-primary md:text-[1.75rem]">{s.title}</h2>

        <form
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end"
          onSubmit={onSubmit}
          noValidate
        >
          <Field label={s.checkIn}>
            <input
              type="date"
              name="checkIn"
              className={inputClass}
              aria-label={s.checkIn}
              value={checkIn}
              min={today || undefined}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </Field>
          <Field label={s.checkOut}>
            <input
              type="date"
              name="checkOut"
              className={inputClass}
              aria-label={s.checkOut}
              value={checkOut}
              min={checkIn || today || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </Field>
          <Field label={s.guests}>
            <select
              name="guests"
              className={inputClass}
              aria-label={s.guests}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              {guestOptions.map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? s.guest1 : s.guestN}
                </option>
              ))}
            </select>
          </Field>
          <Cta type="submit" size="lg" className="w-full md:w-auto">
            {s.submit}
          </Cta>
        </form>
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error === "dates" ? s.errDates : s.errOrder}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-border pt-6">
          <span className="kicker mr-2 text-muted-foreground">{s.quick}</span>
          {quick.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onPreset(item.id)}
              aria-pressed={preset === item.id}
              className={
                "rounded-xs border px-4 py-2 text-xs transition-all duration-300 ease-brand " +
                (preset === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border-strong/40 text-primary hover:border-primary")
              }
            >
              {s.presets[item.id]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 16px en celular: cómodo de tocar y sin zoom automático al enfocar en iOS.
const inputClass =
  "block h-12 w-full min-w-0 max-w-full appearance-none rounded-none border border-input bg-background px-4 text-base text-foreground transition-colors duration-300 focus:border-primary focus:outline-none md:text-sm";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="kicker mb-2 block text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
