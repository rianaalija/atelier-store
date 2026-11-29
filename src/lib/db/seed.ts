/*
 * Idempotent catalogue seed: `npm run db:seed`. Safe to re-run; rows are
 * upserted by slug (categories, products, collections) and product_id (stock);
 * each seeded collection's product membership is replaced on every run.
 *
 * neon-http has no interactive transactions, so upserts run sequentially.
 */
import { loadEnvConfig } from "@next/env";
import { eq } from "drizzle-orm";

// Must run before ./index is imported: it throws without DATABASE_URL, and
// static imports are hoisted, so ./index and ./schema are loaded dynamically.
loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");

async function main() {
  const { db } = await import("./index");
  const { categories, collectionProducts, collections, productStock, products } =
    await import("./schema");
  const { seedCategories, seedCollections, seedProducts } = await import("./seed-data");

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
  const productIds = new Map<string, string>();
  for (const [i, product] of seedProducts.entries()) {
    const categoryId = categoryIds.get(product.categorySlug);
    if (!categoryId) {
      throw new Error(`Unknown category "${product.categorySlug}" for ${product.slug}`);
    }
    const values = {
      slug: product.slug,
      name: product.name,
      description: product.description,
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
    productIds.set(product.slug, row.id);

    await db
      .insert(productStock)
      .values({ productId: row.id, quantity: product.quantity })
      .onConflictDoUpdate({
        target: productStock.productId,
        set: { quantity: product.quantity },
      });
  }

  for (const collection of seedCollections) {
    const values = {
      slug: collection.slug,
      name: collection.name,
      eyebrow: collection.eyebrow,
      description: collection.description,
      imageUrl: collection.image.src,
      imageAlt: collection.image.alt,
      sortOrder: collection.sortOrder,
      featured: collection.featured,
    };
    const [row] = await db
      .insert(collections)
      .values(values)
      .onConflictDoUpdate({ target: collections.slug, set: values })
      .returning({ id: collections.id });

    const members = collection.productSlugs.map((slug, position) => {
      const productId = productIds.get(slug);
      if (!productId) {
        throw new Error(`Unknown product "${slug}" in collection ${collection.slug}`);
      }
      return { collectionId: row.id, productId, position };
    });

    // Replace the membership wholesale so removed products drop out on re-run.
    // db.batch runs both statements in one non-interactive transaction.
    await db.batch([
      db.delete(collectionProducts).where(eq(collectionProducts.collectionId, row.id)),
      db.insert(collectionProducts).values(members),
    ]);
  }

  console.log(
    `Seeded ${seedCategories.length} categories, ${seedProducts.length} products and stock rows, ${seedCollections.length} collections.`,
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
