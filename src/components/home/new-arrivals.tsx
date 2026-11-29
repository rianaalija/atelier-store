import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getNewArrivals } from "@/lib/catalog";

export async function NewArrivals() {
  const products = await getNewArrivals();
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="new-arrivals-heading" className="shell pb-section">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-muted">Just in</p>
          <h2 id="new-arrivals-heading" className="mt-3">
            New arrivals
          </h2>
        </div>
        <Link href="/new-in" className="link-nav shrink-0 pb-1">
          View all
        </Link>
      </div>

      <ul className="product-grid mt-10 lg:mt-14">
        {products.map((product, index) => (
          // 8 items fill 2 and 4 columns; on the 3-column tablet grid show 6
          // so the last row isn't left with orphans.
          <li key={product.id} className={index >= 6 ? "md:max-lg:hidden" : undefined}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
