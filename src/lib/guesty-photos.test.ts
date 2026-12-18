import { describe, expect, test } from "vitest";
import { listingPhotos } from "./guesty-photos";
import { normalize } from "./guesty.server";

const u = (n: string) => `https://img.example.com/${n}.jpg`;

describe("fotos de una unidad de Guesty", () => {
  test("la portada oficial va primero aunque la galería empiece con otra foto", () => {
    expect(listingPhotos({ large: u("cover") }, [{ large: u("a") }, { large: u("cover") }, { large: u("b") }])).toEqual([
      u("cover"),
      u("a"),
      u("b"),
    ]);
  });
  test("toma la primera URL válida entre large, original y thumbnail", () => {
    expect(listingPhotos({ large: "", original: "  ", thumbnail: u("thumb") }, [])).toEqual([u("thumb")]);
    expect(listingPhotos({ large: "foto.jpg", original: u("orig") }, null)).toEqual([u("orig")]);
  });
  test("no repite la portada cuando la galería la trae en otro tamaño", () => {
    expect(
      listingPhotos({ large: u("cover-l"), original: u("cover-o") }, [{ original: u("cover-o") }, { original: u("x") }, { original: u("x") }]),
    ).toEqual([u("cover-l"), u("x")]);
  });
  test("sin portada usa la galería; sin fotos válidas queda vacío (placeholder)", () => {
    expect(listingPhotos(undefined, [null, { large: u("a") }])).toEqual([u("a")]);
    expect(listingPhotos({ large: 5 }, [{ original: "javascript:alert(1)" }])).toEqual([]);
  });
  test("normalize ordena las fotos de la unidad con la portada primero", () => {
    const l = normalize({ _id: "1", title: "Suite", picture: { original: u("cover") }, pictures: [{ original: u("g1") }, { original: u("cover") }] });
    expect(l.photos).toEqual([u("cover"), u("g1")]);
  });
});
