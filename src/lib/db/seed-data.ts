/*
 * Seed catalogue (moved from src/lib/sample-data.ts). Names, copy and prices
 * are invented. Image URLs go through `unsplash()` so they match the single
 * query string allowed by next.config.ts `images.remotePatterns`.
 */
import type { ImageAsset } from "../catalog";
import { unsplash } from "../sample-data";

export type SeedCategory = {
  slug: string;
  name: string;
  /** Categories without an image get no home-page tile. */
  image: ImageAsset | null;
  sortOrder: number;
};

export type SeedProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  priceCents: number;
  badge: "new" | "exclusive" | null;
  image: ImageAsset;
  quantity: number;
};

export const seedCategories: SeedCategory[] = [
  {
    slug: "bags",
    name: "Bags",
    sortOrder: 10,
    image: unsplash(
      "1590874103328-eac38a683ce7",
      "Woven tan basket bag with a leather top handle",
    ),
  },
  {
    slug: "shoes",
    name: "Shoes",
    sortOrder: 20,
    image: unsplash(
      "1614252235316-8c857d38b5f4",
      "Polished brown leather derby shoe",
    ),
  },
  {
    slug: "jewellery",
    name: "Jewellery",
    sortOrder: 30,
    image: unsplash(
      "1602173574767-37ac01994b2a",
      "Gold chain bracelet draped over the pages of an open magazine",
    ),
  },
  {
    slug: "men",
    name: "Men",
    sortOrder: 40,
    image: unsplash(
      "1506634572416-48cdfe530110",
      "Man in a berry-red crewneck sweater and glasses against a dark grey backdrop",
    ),
  },
  { slug: "women", name: "Women", sortOrder: 50, image: null },
];

/** In display order: the seed staggers created_at so the first entry is newest. */
export const seedProducts: SeedProduct[] = [
  {
    slug: "patent-leather-ankle-boot",
    name: "Patent Leather Ankle Boot",
    priceCents: 89000,
    categorySlug: "shoes",
    badge: "new",
    quantity: 12,
    image: unsplash(
      "1621996659490-3275b4d0d951",
      "Nude patent leather ankle boot with a slim heel",
    ),
  },
  {
    slug: "structured-top-handle-bag",
    name: "Structured Top-Handle Bag",
    priceCents: 165000,
    categorySlug: "bags",
    badge: "exclusive",
    quantity: 4,
    image: unsplash(
      "1594223274512-ad4803739b7c",
      "Teal leather top-handle bag with a gold clasp",
    ),
  },
  {
    slug: "sculpted-gold-earrings",
    name: "Sculpted Gold Earrings",
    priceCents: 42000,
    categorySlug: "jewellery",
    badge: null,
    // Sold out on purpose, so the "Sold out" state is visible.
    quantity: 0,
    image: unsplash(
      "1617038220319-276d3cfab638",
      "Pair of sculpted gold hoop earrings resting on a white stone",
    ),
  },
  {
    slug: "selvedge-denim-jacket",
    name: "Selvedge Denim Jacket",
    priceCents: 58000,
    categorySlug: "men",
    badge: "new",
    quantity: 9,
    image: unsplash(
      "1611312449408-fcece27cdbb7",
      "Indigo denim jacket with a corduroy collar on a hanger against a black background",
    ),
  },
  {
    slug: "fringed-cotton-poncho",
    name: "Fringed Cotton Poncho",
    priceCents: 49500,
    categorySlug: "women",
    badge: null,
    quantity: 7,
    image: unsplash(
      "1434389677669-e08b4cac3105",
      "Cream open-knit cotton poncho with a fringed hem on a wooden hanger",
    ),
  },
  {
    slug: "satin-bomber-jacket",
    name: "Satin Bomber Jacket",
    priceCents: 72000,
    categorySlug: "women",
    badge: null,
    quantity: 5,
    image: unsplash(
      "1591047139829-d91aecb6caea",
      "Rust satin bomber jacket held up on a hanger",
    ),
  },
  {
    slug: "pleated-satin-trousers",
    name: "Pleated Satin Trousers",
    priceCents: 46000,
    categorySlug: "women",
    badge: "new",
    quantity: 10,
    image: unsplash(
      "1594633312681-425c7b97ccd1",
      "Model wearing high-waisted blush satin trousers with cuffed ankles",
    ),
  },
  {
    slug: "draped-silk-gown",
    name: "Draped Silk Gown",
    priceCents: 285000,
    categorySlug: "women",
    badge: null,
    quantity: 2,
    image: unsplash(
      "1612336307429-8a898d10e223",
      "Model in a red draped silk gown with a long train",
    ),
  },
];
