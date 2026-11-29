/*
 * Idempotent catalogue seed: `npm run db:seed`. Safe to re-run; rows are
 * upserted by slug (categories, products) and product_id (stock).
 *
 * neon-http has no interactive transactions, so upserts run sequentially.
 */
import { loadEnvConfig } from "@next/env";

// Must run before ./index is imported: it throws without DATABASE_URL, and
// static imports are hoisted, so ./index and ./schema are loaded dynamically.
loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");

async function main() {
  const { db } = await import("./index");
  const { categories, productStock, products } = await import("./schema");
  const { seedCategories, seedProducts } = await import("./seed-data");

  const categoryIds = new Map<string, string>();
  for (const category of seedCategories) {
    const values = {
      slug: category.slug,
      name: category.name,
      imageUrl: category.image?.src ?? null,
      imageAlt: category.image?.alt ?? null,
      sortOrder: category.sortOrder,
    };
    const [row] = await db
      .insert(categories)
      .values(values)
      .onConflictDoUpdate({ target: categories.slug, set: values })
      .returning({ id: categories.id });
    categoryIds.set(category.slug, row.id);
  }

  // Newest first: stagger created_at one minute apart from a fixed base so
  // `created_at desc` reproduces seed order and re-runs stay stable.
  const base = Date.UTC(2026, 0, 1);
  for (const [i, product] of seedProducts.entries()) {
    const categoryId = categoryIds.get(product.categorySlug);
    if (!categoryId) {
      throw new Error(`Unknown category "${product.categorySlug}" for ${product.slug}`);
    }
    const values = {
      slug: product.slug,
      name: product.name,
      categoryId,
      priceCents: product.priceCents,
      currency: "EUR" as const,
      imageUrl: product.image.src,
      imageAlt: product.image.alt,
      badge: product.badge,
      createdAt: new Date(base - i * 60_000),
    };
    const [row] = await db
      .insert(products)
      .values(values)
      .onConflictDoUpdate({ target: products.slug, set: values })
      .returning({ id: products.id });

    await db
      .insert(productStock)
      .values({ productId: row.id, quantity: product.quantity })
      .onConflictDoUpdate({
        target: productStock.productId,
        set: { quantity: product.quantity },
      });
  }

  console.log(
    `Seeded ${seedCategories.length} categories, ${seedProducts.length} products and stock rows.`,
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
