import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Returns & exchanges",
};

export default function ReturnsPage() {
  return (
    <ContentPage eyebrow="Client services" title="Returns & exchanges">
      <section>
        <h2 className="heading-3">Changing your mind</h2>
        <p className="mt-3">
          If a piece is not quite right, we would like to make it so. Our full
          returns and exchanges terms are being finalised and will be published
          here before ordering opens.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Exchanges and sizing</h2>
        <p className="mt-3">
          Unsure of a size before you order? A client advisor can talk you
          through the cut and fit of any piece.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Need help with a return?</h2>
        <p className="mt-3">
          <Link href="/client-services" className="link">
            Contact client services
          </Link>{" "}
          and we will guide you through it.
        </p>
      </section>
    </ContentPage>
  );
}
