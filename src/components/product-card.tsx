import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/catalog";

// Matches the product-grid columns: 4 from lg, 3 from md, 2 below.
const GRID_SIZES =
  "(min-width: 105rem) 394px, (min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw";

export function ProductCard({ product }: { product: Product }) {
  // Sold out outranks merchandising badges. The label sits inside the link,
  // so it is already part of the link's accessible name.
  const label = product.inStock ? product.badge : "Sold out";

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="media-frame">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={GRID_SIZES}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {label ? (
          <span className="eyebrow absolute top-3 left-3 bg-background px-2 py-1">
            {label}
          </span>
        ) : null}
      </div>
      <div className="mt-3 pr-2">
        <h3 className="font-sans text-body group-hover:underline group-hover:underline-offset-4">
          {product.name}
        </h3>
        <p className="mt-1 text-caption">
          {formatPrice(product.priceCents, product.currency)}
        </p>
      </div>
    </Link>
  );
}
