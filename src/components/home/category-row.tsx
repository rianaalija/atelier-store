import Image from "next/image";
import Link from "next/link";
import { getHomeCategories } from "@/lib/catalog";

export async function CategoryRow() {
  const categories = await getHomeCategories();
  if (categories.length === 0) return null;

  return (
    <section aria-labelledby="categories-heading" className="shell section">
      <h2 id="categories-heading">Shop by category</h2>

      <ul className="mt-10 grid grid-cols-2 gap-x-1 gap-y-8 md:grid-cols-4 lg:mt-14 lg:gap-x-2">
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={category.href} className="group block">
              <div className="relative aspect-square overflow-hidden bg-surface">
                <Image
                  src={category.image.src}
                  alt={category.image.alt}
                  fill
                  sizes="(min-width: 105rem) 394px, (min-width: 48rem) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="eyebrow mt-4 group-hover:underline group-hover:underline-offset-4">
                {category.name}
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
