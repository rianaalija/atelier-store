import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Store locator",
};

const EXAMPLE_STORES = [
  {
    city: "Milan",
    name: "Atelier Milano",
    lines: ["Via Esempio 1", "20100 Milano", "Italy"],
  },
  {
    city: "Paris",
    name: "Atelier Paris",
    lines: ["1 Rue de l’Exemple", "75000 Paris", "France"],
  },
  {
    city: "London",
    name: "Atelier London",
    lines: ["1 Example Street", "London", "United Kingdom"],
  },
];

export default function StoresPage() {
  return (
    <ContentPage eyebrow="Store locator" title="Our boutiques">
      <section>
        <h2 className="heading-3">Visit us</h2>
        <p className="mt-3">
          Each boutique is a quiet room for trying on, fitting and collecting.
          The boutiques and addresses below are examples only.
        </p>
      </section>

      {EXAMPLE_STORES.map((store) => (
        <section key={store.city}>
          <p className="eyebrow text-muted">Example · {store.city}</p>
          <h2 className="heading-3 mt-2">{store.name}</h2>
          <address className="mt-3 not-italic">
            {store.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </section>
      ))}

      <section>
        <h2 className="heading-3">Private appointments</h2>
        <p className="mt-3">
          To arrange a private appointment,{" "}
          <Link href="/client-services" className="link">
            contact client services
          </Link>
          .
        </p>
      </section>
    </ContentPage>
  );
}
