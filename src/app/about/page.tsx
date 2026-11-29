import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "About Atelier",
};

export default function AboutPage() {
  return (
    <ContentPage eyebrow="The house" title="About Atelier">
      <section>
        <h2 className="heading-3">A considered wardrobe</h2>
        <p className="mt-3">
          Atelier makes fewer things, and makes them carefully. Coats cut to be
          worn for decades, tailoring that settles to the body, leather that
          softens with use. We design for the long view rather than the season.
        </p>
      </section>

      <section>
        <h2 className="heading-3">The workroom</h2>
        <p className="mt-3">
          Every collection begins in our workroom, where patterns are drafted,
          cloth is chosen and each piece is fitted before it is made.{" "}
          <Link href="/about/craftsmanship" className="link">
            Read about our craftsmanship
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="heading-3">From the journal</h2>
        <p className="mt-3">
          Stories from the bench, the studio and the people who make our pieces.{" "}
          <Link href="/journal" className="link">
            Visit the journal
          </Link>
          .
        </p>
      </section>
    </ContentPage>
  );
}
