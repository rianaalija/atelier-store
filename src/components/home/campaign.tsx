import Image from "next/image";
import Link from "next/link";
import { campaignImage } from "@/lib/sample-data";

export function Campaign() {
  return (
    <section aria-labelledby="campaign-heading" className="bg-surface">
      <div className="mx-auto grid max-w-page lg:grid-cols-2">
        <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[46rem]">
          <Image
            src={campaignImage.src}
            alt={campaignImage.alt}
            fill
            sizes="(min-width: 105rem) 840px, (min-width: 64rem) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="flex flex-col justify-center px-gutter py-section lg:px-16 xl:px-24">
          <p className="eyebrow text-accent">The Journal</p>
          <h2 id="campaign-heading" className="heading-1 mt-4 max-w-md">
            A study in black
          </h2>
          <p className="mt-6 max-w-prose text-lead text-muted">
            One coat, eleven metres of hand-gathered ruffle and three weeks at
            the bench. Inside the workroom where our signature outerwear is
            cut, pressed and finished by hand.
          </p>
          <div className="mt-10">
            <Link
              href="/journal/a-study-in-black"
              className="btn btn-secondary"
            >
              Read the story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
