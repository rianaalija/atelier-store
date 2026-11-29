import Link from "next/link";
import { footerNav } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="shell section-sm grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="heading-3">The Atelier Letter</h2>
          <p className="mt-3 max-w-prose text-muted">
            New collections, journal stories and private appointments, once
            a month.
          </p>
          {/* TODO: wire to the newsletter provider (server action). There is
              deliberately no submit handler yet, so nothing claims success. */}
          <form className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label htmlFor="newsletter-email" className="eyebrow block">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 h-12 w-full border border-border-strong bg-background px-4 text-body"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Subscribe
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {footerNav.map((group) => (
            <div key={group.heading}>
              <h2 className="eyebrow">{group.heading}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-muted">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="shell">
        <div className="flex flex-col gap-2 border-t border-border py-6 text-caption text-muted sm:flex-row sm:justify-between">
          <p>&copy; 2026 Atelier. All rights reserved.</p>
          <p>Prices include VAT. Shipping to Europe in EUR.</p>
        </div>
      </div>
    </footer>
  );
}
