import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProductBySlug, getProductSlugs } from "@/lib/catalog";

// Image column: 7/12 of the page canvas from lg, half from md, full width below.
const IMAGE_SIZES =
  "(min-width: 105rem) 940px, (min-width: 64rem) 58vw, (min-width: 48rem) 50vw, 100vw";

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    ...(product.description ? { description: product.description } : {}),
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  // Same precedence as the product card: Sold out outranks merchandising badges.
  const label = product.inStock ? product.badge : "Sold out";

  return (
    <div className="shell section-sm">
      <Link href="/" className="link-nav">
        Back to home
      </Link>

      <article className="mt-6 grid gap-8 md:grid-cols-2 md:gap-10 lg:mt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="media-frame">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            preload
            sizes={IMAGE_SIZES}
            className="object-cover"
          />
        </div>

        <div className="md:pt-4 lg:max-w-md lg:pt-10">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow text-muted">{product.category}</p>
            {label ? <span className="eyebrow hairline px-2 py-1">{label}</span> : null}
          </div>
          <h1 className="heading-2 mt-4">{product.name}</h1>
          <p className="mt-4 text-lead">{formatPrice(product.priceCents, product.currency)}</p>

          <div className="mt-8">
            {/* The cart doesn't exist yet, so the action is disabled in both states. */}
            <button
              type="button"
              disabled
              aria-describedby="add-to-bag-note"
              className="btn btn-primary btn-block"
            >
              {product.inStock ? "Add to bag" : "Sold out"}
            </button>
            <p id="add-to-bag-note" className="mt-3 text-caption text-muted">
              {product.inStock
                ? "Online ordering opens soon."
                : "This piece is sold out and can't be ordered."}
            </p>
          </div>

          {product.description ? (
            <section aria-labelledby="product-details-heading" className="mt-10 border-t border-border pt-8">
              <h2 id="product-details-heading" className="eyebrow">
                Details
              </h2>
              <p className="mt-3 max-w-prose">{product.description}</p>
            </section>
          ) : null}
        </div>
      </article>
    </div>
  );
}
