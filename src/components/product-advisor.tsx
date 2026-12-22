import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, LoaderCircle, Sparkles } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { recommendProducts } from "@/lib/recommendations.functions";
import { advisorSchema, type AdvisorPreferences } from "@/lib/recommendations";
import { formatPrice, type Product } from "@/lib/catalog";

export function ProductAdvisor({
  images,
  onSelect,
}: {
  images: Record<string, string>;
  onSelect: (product: Product, size: string) => void;
}) {
  const [preferences, setPreferences] = useState<AdvisorPreferences>({
    sport: "",
    garments: "",
    size: "any",
    style: "",
  });
  const [validation, setValidation] = useState("");
  const callAdvisor = useServerFn(recommendProducts);
  const mutation = useMutation({ mutationFn: callAdvisor, retry: false });
  const result = mutation.data;
  const error =
    validation ||
    (mutation.isError
      ? "No pudimos conectar con el asesor. Tus preferencias siguen aquí; vuelve a intentarlo."
      : result?.error);
  return (
    <section className="section advisor-section" id="asesor" aria-labelledby="advisor-title">
      <div className="section-heading">
        <div>
          <span className="section-kicker">
            <Sparkles size={15} /> TU DOSIS PERSONALIZADA · IA
          </span>
          <h2 id="advisor-title">
            TU DEPORTE. <em>TU EQUIPO.</em>
          </h2>
        </div>
      </div>
      <p className="advisor-intro">
        Cuéntanos cómo te mueves. Nuestro asesor con inteligencia artificial compara tus
        preferencias con las prendas del catálogo.
      </p>
      <form
        className="advisor-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (mutation.isPending) return;
          const parsed = advisorSchema.safeParse(preferences);
          if (!parsed.success) {
            setValidation(
              "Describe tu deporte y las prendas que buscas (al menos 2 caracteres en cada campo).",
            );
            return;
          }
          setValidation("");
          mutation.mutate({ data: parsed.data });
        }}
      >
        <fieldset disabled={mutation.isPending} className="advisor-fields">
          <div>
            <label htmlFor="advisor-sport">¿Qué deporte practicas?</label>
            <Input
              id="advisor-sport"
              required
              minLength={2}
              maxLength={120}
              placeholder="Ej.: running, fútbol, gimnasio"
              value={preferences.sport}
              onChange={(e) => setPreferences({ ...preferences, sport: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="advisor-garments">¿Qué prendas buscas?</label>
            <Input
              id="advisor-garments"
              required
              minLength={2}
              maxLength={160}
              placeholder="Ej.: poleras y shorts"
              value={preferences.garments}
              onChange={(e) => setPreferences({ ...preferences, garments: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="advisor-size">Talla preferida</label>
            <Select
              value={preferences.size}
              disabled={mutation.isPending}
              onValueChange={(value) => {
                const size = advisorSchema.shape.size.safeParse(value);
                if (size.success) setPreferences({ ...preferences, size: size.data });
              }}
            >
              <SelectTrigger id="advisor-size">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["any", "S", "M", "L", "XL"].map((size) => (
                  <SelectItem key={size} value={size}>
                    {size === "any" ? "Sin preferencia" : size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="advisor-style">
            <label htmlFor="advisor-style">Tu estilo y preferencias (opcional)</label>
            <Textarea
              id="advisor-style"
              maxLength={300}
              placeholder="Ej.: colores oscuros, look sencillo, ropa cómoda para entrenar"
              value={preferences.style}
              onChange={(e) => setPreferences({ ...preferences, style: e.target.value })}
            />
          </div>
        </fieldset>
        <p className="advisor-note">
          Al pulsar, tus preferencias se envían a AI Gateway para buscar coincidencias. No incluyas
          datos personales.
        </p>
        <button type="submit" className="button-primary" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <>
              <LoaderCircle size={17} className="animate-spin" /> BUSCANDO TU DOSIS…
            </>
          ) : (
            <>
              <Sparkles size={17} /> RECOMENDAR PRENDAS
            </>
          )}
        </button>
      </form>
      {error && (
        <p className="advisor-error" role="alert">
          {error}{" "}
          <a href="https://wa.me/56989669236" target="_blank" rel="noopener noreferrer">
            Consultar por WhatsApp
          </a>
        </p>
      )}
      <div aria-live="polite" aria-busy={mutation.isPending}>
        {mutation.isPending && (
          <p className="advisor-note" role="status">
            Comparando tu deporte y estilo con el catálogo…
          </p>
        )}
        {!mutation.isPending && result && !result.error && (
          <div className="advisor-results">
            <h3>Tu selección recomendada</h3>
            <p className="advisor-note">
              Las tres coincidencias más cercanas por significado. Catálogo de muestra: no confirma
              stock, ajuste ni disponibilidad real de tallas.
            </p>
            <div className="advisor-cards">
              {result.products.map((product) => (
                <button
                  type="button"
                  className="advisor-card"
                  key={product.id}
                  onClick={() => onSelect(product, mutation.variables?.data.size ?? "any")}
                  aria-label={`Ver recomendación: ${product.name}`}
                >
                  <img
                    src={images[product.image]}
                    alt={product.name}
                    loading="lazy"
                    width={160}
                    height={190}
                  />
                  <span>
                    <small>
                      {product.brand} · {product.category}
                    </small>
                    <strong>{product.name}</strong>
                    <b>{formatPrice(product.price)}</b>
                    <span className="advisor-card-action">
                      Ver prenda y tallas <ArrowUpRight size={16} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
