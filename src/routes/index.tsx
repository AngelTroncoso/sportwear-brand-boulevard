import { createFileRoute } from "@tanstack/react-router";
import { Trophy, Rocket, MessageCircle, DollarSign } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DORISPORT | Ropa deportiva de calidad" },
      {
        name: "description",
        content:
          "DORISPORT — Ropa deportiva de calidad para campeones. Nike, Adidas, Puma, Under Armour, New Balance, Fila. Contáctanos por WhatsApp.",
      },
      { property: "og:title", content: "DORISPORT | Ropa deportiva de calidad" },
      {
        property: "og:description",
        content: "Ropa deportiva de calidad para campeones. Las mejores marcas, los mejores precios.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const WA_URL = "https://wa.me/56986337614";

const brands = ["Nike", "Adidas", "Puma", "Under Armour", "New Balance", "Fila"];

const features = [
  {
    icon: Trophy,
    title: "Calidad garantizada",
    description: "Solo trabajamos con las mejores marcas deportivas del mercado.",
  },
  {
    icon: Rocket,
    title: "Entrega rápida",
    description: "Despacho a todo Chile de forma rápida y segura.",
  },
  {
    icon: MessageCircle,
    title: "Atención personalizada",
    description: "Te asesoramos para encontrar exactamente lo que necesitas.",
  },
  {
    icon: DollarSign,
    title: "Precios competitivos",
    description: "Los mejores precios sin sacrificar calidad.",
  },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans pt-16">
      {/* Hero */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #000000 0%, #0a1a0a 50%, #111827 100%)" }}
        aria-label="DORISPORT — Inicio"
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80"
          alt="Interior de gimnasio moderno con iluminación oscura y atmósfera atlética"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
          <div className="mb-2 text-green-400 text-xs font-bold tracking-widest uppercase">
            Ropa deportiva · Chile
          </div>
          <h1
            className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter leading-none mb-6"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.02em" }}
          >
            DORISPORT
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 font-medium mb-10 max-w-xl">
            Ropa deportiva de calidad para campeones
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-black font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-green-900/40"
            style={{ backgroundColor: "#25D366" }}
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Contáctanos por WhatsApp
          </a>
        </div>
        <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-bounce">
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Marcas */}
      <section className="py-20 px-4" style={{ background: "#0d0d0d" }} id="marcas" aria-label="Marcas que manejamos">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase mb-3 block">
            Nuestro catálogo
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-12 tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Marcas que manejamos
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {brands.map((brand) => (
              <div
                key={brand}
                className="border border-gray-800 rounded-xl px-6 py-5 font-black text-xl tracking-widest uppercase hover:border-green-500 hover:text-green-400 transition-colors cursor-default"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image strip — motivational */}
      <section className="relative h-64 md:h-[400px] overflow-hidden" aria-label="Entrena con lo mejor">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80"
          alt="Atleta entrenando con intensidad sobre fondo oscuro"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <p
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight text-center px-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Entrena con lo mejor
          </p>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="relative py-20 px-4 bg-black overflow-hidden" aria-label="Por qué elegirnos">
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
          alt="Persona entrenando en el gimnasio con equipamiento deportivo"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase mb-3 block">
            Nuestras ventajas
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-14 tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            ¿Por qué elegirnos?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-gray-950 border border-gray-800 rounded-2xl p-7 flex flex-col items-center text-center hover:border-green-700 transition-colors"
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5" style={{ backgroundColor: "#0d2010" }}>
                  <Icon size={28} className="text-green-400" />
                </div>
                <h3 className="font-bold text-lg mb-2 tracking-tight">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section
        className="py-24 px-4 text-center"
        style={{ background: "linear-gradient(135deg, #060e06 0%, #0d1a0d 100%)" }}
        aria-label="Contacto"
      >
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-5xl sm:text-6xl font-black mb-5 tracking-tight"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            ¿Listo para equiparte?
          </h2>
          <p className="text-gray-300 text-lg mb-10">
            Escríbenos ahora y te ayudamos a elegir tu equipamiento ideal.
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-black font-black text-xl transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-green-900/50"
            style={{ backgroundColor: "#25D366" }}
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Escribir por WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 text-center border-t border-gray-900" style={{ background: "#000" }}>
        <p
          className="text-3xl font-black tracking-tighter mb-2"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          DORISPORT
        </p>
        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} DORISPORT. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
