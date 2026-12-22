import { describe, expect, it } from "vitest";
import { products } from "../lib/catalog";
import { advisorSchema, preferenceDescription, rankCatalog } from "../lib/recommendations";

describe("Asesor de productos", () => {
  it("recomienda únicamente productos del catálogo ordenados por similitud semántica", () => {
    const ranked = rankCatalog(
      [1, 0],
      [
        [0, 1],
        [0.1, 1],
        [0.2, 1],
        [1, 0],
        [0.9, 0.1],
        [0.8, 0.2],
      ],
    );
    expect(ranked.map((p) => p.id)).toEqual([4, 5, 6]);
    expect(ranked.every((p) => products.includes(p))).toBe(true);
    expect(ranked[0]?.price).toBe(19990);
  });
  it("incluye deporte, prendas, talla y estilo en la consulta al modelo", () => {
    const description = preferenceDescription({
      sport: "running",
      garments: "shorts",
      size: "L",
      style: "negro",
    });
    for (const value of ["running", "shorts", "L", "negro"]) expect(description).toContain(value);
  });
  it("rechaza preferencias incompletas o excesivas antes de llamar al modelo", () => {
    expect(
      advisorSchema.safeParse({ sport: "", garments: "shorts", size: "L", style: "" }).success,
    ).toBe(false);
    expect(
      advisorSchema.safeParse({ sport: "running", garments: "", size: "L", style: "" }).success,
    ).toBe(false);
    expect(
      advisorSchema.safeParse({
        sport: "running",
        garments: "shorts",
        size: "L",
        style: "x".repeat(301),
      }).success,
    ).toBe(false);
  });
  it("no fabrica recomendaciones cuando el modelo entrega vectores incompletos", () => {
    expect(() => rankCatalog([1, 0], [[1, 0]])).toThrow();
    expect(() =>
      rankCatalog(
        [0, 0],
        Array.from({ length: 6 }, () => [1, 0]),
      ),
    ).toThrow();
  });
});
