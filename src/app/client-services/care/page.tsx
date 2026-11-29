import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Care & repairs",
};

export default function CarePage() {
  return (
    <ContentPage eyebrow="Client services" title="Care & repairs">
      <section>
        <h2 className="heading-3">Caring for your pieces</h2>
        <p className="mt-3">
          Each piece carries its own care label. As a rule, let wool and silk
          rest between wears, store leather away from direct light, and keep
          jewellery in its pouch, apart from other pieces.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Repairs</h2>
        <p className="mt-3">
          A well-made piece deserves a long life. Our repair service is being
          prepared; until it opens, our advisors can recommend how best to look
          after a piece in need of attention.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Book a repair</h2>
        <p className="mt-3">
          <Link href="/client-services" className="link">
            Contact client services
          </Link>{" "}
          with a description and a photograph of the piece.
        </p>
      </section>
    </ContentPage>
  );
}
