import "server-only";

import { asc, desc, eq, isNotNull } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { categories, productStock, products } from "@/lib/db/schema";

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

const badgeLabels = { new: "New", exclusive: "Exclusive" } as const;

/** Latest products, newest first. */
export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  const rows = await db
    .select({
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
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(productStock, eq(productStock.productId, products.id))
    .orderBy(desc(products.createdAt), asc(products.id))
    .limit(limit);

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    priceCents: row.priceCents,
    currency: row.currency,
    image: { src: row.imageUrl, alt: row.imageAlt },
    category: row.category,
    ...(row.badge ? { badge: badgeLabels[row.badge] } : {}),
    inStock: (row.quantity ?? 0) > 0,
  }));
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
