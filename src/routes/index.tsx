import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ProductAdvisor } from "@/components/product-advisor";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  addToCart,
  cartTotal,
  filterProducts,
  formatPrice,
  type CartItem,
  type Product,
} from "@/lib/catalog";
import logo from "@/assets/logo.asset.json";
import training from "@/assets/training.asset.json";
import tee from "@/assets/tee.asset.json";
import hoodie from "@/assets/hoodie.asset.json";
import pants from "@/assets/pants.asset.json";
import shorts from "@/assets/shorts.asset.json";
import whiteTee from "@/assets/white-tee.asset.json";
import blackHoodie from "@/assets/black-hoodie.asset.json";

const whatsappUrl = "https://wa.me/56989669236";

const images: Record<string, string> = {
  tee: tee.url,
  hoodie: hoodie.url,
  pants: pants.url,
  shorts: shorts.url,
  "white-tee": whiteTee.url,
  "black-hoodie": blackHoodie.url,
};
const categories = [
  { name: "Poleras", image: tee.url, sub: "Tu ritmo. Tu estilo." },
  { name: "Polerones", image: hoodie.url, sub: "Comodidad sin límites." },
  { name: "Pantalones", image: pants.url, sub: "Muévete a tu manera." },
  { name: "Shorts", image: shorts.url, sub: "Listos para la acción." },
];
interface ShopSearch {
  category?: string;
  brand?: string;
  q?: string;
  sale?: boolean;
  sort?: string;
}
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
    ...(typeof search["brand"] === "string" ? { brand: search["brand"] } : {}),
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(search["sale"] === true || search["sale"] === "true" ? { sale: true } : {}),
    ...(typeof search["sort"] === "string" ? { sort: search["sort"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "DORISPORT | Tu dosis de deporte" },
      {
        name: "description",
        content:
          "Encuentra tu próxima dosis de energía. Explora poleras, polerones, pantalones de buzo y shorts de Nike, Adidas, Puma y más en DORISPORT.",
      },
      { property: "og:title", content: "DORISPORT | Tu dosis de deporte" },
      {
        property: "og:description",
        content: "Las marcas que te mueven. Ropa deportiva para entrenar y vivir a tu ritmo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Store,
});

function Store() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [hydrated, setHydrated] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [size, setSize] = useState("M");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [info, setInfo] = useState("");
  const [added, setAdded] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  const updateSearch = (next: Partial<ShopSearch>) => {
    void navigate({
      to: "/",
      search: (prev) => ({ ...prev, ...next }),
      replace: true,
      resetScroll: false,
    });
  };
  const browse = (category = "", sale = false) => {
    updateSearch({ category, sale, q: "", brand: "" });
    setFavoritesOnly(false);
    setMenuOpen(false);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };
  let visible = filterProducts(
    search.category ?? "",
    search.brand ?? "",
    search.q ?? "",
    search.sale ?? false,
  ).filter((p) => !favoritesOnly || favorites.includes(p.id));
  if (search.sort === "low") visible = [...visible].sort((a, b) => a.price - b.price);
  if (search.sort === "high") visible = [...visible].sort((a, b) => b.price - a.price);
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const toggleFavorite = (id: number) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
    );
  const openProduct = (product: Product) => {
    setSelected(product);
    setSize("M");
    setAdded(false);
  };
  return (
    <div className="store">
      <div className="announcement">
        <Zap size={13} fill="currentColor" />
        <span>
          ACTIVA TU MEJOR VERSIÓN. <strong>ENCUENTRA TU DOSIS.</strong>
        </span>
        <ArrowUpRight size={14} />
      </div>
      <header className="site-header">
        <a href="#" aria-label="DORISPORT inicio" className="logo-link">
          <img src={logo.url} alt="DORISPORT" width="215" height="48" />
        </a>
        <nav aria-label="Navegación principal">
          <button className={!search.sale ? "nav-active" : ""} onClick={() => browse()}>
            Inicio
          </button>
          <button onClick={() => browse()}>
            Catálogo <ChevronDown size={13} />
          </button>
          <button
            onClick={() =>
              document.getElementById("marcas")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Marcas
          </button>
          <button className="sale-nav" onClick={() => browse("", true)}>
            Ofertas <span />
          </button>
        </nav>
        <div className="header-actions">
          <button aria-label="Buscar productos" onClick={() => setSearchOpen(!searchOpen)}>
            <Search size={21} />
          </button>
          <button
            className={favoritesOnly ? "favorite-active" : ""}
            aria-label="Ver favoritos"
            onClick={() => {
              setFavoritesOnly(!favoritesOnly);
              document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Heart size={21} />
            {favorites.length > 0 && <span className="tiny-count">{favorites.length}</span>}
          </button>
          <span className="header-divider" />
          <button
            aria-label={`Abrir carrito, ${count} artículos`}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={21} />
            <span className="cart-count">{count}</span>
          </button>
          <button
            className="mobile-menu"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {searchOpen && (
        <div className="search-bar">
          <Search size={20} />
          <input
            autoFocus
            aria-label="Buscar por producto o marca"
            placeholder="¿Cuál es tu próxima dosis? Busca un producto o marca…"
            value={search.q ?? ""}
            onChange={(e) => {
              updateSearch({ q: e.target.value });
              document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
            }}
          />
          <button aria-label="Cerrar búsqueda" onClick={() => setSearchOpen(false)}>
            <X size={20} />
          </button>
        </div>
      )}
      {menuOpen && (
        <div className="mobile-nav">
          {categories.map((c) => (
            <button key={c.name} onClick={() => browse(c.name)}>
              {c.name}
              <ArrowUpRight size={16} />
            </button>
          ))}
          <button onClick={() => browse("", true)}>
            Ofertas
            <ArrowUpRight size={16} />
          </button>
        </div>
      )}
      <main>
        <section className="hero" aria-label="Tu dosis de deporte">
          <img
            className="hero-image"
            src={training.url}
            alt="Atletas entrenando con ropa deportiva negra en una pista urbana"
            fetchPriority="high"
            width="1536"
            height="1024"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow">
              <span /> NO ES SOLO DEPORTE. ES TU ACTITUD.
            </div>
            <h1>
              TU DOSIS
              <br />
              DE <em>DEPORTE.</em>
            </h1>
            <p>
              Las marcas que te inspiran. El estilo que te define.
              <br />
              Equípate para ir más allá, todos los días.
            </p>
            <button className="button-primary" onClick={() => browse()}>
              EXPLORAR COLECCIÓN <ArrowUpRight size={20} />
            </button>
            <div className="hero-note">
              <span /> ENTRENAR. SUPERARTE. REPETIR.
            </div>
          </div>
          <div className="hero-bottom">
            <span>DISEÑADO PARA MOVERTE.</span>
            <button
              aria-label="Descubrir categorías"
              onClick={() =>
                document.getElementById("categorias")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              DESCUBRE TU ESTILO <ArrowDown size={15} />
            </button>
            <span>
              01 <i>/ 01</i>
            </span>
          </div>
          <div className="vertical-label">DORISPORT — SIN LÍMITES</div>
        </section>
        <section className="brand-strip" id="marcas" aria-label="Marcas disponibles">
          <span>
            LAS MARCAS
            <br />
            <strong>QUE TE MUEVEN.</strong>
          </span>
          <div className="brand-buttons">
            <button
              className="brand-nike"
              onClick={() => {
                browse();
                updateSearch({ brand: "Nike", category: "", sale: false });
              }}
            >
              NIKE
              <span className="nike-curve" />
            </button>
            <button
              className="brand-adidas"
              onClick={() => {
                browse();
                updateSearch({ brand: "Adidas", category: "", sale: false });
              }}
            >
              <span className="adidas-symbol">
                <i />
                <i />
                <i />
              </span>
              adidas
            </button>
            <button
              className="brand-puma"
              onClick={() => {
                browse();
                updateSearch({ brand: "Puma", category: "", sale: false });
              }}
            >
              PUMA<span>®</span>
            </button>
            <button
              className="brand-under"
              onClick={() => {
                browse();
                updateSearch({ brand: "Under Armour", category: "", sale: false });
              }}
            >
              UNDER
              <br />
              ARMOUR
            </button>
            <span className="more-brands">
              Y MÁS <Plus size={14} />
            </span>
          </div>
        </section>
        <section className="section categories-section" id="categorias">
          <div className="section-heading">
            <div>
              <span className="section-kicker">ELIGE TU PRÓXIMO MOVIMIENTO</span>
              <h2>
                UN ESTILO PARA CADA <em>DESAFÍO.</em>
              </h2>
            </div>
            <button className="text-link" onClick={() => browse()}>
              Ver todo <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="category-grid">
            {categories.map((c, i) => (
              <button className="category-card" key={c.name} onClick={() => browse(c.name)}>
                <span className="category-number">0{i + 1}</span>
                <img src={c.image} alt={c.name} loading="lazy" />
                <div className="category-caption">
                  <div>
                    <h3>{c.name}</h3>
                    <span>{c.sub}</span>
                  </div>
                  <span className="category-arrow">
                    <ArrowUpRight size={22} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
        <ProductAdvisor images={images} onSelect={(product, preferredSize) => {
          openProduct(product);
          if (preferredSize !== "any") setSize(preferredSize);
        }} />
        <section className="section catalog-section" id="catalogo">
          <div className="section-heading">
            <div>
              <span className="section-kicker">TU NUEVA ROTACIÓN EMPIEZA AQUÍ</span>
              <h2>
                {favoritesOnly ? "TUS" : search.sale ? "MÁS DEPORTE." : "LOS FAVORITOS."}{" "}
                <em>
                  {favoritesOnly ? "FAVORITOS." : search.sale ? "MENOS PRECIO." : "CERO EXCUSAS."}
                </em>
              </h2>
            </div>
            <span className="collection-label">
              <span /> SELECCIÓN DORISPORT
            </span>
          </div>
          <div className="catalog-toolbar">
            <div className="category-tabs">
              {["Todo", ...categories.map((c) => c.name)].map((c) => (
                <button
                  key={c}
                  className={
                    (search.category ?? "") === (c === "Todo" ? "" : c) ? "tab-active" : ""
                  }
                  onClick={() => updateSearch({ category: c === "Todo" ? "" : c })}
                >
                  {c}
                </button>
              ))}
            </div>
            <button className="filter-button" onClick={() => setFiltersOpen(!filtersOpen)}>
              <SlidersHorizontal size={16} /> Filtros
              {search.brand && <span className="filter-dot" />}
            </button>
          </div>
          {filtersOpen && (
            <div className="filter-panel">
              <div>
                <label>Marca</label>
                <Select
                  value={search.brand || "all"}
                  onValueChange={(v) => updateSearch({ brand: v === "all" ? "" : v })}
                >
                  <SelectTrigger aria-label="Filtrar por marca">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Todas las marcas", "Nike", "Adidas", "Puma", "Under Armour"].map((b, i) => (
                      <SelectItem key={b} value={i === 0 ? "all" : b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label>Ordenar</label>
                <Select
                  value={search.sort || "featured"}
                  onValueChange={(v) => updateSearch({ sort: v })}
                >
                  <SelectTrigger aria-label="Ordenar productos">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Destacados</SelectItem>
                    <SelectItem value="low">Precio: menor a mayor</SelectItem>
                    <SelectItem value="high">Precio: mayor a menor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <button
                className="text-link"
                onClick={() => {
                  updateSearch({ category: "", brand: "", q: "", sale: false, sort: "" });
                  setFavoritesOnly(false);
                }}
              >
                Limpiar filtros <X size={14} />
              </button>
            </div>
          )}
          {(search.q || search.brand || favoritesOnly || search.sale) && (
            <div className="results-summary">
              {visible.length} productos {search.brand && `· ${search.brand}`}{" "}
              {search.q && `· “${search.q}”`} {favoritesOnly && "· Favoritos"}
              <button
                onClick={() => {
                  updateSearch({ brand: "", q: "", sale: false });
                  setFavoritesOnly(false);
                }}
              >
                Mostrar todos <X size={12} />
              </button>
            </div>
          )}
          <div className="product-grid">
            {visible.slice(0, 4).map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <button
                    className="product-open"
                    aria-label={`Ver ${product.name}`}
                    onClick={() => openProduct(product)}
                  >
                    <img
                      src={images[product.image]}
                      alt={`${product.name} ${product.color}`}
                      loading="lazy"
                    />
                  </button>
                  {product.badge && (
                    <span className={`product-badge ${product.oldPrice ? "discount-badge" : ""}`}>
                      {product.badge}
                    </span>
                  )}
                  <button
                    className={`favorite-button ${favorites.includes(product.id) ? "favorite-active" : ""}`}
                    aria-label={`${favorites.includes(product.id) ? "Quitar" : "Guardar"} ${product.name} en favoritos`}
                    onClick={() => toggleFavorite(product.id)}
                  >
                    <Heart
                      size={18}
                      fill={favorites.includes(product.id) ? "currentColor" : "none"}
                    />
                  </button>
                  <button
                    className="quick-add"
                    aria-label={`Elegir talla de ${product.name}`}
                    onClick={() => openProduct(product)}
                  >
                    <Plus size={16} /> AGREGAR AL CARRITO
                  </button>
                </div>
                <div className="product-meta">
                  <span>{product.brand.toUpperCase()}</span>
                  <span>{product.color}</span>
                </div>
                <button className="product-title" onClick={() => openProduct(product)}>
                  {product.name}
                </button>
                <div className="product-price">
                  <strong>{formatPrice(product.price)}</strong>
                  {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
                  <span
                    className={`color-swatch ${product.color === "Gris" ? "swatch-gray" : product.color === "Blanco" ? "swatch-white" : ""}`}
                  />
                </div>
              </article>
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-state">
              <Search size={30} />
              <h3>
                {favoritesOnly ? "Todavía no tienes favoritos" : "No encontramos esa combinación"}
              </h3>
              <p>
                {favoritesOnly
                  ? "Toca el corazón de las prendas que te gusten."
                  : "Prueba otra marca, categoría o palabra."}
              </p>
              <button
                className="button-dark"
                onClick={() => {
                  browse();
                }}
              >
                Explorar productos <ArrowRight size={16} />
              </button>
            </div>
          )}
          <div className="catalog-bottom">
            <span>Catálogo de muestra · Precios referenciales en CLP</span>
            {visible.length > 4 && (
              <button className="button-outline" onClick={() => setInfo("coleccion")}>
                EXPLORAR TODA LA COLECCIÓN <ArrowUpRight size={17} />
              </button>
            )}
          </div>
        </section>
        <section className="movement-banner">
          <div className="movement-copy">
            <span className="section-kicker">LA MOTIVACIÓN SE LLEVA PUESTA.</span>
            <h2>
              NO BAJES
              <br />
              EL <em>RITMO.</em>
            </h2>
            <p>
              Del entrenamiento a la calle.
              <br />
              Tu próxima versión empieza con una decisión.
            </p>
            <button className="button-primary" onClick={() => browse("Polerones")}>
              ENCUENTRA TU ESTILO <ArrowUpRight size={19} />
            </button>
          </div>
          <div className="movement-image">
            <img src={training.url} alt="Entrenamiento urbano sin límites" loading="lazy" />
          </div>
          <span className="movement-outline">MOVE</span>
        </section>
        <div className="energy-strip">
          <span>TU DOSIS DE ENERGÍA</span>
          <Zap size={26} fill="currentColor" />
          <span>SUPERA TUS LÍMITES</span>
          <Zap size={26} fill="currentColor" />
          <span>VIVE EN MOVIMIENTO</span>
          <Zap size={26} fill="currentColor" />
        </div>
        <section className="benefits section">
          <div>
            <Truck size={28} />
            <span>
              <strong>TU DEPORTE, DONDE ESTÉS</strong>
              <small>Envíos por definir al activar la tienda.</small>
            </span>
          </div>
          <div>
            <ShieldCheck size={28} />
            <span>
              <strong>LAS MARCAS QUE CONOCES</strong>
              <small>Tu selección deportiva en un solo lugar.</small>
            </span>
          </div>
          <div>
            <ShoppingBag size={28} />
            <span>
              <strong>PRUEBA TU PRÓXIMO LOOK</strong>
              <small>Explora tallas y arma tu carrito de muestra.</small>
            </span>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <div>
            <img src={logo.url} alt="DORISPORT" width="215" />
            <p>
              Más que ropa. Tu dosis diaria de actitud.
              <br />
              Para quienes nunca dejan de moverse.
            </p>
          </div>
          <div className="footer-links">
            <strong>ENCUENTRA TU DOSIS</strong>
            {categories.map((c) => (
              <button key={c.name} onClick={() => browse(c.name)}>
                {c.name}
              </button>
            ))}
          </div>
          <div className="footer-links">
            <strong>TE ACOMPAÑAMOS</strong>
            <button onClick={() => setInfo("tallas")}>Guía de tallas</button>
            <button onClick={() => setInfo("envios")}>Envíos y cambios</button>
            <button onClick={() => setInfo("tienda")}>Sobre esta tienda</button>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Contacto por WhatsApp
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +56 9 8966 9236">
              +56 9 8966 9236
            </a>
          </div>
          <div className="footer-manifesto">
            MENOS EXCUSAS.
            <br />
            <em>MÁS DOSIS.</em>
            <ArrowUpRight size={34} />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 DORISPORT. Todos los derechos reservados.</span>
          <span>
            HECHO PARA MOVERTE. <Zap size={13} />
          </span>
        </div>
      </footer>
      {hydrated && (
        <span data-testid="shop-ready" className="sr-only">
          Tienda lista
        </span>
      )}
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="product-dialog">
          {selected && (
            <>
              <img className="detail-image" src={images[selected.image]} alt={selected.name} />
              <div className="detail-copy">
                <span className="section-kicker">{selected.brand.toUpperCase()}</span>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>
                  Comodidad para moverte a tu ritmo. Prenda e imagen ilustrativas del catálogo de
                  muestra.
                </DialogDescription>
                <strong className="detail-price">{formatPrice(selected.price)}</strong>
                <span className="detail-label">Color: {selected.color}</span>
                <div className="size-heading">
                  <span>ELIGE TU TALLA</span>
                  <button onClick={() => setInfo("tallas")}>Guía de tallas</button>
                </div>
                <div className="size-options">
                  {["S", "M", "L", "XL"].map((s) => (
                    <button
                      key={s}
                      className={s === size ? "size-active" : ""}
                      aria-pressed={s === size}
                      onClick={() => {
                        setSize(s);
                        setAdded(false);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button
                  className="button-primary"
                  onClick={() => {
                    setCart((prev) => addToCart(prev, selected, size));
                    setAdded(true);
                  }}
                >
                  {added ? (
                    <>
                      <Check size={18} /> AGREGADO AL CARRITO
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} /> AGREGAR AL CARRITO
                    </>
                  )}
                </button>
                {added && (
                  <button
                    className="text-link"
                    onClick={() => {
                      setSelected(null);
                      setCartOpen(true);
                    }}
                  >
                    Ver mi carrito <ArrowRight size={16} />
                  </button>
                )}
                <small>Precio referencial · Sin cobros reales</small>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={cartOpen} onOpenChange={setCartOpen}>
        <DialogContent className="cart-dialog">
          <DialogTitle>
            Tu dosis de deporte <ShoppingBag size={22} />
          </DialogTitle>
          <DialogDescription>
            Carrito de muestra · {count} artículos. No se realizan cobros ni pedidos.
          </DialogDescription>
          {cart.length ? (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={`${item.product.id}-${item.size}`}>
                    <img src={images[item.product.image]} alt={item.product.name} />
                    <div>
                      <strong>{item.product.name}</strong>
                      <span>
                        {item.product.brand} · Talla {item.size}
                      </span>
                      <b>{formatPrice(item.product.price)}</b>
                      <div className="quantity">
                        <button
                          aria-label={`Restar ${item.product.name} talla ${item.size}`}
                          onClick={() =>
                            setCart((prev) =>
                              prev
                                .map((p) =>
                                  p.product.id === item.product.id && p.size === item.size
                                    ? { ...p, quantity: p.quantity - 1 }
                                    : p,
                                )
                                .filter((p) => p.quantity > 0),
                            )
                          }
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          aria-label={`Sumar ${item.product.name} talla ${item.size}`}
                          onClick={() =>
                            setCart((prev) => addToCart(prev, item.product, item.size))
                          }
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                    <button
                      aria-label={`Eliminar ${item.product.name} talla ${item.size}`}
                      onClick={() =>
                        setCart((prev) =>
                          prev.filter(
                            (p) => !(p.product.id === item.product.id && p.size === item.size),
                          ),
                        )
                      }
                    >
                      <X size={17} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-total">
                <span>Total referencial</span>
                <strong>{formatPrice(cartTotal(cart))}</strong>
              </div>
              <div className="demo-notice">
                <ShieldCheck size={19} />
                <p>
                  Estás probando DORISPORT. El pago en línea se habilitará cuando la tienda esté
                  lista para vender.
                </p>
              </div>
              <button className="button-dark" onClick={() => setCartOpen(false)}>
                SEGUIR EXPLORANDO <ArrowRight size={17} />
              </button>
            </>
          ) : (
            <div className="empty-state">
              <ShoppingBag size={40} />
              <h3>Tu carrito espera su primera dosis.</h3>
              <p>Elige una prenda y selecciona tu talla.</p>
              <button
                className="button-primary"
                onClick={() => {
                  setCartOpen(false);
                  browse();
                }}
              >
                EXPLORAR PRODUCTOS <ArrowRight size={17} />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={!!info}
        onOpenChange={(open) => {
          if (!open) setInfo("");
        }}
      >
        <DialogContent className="info-dialog">
          <DialogTitle>
            {info === "tallas"
              ? "Guía de tallas referencial"
              : info === "envios"
                ? "Envíos y cambios"
                : info === "coleccion"
                  ? "Toda la colección"
                  : "Bienvenido a DORISPORT"}
          </DialogTitle>
          <DialogDescription>
            {info === "tallas"
              ? "Medidas de pecho orientativas en centímetros. Cada marca puede tener un ajuste distinto; confirma las medidas reales antes de comprar."
              : info === "envios"
                ? "Esta versión es una tienda de muestra. Las zonas de envío, plazos, costos y condiciones de cambio se definirán antes de activar las ventas."
                : info === "coleccion"
                  ? "Explora las seis prendas de nuestra selección de muestra."
                  : "DORISPORT reúne estilo deportivo y actitud. Actualmente puedes explorar prendas ilustrativas, guardar favoritos y probar el carrito sin realizar compras."}
          </DialogDescription>
          {info === "tallas" && (
            <table className="size-table">
              <thead>
                <tr>
                  <th>Talla</th>
                  <th>Pecho (cm)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["S", "88–96"],
                  ["M", "96–104"],
                  ["L", "104–112"],
                  ["XL", "112–120"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {info === "coleccion" && (
            <div className="collection-list">
              {filterProducts("", "", "", false).map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setInfo("");
                    openProduct(p);
                  }}
                >
                  <img src={images[p.image]} alt={p.name} />
                  <span>
                    <small>{p.brand}</small>
                    <strong>{p.name}</strong>
                    <b>{formatPrice(p.price)}</b>
                  </span>
                  <ArrowUpRight size={18} />
                </button>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
