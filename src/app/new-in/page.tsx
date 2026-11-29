import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getNewArrivals } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "New Arrivals",
};

export default async function NewInPage() {
  const products = await getNewArrivals(24);

  return (
    <div className="shell section-sm">
      <p className="eyebrow text-muted">Just in</p>
      <h1 className="mt-3">New arrivals</h1>

      {products.length > 0 ? (
        <ul className="product-grid mt-10 lg:mt-14">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 lg:mt-14">
          <p>No new pieces right now. New arrivals will appear here as they land.</p>
          <Link href="/" className="link-nav mt-6 inline-block">
            Back to home
          </Link>
        </div>
      )}
    </div>
  );
}
