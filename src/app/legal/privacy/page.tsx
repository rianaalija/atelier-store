import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Privacy policy",
};

export default function PrivacyPage() {
  return (
    <ContentPage eyebrow="Legal" title="Privacy policy">
      <section>
        <h2 className="heading-3">This policy is being finalised</h2>
        <p className="mt-3">
          Our privacy policy will be published here before ordering opens.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Questions</h2>
        <p className="mt-3">
          In the meantime, please{" "}
          <Link href="/client-services" className="link">
            contact client services
          </Link>
          .
        </p>
      </section>
    </ContentPage>
  );
}
