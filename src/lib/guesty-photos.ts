/** Selección de fotos de una unidad de Guesty (sin dependencias de servidor). */
export type GuestyPicture = { original?: unknown; large?: unknown; thumbnail?: unknown } | null | undefined;

function clean(u: unknown): string | null {
  if (typeof u !== "string") return null;
  const s = u.trim();
  return /^https?:\/\/\S+$/i.test(s) ? s : null;
}

function variants(p: GuestyPicture): string[] {
  if (!p || typeof p !== "object") return [];
  return [p.large, p.original, p.thumbnail].map(clean).filter((u): u is string => !!u);
}

/**
 * Portada oficial primero (primera URL válida entre large/original/thumbnail)
 * y después la galería de la misma unidad, sin repetir fotos.
 */
export function listingPhotos(picture: GuestyPicture, pictures: GuestyPicture[] | null | undefined): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const p of [picture, ...(Array.isArray(pictures) ? pictures : [])]) {
    const v = variants(p);
    const first = v[0];
    if (!first || v.some((u) => seen.has(u))) continue;
    for (const u of v) seen.add(u);
    out.push(first);
  }
  return out;
}
