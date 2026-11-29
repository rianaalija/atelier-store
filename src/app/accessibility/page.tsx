import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Accessibility",
};

export default function AccessibilityPage() {
  return (
    <ContentPage eyebrow="Legal" title="Accessibility">
      <section>
        <h2 className="heading-3">This statement is being finalised</h2>
        <p className="mt-3">
          We intend to follow the Web Content Accessibility Guidelines (WCAG)
          2.2 at level AA. A full accessibility statement will be published
          here before ordering opens.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Tell us about a barrier</h2>
        <p className="mt-3">
          If something on this site is difficult to use,{" "}
          <Link href="/client-services" className="link">
            contact client services
          </Link>{" "}
          and let us know.
        </p>
      </section>
    </ContentPage>
  );
}
