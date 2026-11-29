import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { getCollectionBySlug, getCollectionSlugs } from "@/lib/catalog";

// Same split as the home Campaign: half the page canvas from lg, full width below.
const IMAGE_SIZES = "(min-width: 105rem) 840px, (min-width: 64rem) 50vw, 100vw";

export async function generateStaticParams() {
  const slugs = await getCollectionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection) return {};

  return {
    title: collection.name,
    ...(collection.description ? { description: collection.description } : {}),
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection) notFound();

  return (
    <>
      <section aria-labelledby="collection-heading" className="bg-surface">
        <div className="mx-auto grid max-w-page lg:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-[3/2] lg:aspect-auto lg:min-h-[36rem]">
            <Image
              src={collection.image.src}
              alt={collection.image.alt}
              fill
              preload
              sizes={IMAGE_SIZES}
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-center px-gutter py-section lg:px-16 xl:px-24">
            <p className="eyebrow text-muted">{collection.eyebrow}</p>
            <h1 id="collection-heading" className="mt-4 max-w-md">
              {collection.name}
            </h1>
            {collection.description ? (
              <p className="mt-6 max-w-prose text-lead text-muted">{collection.description}</p>
            ) : null}
          </div>
        </div>
      </section>

      <div className="shell section-sm">
        {collection.products.length > 0 ? (
          <ul className="product-grid">
            {collection.products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <div>
            <p>There are no pieces in this collection right now.</p>
            <Link href="/new-in" className="link-nav mt-6 inline-block">
              Browse new arrivals
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
