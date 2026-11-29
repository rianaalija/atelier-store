import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Client services",
};

export default function ClientServicesPage() {
  return (
    <ContentPage eyebrow="Client services" title="How may we help?">
      <section>
        <h2 className="heading-3">Contact us</h2>
        <p className="mt-3">
          Our client advisors can help with sizing, orders, gifting and private
          appointments. The details below are placeholders.
        </p>
        <dl className="mt-6 space-y-4">
          <div>
            <dt className="eyebrow text-muted">Email</dt>
            <dd className="mt-1">
              <a href="mailto:client.services@example.com" className="link">
                client.services@example.com
              </a>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">Telephone</dt>
            <dd className="mt-1">+00 0000 000 000 (placeholder)</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className="heading-3">Opening hours</h2>
        <p className="mt-3">
          Monday to Friday, 9am to 7pm. Saturday, 10am to 6pm. Closed on
          Sundays and public holidays. We aim to answer every email within one
          working day.
        </p>
      </section>

      <section>
        <h2 className="heading-3">More information</h2>
        <ul className="mt-4 space-y-3">
          <li>
            <Link href="/client-services/shipping" className="link-nav">
              Shipping
            </Link>
          </li>
          <li>
            <Link href="/client-services/returns" className="link-nav">
              Returns &amp; exchanges
            </Link>
          </li>
          <li>
            <Link href="/client-services/care" className="link-nav">
              Care &amp; repairs
            </Link>
          </li>
        </ul>
      </section>
    </ContentPage>
  );
}
