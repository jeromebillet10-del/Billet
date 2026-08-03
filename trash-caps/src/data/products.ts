import beige from "../assets/caps/beige.webp";
import sage from "../assets/caps/sage.webp";
import stone from "../assets/caps/stone.webp";
import lavender from "../assets/caps/lavender.webp";
import lavenderBack from "../assets/caps/lavender-back.webp";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  colorHex: string;
  accent: string;
  swatch: [string, string, string];
  description: string;
};

export const backImage = lavenderBack;

export function formatPrice(value: number): string {
  return `${value.toFixed(2).replace(".", ",")} €`;
}

export const products: Product[] = [
  {
    id: "summit-sand",
    name: "Summit Sand",
    tagline: "Le classique minéral",
    price: 24.99,
    image: beige,
    colorHex: "#ddc39d",
    accent: "#7c8a5c",
    swatch: ["#f6f1e7", "#ddc39d", "#a79f8e"],
    description:
      "Camaïeu sable et écru inspiré des sentiers calcaires. Le compagnon discret de vos ascensions à l'aube.",
  },
  {
    id: "alpine-sage",
    name: "Alpine Sage",
    tagline: "Fraîcheur de sous-bois",
    price: 24.99,
    image: sage,
    colorHex: "#b9c19f",
    accent: "#5c6944",
    swatch: ["#b9c19f", "#cfe4e0", "#a79bd4"],
    description:
      "Vert mousse et bleu glacier pour les longues sorties en forêt d'altitude. Respirabilité maximale.",
  },
  {
    id: "granite-grey",
    name: "Granite Grey",
    tagline: "Minéral, brut, technique",
    price: 24.99,
    image: stone,
    colorHex: "#a79f8e",
    accent: "#201d17",
    swatch: ["#e3e1da", "#9a9a94", "#201d17"],
    description:
      "Gris granite et touches d'encre — la version la plus technique, taillée pour les crêtes exposées.",
  },
  {
    id: "dusk-lavender",
    name: "Dusk Lavender",
    tagline: "Lumière de fin de journée",
    price: 24.99,
    image: lavender,
    colorHex: "#a79bd4",
    accent: "#b06e57",
    swatch: ["#a79bd4", "#cf8a72", "#f6f1e7"],
    description:
      "Lavande et terracotta, comme un coucher de soleil sur la chaîne. Notre édition la plus demandée.",
  },
];
