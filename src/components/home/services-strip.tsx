import Link from "next/link";

const services = [
  {
    title: "Complimentary shipping",
    body: "Every order travels in our signature packaging, tracked and insured.",
    link: { label: "Shipping details", href: "/client-services/shipping" },
  },
  {
    title: "Returns within 30 days",
    body: "Changed your mind? Send it back free of charge from your account.",
    link: { label: "How returns work", href: "/client-services/returns" },
  },
  {
    title: "Care & repairs",
    body: "Our ateliers restore leather goods and re-finish shoes for life.",
    link: { label: "Book a repair", href: "/client-services/care" },
  },
];

export function ServicesStrip() {
  return (
    <section aria-labelledby="services-heading" className="border-t border-border">
      <div className="shell section-sm">
        <h2 id="services-heading" className="sr-only">
          Client services
        </h2>
        <ul className="grid gap-10 text-center md:grid-cols-3">
          {services.map((service) => (
            <li key={service.title}>
              <h3 className="eyebrow">{service.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-muted">{service.body}</p>
              <Link
                href={service.link.href}
                className="link mt-3 inline-block text-caption"
              >
                {service.link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
