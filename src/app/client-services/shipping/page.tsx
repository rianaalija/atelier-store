import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Shipping",
};

export default function ShippingPage() {
  return (
    <ContentPage eyebrow="Client services" title="Shipping">
      <section>
        <h2 className="heading-3">Where we deliver</h2>
        <p className="mt-3">
          We currently deliver across Europe, with prices shown in euros. Every
          order is wrapped by hand in our workroom and sent with a tracked,
          signed-for service.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Delivery times</h2>
        <p className="mt-3">
          Delivery times and costs will be confirmed at checkout once ordering
          opens. Pieces made to order carry their own timings, shown on each
          product page.
        </p>
      </section>

      <section>
        <h2 className="heading-3">Questions about an order</h2>
        <p className="mt-3">
          Our client advisors are glad to help.{" "}
          <Link href="/client-services" className="link">
            Contact client services
          </Link>
          .
        </p>
      </section>
    </ContentPage>
  );
}
