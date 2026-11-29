import "server-only";

import { asc, desc, eq, ilike, isNotNull, or } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import {
  categories,
  collectionProducts,
  collections,
  productStock,
  products,
} from "@/lib/db/schema";

/*
 * Catalogue read path for the storefront. Queries run over neon-http and are
 * cached with `use cache` under the `catalog` tag; future write paths should
 * call `updateTag("catalog")` to invalidate.
 */

export type ImageAsset = {
  src: string;
  alt: string;
};

export type CurrencyCode = "EUR";

export type Product = {
  id: string;
  slug: string;
  name: string;
  /** Price in minor units (cents) to avoid floating-point rounding. */
  priceCents: number;
  currency: CurrencyCode;
  image: ImageAsset;
  /** Category name. */
  category: string;
  badge?: "New" | "Exclusive";
  /** False when stock is 0 or no stock row exists. */
  inStock: boolean;
};

export type Category = {
  id: string;
  name: string;
  href: string;
  image: ImageAsset;
};

export type CategoryDetail = {
  id: string;
  slug: string;
  name: string;
  /** Newest first. */
  products: Product[];
};

export type ProductDetail = Product & { description: string | null };

export type CollectionSummary = {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  image: ImageAsset;
};

export type CollectionDetail = CollectionSummary & {
  description: string | null;
  /** In curated `position` order, then by name. */
  products: Product[];
};

const badgeLabels = { new: "New", exclusive: "Exclusive" } as const;

const productColumns = {
  id: products.id,
  slug: products.slug,
  name: products.name,
  priceCents: products.priceCents,
  currency: products.currency,
  imageUrl: products.imageUrl,
  imageAlt: products.imageAlt,
  badge: products.badge,
  category: categories.name,
  quantity: productStock.quantity,
};

type ProductRow = {
  id: string;
  slug: string;
  name: string;
  priceCents: number;
  currency: CurrencyCode;
  imageUrl: string;
  imageAlt: string;
  badge: keyof typeof badgeLabels | null;
  category: string;
  quantity: number | null;
};

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    priceCents: row.priceCents,
    currency: row.currency,
    image: { src: row.imageUrl, alt: row.imageAlt },
    category: row.category,
    ...(row.badge ? { badge: badgeLabels[row.badge] } : {}),
    inStock: (row.quantity ?? 0) > 0,
  };
}

/** Latest products, newest first. */
export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const rows = await db
    .select(productColumns)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productStock, eq(productStock.productId, products.id))
    .orderBy(desc(products.createdAt), asc(products.id))
    .limit(limit);

  return rows.map(toProduct);
}

/** A category and its products (newest first) by URL slug, or null if no category has that slug. */
export async function getCategoryBySlug(slug: string): Promise<CategoryDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  // Both queries key on the slug, so they run in parallel.
  const [[category], productRows] = await Promise.all([
    db
      .select({ id: categories.id, slug: categories.slug, name: categories.name })
      .from(categories)
      .where(eq(categories.slug, slug))
      .limit(1),
    db
      .select(productColumns)
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .leftJoin(productStock, eq(productStock.productId, products.id))
      .where(eq(categories.slug, slug))
      .orderBy(desc(products.createdAt), asc(products.id)),
  ]);

  if (!category) return null;
  return { ...category, products: productRows.map(toProduct) };
}

/** A single product by URL slug, or null if no product has that slug. */
export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const [row] = await db
    .select({ ...productColumns, description: products.description })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productStock, eq(productStock.productId, products.id))
    .where(eq(products.slug, slug))
    .limit(1);

  return row ? { ...toProduct(row), description: row.description } : null;
}

/** Every product slug, for `generateStaticParams`. */
export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const rows = await db
    .select({ slug: products.slug })
    .from(products)
    .orderBy(asc(products.slug));

  return rows.map((row) => row.slug);
}

/** Categories that have a tile image, in display order. */
export async function getHomeCategories(limit = 4): Promise<Category[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const rows = await db
    .select({
      id: categories.id,
      slug: categories.slug,
      name: categories.name,
      imageUrl: categories.imageUrl,
      imageAlt: categories.imageAlt,
    })
    .from(categories)
    .where(isNotNull(categories.imageUrl))
    .orderBy(asc(categories.sortOrder), asc(categories.id))
    .limit(limit);

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    href: `/${row.slug}`,
    // image_url is non-null by the WHERE clause above.
    image: { src: row.imageUrl!, alt: row.imageAlt ?? "" },
  }));
}

const collectionColumns = {
  id: collections.id,
  slug: collections.slug,
  name: collections.name,
  eyebrow: collections.eyebrow,
  imageUrl: collections.imageUrl,
  imageAlt: collections.imageAlt,
};

type CollectionRow = {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  imageUrl: string;
  imageAlt: string;
};

function toCollectionSummary(row: CollectionRow): CollectionSummary {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    eyebrow: row.eyebrow,
    image: { src: row.imageUrl, alt: row.imageAlt },
  };
}

/** Featured collections, in display order. */
export async function getFeaturedCollections(limit = 2): Promise<CollectionSummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const rows = await db
    .select(collectionColumns)
    .from(collections)
    .where(eq(collections.featured, true))
    .orderBy(asc(collections.sortOrder), asc(collections.id))
    .limit(limit);

  return rows.map(toCollectionSummary);
}

/** A collection and its products by URL slug, or null if no collection has that slug. */
export async function getCollectionBySlug(slug: string): Promise<CollectionDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  // Both queries key on the slug, so they run in parallel.
  const [[collection], productRows] = await Promise.all([
    db
      .select({ ...collectionColumns, description: collections.description })
      .from(collections)
      .where(eq(collections.slug, slug))
      .limit(1),
    db
      .select(productColumns)
      .from(collectionProducts)
      .innerJoin(collections, eq(collectionProducts.collectionId, collections.id))
      .innerJoin(products, eq(collectionProducts.productId, products.id))
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .leftJoin(productStock, eq(productStock.productId, products.id))
      .where(eq(collections.slug, slug))
      .orderBy(asc(collectionProducts.position), asc(products.name), asc(products.id)),
  ]);

  if (!collection) return null;
  return {
    ...toCollectionSummary(collection),
    description: collection.description,
    products: productRows.map(toProduct),
  };
}

/** Every collection slug, for `generateStaticParams`. */
export async function getCollectionSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const rows = await db
    .select({ slug: collections.slug })
    .from(collections)
    .orderBy(asc(collections.slug));

  return rows.map((row) => row.slug);
}

/** Longest search query we act on; longer input is truncated. */
const SEARCH_QUERY_MAX_LENGTH = 100;

/**
 * Products whose name or description contains `query` (case-insensitive),
 * name matches first, then newest. Returns [] for a blank query.
 */
export async function searchProducts(query: string, limit = 48): Promise<Product[]> {
  // Normalize before the cache boundary: `use cache` keys on the arguments, so
  // raw input would create an entry per spelling (and per oversized query).
  const term = query.trim().slice(0, SEARCH_QUERY_MAX_LENGTH);
  if (!term) return [];
  return searchProductsCached(term, limit);
}

async function searchProductsCached(term: string, limit: number): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  // Escape LIKE wildcards so user input matches literally. Drizzle's `ilike`
  // emits a bare `ilike $n` with no ESCAPE clause, so Postgres's default
  // escape character (backslash) applies to the bound pattern.
  const pattern = `%${term.replace(/[\\%_]/g, "\\$&")}%`;
  const nameMatches = ilike(products.name, pattern);

  const rows = await db
    .select(productColumns)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productStock, eq(productStock.productId, products.id))
    .where(or(nameMatches, ilike(products.description, pattern)))
    .orderBy(desc(nameMatches), desc(products.createdAt), asc(products.id))
    .limit(limit);

  return rows.map(toProduct);
}

const priceFormatters = new Map<CurrencyCode, Intl.NumberFormat>();

/**
 * Formats a price in minor units: whole amounts drop the decimals
 * (89000 EUR → "€890"), others always show two (8950 EUR → "€89.50").
 */
export function formatPrice(priceCents: number, currency: CurrencyCode): string {
  let formatter = priceFormatters.get(currency);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-IE", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      trailingZeroDisplay: "stripIfInteger",
    });
    priceFormatters.set(currency, formatter);
  }
  return formatter.format(priceCents / 100);
}
