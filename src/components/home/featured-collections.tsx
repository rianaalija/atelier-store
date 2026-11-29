import Image from "next/image";
import Link from "next/link";
import { getFeaturedCollections } from "@/lib/catalog";

export async function FeaturedCollections() {
  const featuredCollections = await getFeaturedCollections();
  if (featuredCollections.length === 0) return null;

  return (
    <section aria-labelledby="collections-heading" className="section">
      <div className="shell">
        <p className="eyebrow text-muted">Collections</p>
        <h2 id="collections-heading" className="mt-3">
          The season&rsquo;s edits
        </h2>
      </div>

      <ul className="mx-auto mt-10 grid max-w-page gap-1 md:grid-cols-2 lg:mt-14 lg:gap-2">
        {featuredCollections.map((collection) => (
          <li key={collection.id}>
            <Link
              href={`/collections/${collection.slug}`}
              className="group relative isolate block aspect-[4/5] overflow-hidden bg-surface"
            >
              <Image
                src={collection.image.src}
                alt={collection.image.alt}
                fill
                sizes="(min-width: 105rem) 836px, (min-width: 48rem) 50vw, 100vw"
                className="-z-10 object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {/* Scrim: strong enough to keep 11px white type at AA over
                  the light ivory tailoring image. */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-black/85 via-black/60 via-50% to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-10">
                <p className="eyebrow">{collection.eyebrow}</p>
                <h3 className="heading-2 mt-2">{collection.name}</h3>
                <span className="eyebrow mt-5 inline-block underline decoration-1 underline-offset-[0.5em]">
                  Shop the edit
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
