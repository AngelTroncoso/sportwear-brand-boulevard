import { describe, expect, it } from "vitest";
import { products, filterProducts, addToCart, cartTotal } from "../lib/catalog";
describe("Catálogo y carrito", () => {
  it("filtra Nike y poleras juntos", () => {
    expect(filterProducts("Poleras", "Nike", "", false).map((p) => p.id)).toEqual([1]);
  });
  it("busca sin distinguir mayúsculas", () => {
    expect(filterProducts("", "", "FLEECE", false).map((p) => p.id)).toEqual([2]);
  });
  it("muestra únicamente ofertas", () => {
    expect(filterProducts("", "", "", true).map((p) => p.id)).toEqual([2]);
  });
  it("agrupa la misma prenda y talla", () => {
    const p = products[0];
    if (!p) throw new Error("Falta producto");
    const cart = addToCart(addToCart([], p, "M"), p, "M");
    expect(cart).toHaveLength(1);
    expect(cart[0]?.quantity).toBe(2);
    expect(cartTotal(cart)).toBe(49980);
  });
  it("separa tallas distintas", () => {
    const p = products[0];
    if (!p) throw new Error("Falta producto");
    expect(addToCart(addToCart([], p, "M"), p, "L")).toHaveLength(2);
  });
});
