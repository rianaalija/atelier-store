import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Craftsmanship",
};

export default function CraftsmanshipPage() {
  return (
    <ContentPage eyebrow="The house" title="Craftsmanship">
      <section>
        <h2 className="heading-3">Cloth first</h2>
        <p className="mt-3">
          A piece is only as good as what it is made from. We choose wools,
          silks and leathers for how they wear over years, not how they look on
          the first day.
        </p>
      </section>

      <section>
        <h2 className="heading-3">At the bench</h2>
        <p className="mt-3">
          Seams are pressed open by hand, linings are set so a coat moves with
          the body, and edges are finished so nothing frays or puckers. The
          work is slow, and deliberately so.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Made to last</h2>
        <p className="mt-3">
          We would rather mend than replace. Pieces are built so they can be
          relined, resoled and restored when the time comes.
        </p>
      </section>
    </ContentPage>
  );
}
