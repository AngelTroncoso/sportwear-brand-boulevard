import { generateEmbeddings, GatewayError } from "@lovable.dev/ai-gateway";
import { products } from "./catalog";
import {
  preferenceDescription,
  rankCatalog,
  type AdvisorPreferences,
  type AdvisorResult,
} from "./recommendations";

export async function recommend(preferences: AdvisorPreferences): Promise<AdvisorResult> {
  try {
    const result = await generateEmbeddings({
      model: "google/gemini-embedding-2",
      encoding_format: "float",
      input: [
        preferenceDescription(preferences),
        ...products.map(
          (p) =>
            `${p.name}. Marca: ${p.brand}. Categoría: ${p.category}. Color: ${p.color}. Ropa deportiva del catálogo DORISPORT.`,
        ),
      ],
    });
    const embeddings = Array.from({ length: products.length + 1 }, (_, index) => {
      const vector = result.data.find((entry) => entry.index === index)?.embedding;
      if (!Array.isArray(vector)) throw new Error("El modelo no devolvió todos los vectores");
      return vector;
    });
    const query = embeddings[0];
    if (!query) throw new Error("Falta el vector de preferencias");
    return { products: rankCatalog(query, embeddings.slice(1)), error: null };
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("Product advisor gateway failure", error.toJSON());
      const message =
        error.code === "payment_required"
          ? "El asesor no tiene créditos disponibles. Puedes explorar el catálogo o consultarnos por WhatsApp."
          : error.code === "rate_limited"
            ? "El asesor está ocupado. Espera un momento antes de volver a intentarlo."
            : "No pudimos consultar el asesor en este momento. Conservamos tus preferencias; puedes intentarlo de nuevo o explorar el catálogo.";
      return { products: [], error: message };
    }
    console.error(
      "Product advisor failed",
      error instanceof Error ? error.message : "Unknown failure",
    );
    return {
      products: [],
      error:
        "No pudimos preparar las recomendaciones. Puedes intentarlo de nuevo sin volver a escribir tus preferencias.",
    };
  }
}
