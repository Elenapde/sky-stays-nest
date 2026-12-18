import { useEffect, useRef, useState } from "react";
import monogram from "@/assets/sky-stays-monogram.png.asset.json";
import { cn } from "@/lib/utils";

/**
 * Espacio para fotografía de Sky Stays. Si llega `src`, muestra la foto real
 * con el caption superpuesto; si no, renderiza el placeholder de marca con la
 * trama geométrica y el monograma.
 *
 * Con `ratio`, el alto sale del ancho disponible (nunca al revés), así la
 * foto no puede ensanchar su tarjeta. Sin `ratio`, cubre a su contenedor.
 * `srcs` permite probar otras fotos de la misma unidad si una falla; cuando
 * ninguna carga queda el placeholder de marca.
 */
export function PhotoSlot({
  label,
  className,
  tone = "burgundy",
  ratio,
  src,
  srcs,
  alt,
  objectPosition = "center",
}: {
  label?: string;
  className?: string;
  tone?: "burgundy" | "nude" | "carbon";
  ratio?: string;
  src?: string | undefined;
  srcs?: string[] | undefined;
  alt?: string | undefined;
  objectPosition?: string;
}) {
  const tones = {
    burgundy: "bg-primary text-nude",
    nude: "bg-nude text-primary",
    carbon: "bg-carbon text-nude",
  } as const;

  const candidates = srcs ?? (src ? [src] : []);
  const listKey = candidates.join("|");
  const [failed, setFailed] = useState<{ key: string; count: number }>({ key: listKey, count: 0 });
  const index = failed.key === listKey ? failed.count : 0;
  const current = candidates[index];
  const imgRef = useRef<HTMLImageElement | null>(null);
  const next = () => setFailed({ key: listKey, count: index + 1 });

  // Una foto que falló antes de que la página quedara interactiva no dispara onError.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0 && img.currentSrc) next();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const captionColor = current
    ? "text-nude"
    : tone === "nude"
      ? "text-primary"
      : "text-nude";

  return (
    <figure
      className={cn(
        "trama relative flex w-full min-w-0 items-end overflow-hidden",
        ratio ? "shrink-0" : "h-full",
        tones[tone],
        className,
      )}
      style={{ aspectRatio: ratio, ["--trama-opacity" as string]: "0.16" }}
    >
      {current ? (
        <>
          <img
            ref={imgRef}
            key={current}
            src={current}
            alt={alt ?? label}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition }}
            loading="lazy"
            decoding="async"
            onError={next}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/25 to-transparent" />
        </>
      ) : (
        <img
          src={monogram.url}
          alt=""
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 w-[38%] max-w-[8rem] -translate-x-1/2 -translate-y-1/2 opacity-25"
        />
      )}
      {label ? (
        <figcaption
          className={cn(
            "relative w-full px-4 pb-4 pt-4 text-[0.625rem] leading-snug font-semibold tracking-[0.12em] break-words hyphens-none uppercase opacity-95 sm:text-[0.6875rem] sm:tracking-[0.16em]",
            captionColor,
          )}
        >
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}
