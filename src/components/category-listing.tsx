import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { getCategoryBySlug } from "@/lib/catalog";

/** Shared body of the top-level category pages (/women, /men, /bags, ...). */
export async function CategoryListing({ slug }: { slug: string }) {
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <div className="shell section-sm">
      <p className="eyebrow text-muted">Shop</p>
      <h1 className="mt-3">{category.name}</h1>

      {category.products.length > 0 ? (
        <ul className="product-grid mt-10 lg:mt-14">
          {category.products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 lg:mt-14">
          <p>No pieces in this category right now. Take a look at what has just landed.</p>
          <Link href="/new-in" className="link-nav mt-6 inline-block">
            Shop new arrivals
          </Link>
        </div>
      )}
    </div>
  );
}
