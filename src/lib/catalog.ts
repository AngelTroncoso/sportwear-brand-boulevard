export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  color: string;
  badge?: string;
}
export const products: Product[] = [
  {
    id: 1,
    name: "Polera Dri-FIT Essential",
    brand: "Nike",
    category: "Poleras",
    price: 24990,
    image: "tee",
    color: "Negro",
    badge: "BEST SELLER",
  },
  {
    id: 2,
    name: "Polerón Essentials Fleece",
    brand: "Adidas",
    category: "Polerones",
    price: 44990,
    oldPrice: 54990,
    image: "hoodie",
    color: "Gris",
    badge: "-18%",
  },
  {
    id: 3,
    name: "Pantalón de buzo Club",
    brand: "Nike",
    category: "Pantalones",
    price: 39990,
    image: "pants",
    color: "Negro",
  },
  {
    id: 4,
    name: "Short Training Essentials",
    brand: "Puma",
    category: "Shorts",
    price: 19990,
    image: "shorts",
    color: "Negro",
    badge: "NUEVO",
  },
  {
    id: 5,
    name: "Polera Training Performance",
    brand: "Adidas",
    category: "Poleras",
    price: 27990,
    image: "white-tee",
    color: "Blanco",
  },
  {
    id: 6,
    name: "Polerón Sportstyle",
    brand: "Under Armour",
    category: "Polerones",
    price: 49990,
    image: "black-hoodie",
    color: "Negro",
  },
];
export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}
export const formatPrice = (price: number) => "$" + new Intl.NumberFormat("es-CL").format(price);
export function filterProducts(category: string, brand: string, query: string, sale: boolean) {
  return products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!brand || p.brand === brand) &&
      (!sale || !!p.oldPrice) &&
      `${p.name} ${p.brand}`.toLocaleLowerCase("es").includes(query.toLocaleLowerCase("es")),
  );
}
export const cartTotal = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.product.price * item.quantity, 0);
export function addToCart(items: CartItem[], product: Product, size: string): CartItem[] {
  const existing = items.some((item) => item.product.id === product.id && item.size === size);
  return existing
    ? items.map((item) =>
        item.product.id === product.id && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    : [...items, { product, size, quantity: 1 }];
}
