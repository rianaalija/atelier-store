import Image from "next/image";
import Link from "next/link";
import { heroImage } from "@/lib/sample-data";

/* Fills the viewport under the sticky header (56px, 109px from lg),
   clamped so it never gets absurdly short or tall. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex h-[calc(100svh-3.5rem)] max-h-[56rem] min-h-[32rem] items-end overflow-hidden lg:h-[calc(100svh-6.8rem)]"
    >
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        preload
        sizes="100vw"
        className="-z-10 bg-surface object-cover object-[30%_50%]"
      />
      {/* Scrim: keeps white type at AA over the bright sky and stone. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/50 via-45% to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 max-md:hidden bg-linear-to-l from-black/45 via-black/10 to-transparent"
      />

      <div className="shell pb-12 text-white lg:pb-20">
        {/* From md the copy sits right, over open sky, clear of the figure. */}
        <div className="md:ml-auto md:max-w-md">
          <p className="eyebrow">Autumn–Winter 2026</p>
          <h1 id="hero-heading" className="heading-display mt-4">
            Weightless
          </h1>
          <p className="mt-4 text-lead">
            Sheer layers, sculpted tailoring and coats cut to move. The new
            collection has arrived.
          </p>
          <Link
            href="/collections/autumn-winter-2026"
            className="btn btn-inverse mt-8"
          >
            Discover the collection
          </Link>
        </div>
      </div>
    </section>
  );
}
