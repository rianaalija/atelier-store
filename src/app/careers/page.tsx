import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Careers",
};

export default function CareersPage() {
  return (
    <ContentPage eyebrow="The house" title="Careers">
      <section>
        <h2 className="heading-3">Working at Atelier</h2>
        <p className="mt-3">
          We are a small house of pattern cutters, makers, client advisors and
          editors who care about doing things properly.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Open roles</h2>
        <p className="mt-3">There are no open roles at the moment.</p>
      </section>

      <section>
        <h2 className="heading-3">Get in touch</h2>
        <p className="mt-3">
          We are always glad to hear from people who share our way of working.
          Write to{" "}
          <a href="mailto:careers@example.com" className="link">
            careers@example.com
          </a>
          .
        </p>
      </section>
    </ContentPage>
  );
}
