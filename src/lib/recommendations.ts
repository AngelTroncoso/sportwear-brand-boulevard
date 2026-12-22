import { z } from "zod";
import { products, type Product } from "./catalog";

export const advisorSchema = z.object({
  sport: z.string().trim().min(2).max(120),
  garments: z.string().trim().min(2).max(160),
  size: z.enum(["any", "S", "M", "L", "XL"]),
  style: z.string().trim().max(300),
});
export type AdvisorPreferences = z.infer<typeof advisorSchema>;
export type AdvisorResult = { products: Product[]; error: string | null };

export function preferenceDescription(preferences: AdvisorPreferences) {
  return `Ropa deportiva para practicar ${preferences.sport}. Prendas buscadas: ${preferences.garments}. Estilo preferido: ${preferences.style || "sin preferencia"}. Talla preferida: ${preferences.size === "any" ? "sin preferencia" : preferences.size}.`;
}

export function rankCatalog(query: number[], vectors: number[][]): Product[] {
  if (vectors.length !== products.length || query.length === 0) {
    throw new Error("Respuesta de recomendaciones incompleta");
  }
  const magnitude = (vector: number[]) => Math.sqrt(vector.reduce((sum, n) => sum + n * n, 0));
  const queryMagnitude = magnitude(query);
  if (!Number.isFinite(queryMagnitude) || queryMagnitude === 0) throw new Error("Vector inválido");
  return products
    .map((product, index) => {
      const vector = vectors[index];
      if (!vector || vector.length !== query.length) throw new Error("Vector incompleto");
      const norm = magnitude(vector);
      if (!Number.isFinite(norm) || norm === 0) throw new Error("Vector inválido");
      const dot = query.reduce((sum, n, i) => sum + n * (vector[i] ?? 0), 0);
      return { product, score: dot / (queryMagnitude * norm) };
    })
    .sort((a, b) => b.score - a.score || a.product.id - b.product.id)
    .slice(0, 3)
    .map(({ product }) => product);
}
