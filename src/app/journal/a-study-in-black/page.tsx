import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { campaignImage } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "A study in black",
};

export default function AStudyInBlackPage() {
  return (
    <ContentPage eyebrow="The Journal" title="A study in black">
      <div className="relative aspect-[4/5] bg-surface">
        <Image
          src={campaignImage.src}
          alt={campaignImage.alt}
          fill
          sizes="(min-width: 38rem) 608px, 100vw"
          className="object-cover object-top"
        />
      </div>

      <p className="text-lead text-muted">
        One coat, eleven metres of hand-gathered ruffle and three weeks at the
        bench. Inside the workroom where our signature outerwear is cut,
        pressed and finished by hand.
      </p>

      <section>
        <h2 className="heading-3">The cloth</h2>
        <p className="mt-3">
          It begins with a dense black wool, chosen because it holds a fold
          without stiffening. Lengths are laid out on the cutting table and
          rested overnight, so the cloth settles before the shears touch it.
        </p>
      </section>

      <section>
        <h2 className="heading-3">The ruffle</h2>
        <p className="mt-3">
          The ruffle is gathered by hand, a few centimetres at a time, then
          pressed and set along the collar and hem. It is the slowest part of
          the work, and the part that gives the coat its movement.
        </p>
      </section>

      <section>
        <h2 className="heading-3">The finish</h2>
        <p className="mt-3">
          A final fitting, a last press, and the coat is ready. Three weeks
          after the first cut, it leaves the workroom looking as though it
          took no effort at all.
        </p>
      </section>

      <p>
        <Link href="/journal" className="link-nav">
          Back to the journal
        </Link>
      </p>
    </ContentPage>
  );
}
