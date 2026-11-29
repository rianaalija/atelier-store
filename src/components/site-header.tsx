import Link from "next/link";
import { primaryNav, secondaryNav } from "@/lib/navigation";
import { AccountIcon, BagIcon, SearchIcon } from "./icons";
import { MobileMenu } from "./mobile-menu";

const iconLink = "inline-flex size-11 items-center justify-center";

/**
 * Two rows from lg: utilities + centred wordmark, then the category nav.
 * Below lg a single row, with the categories in <MobileMenu>.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="shell grid h-14 grid-cols-[1fr_auto_1fr] items-center lg:h-16">
        <div className="flex items-center">
          <MobileMenu primary={primaryNav} secondary={secondaryNav} />
          <Link href="/search" className={`${iconLink} max-lg:hidden`}>
            <SearchIcon />
            <span className="sr-only">Search</span>
          </Link>
        </div>

        <Link
          href="/"
          className="font-serif text-heading-sm uppercase leading-none tracking-[0.22em] lg:text-heading-md"
        >
          Atelier
        </Link>

        <div className="flex items-center justify-end">
          <Link href="/search" className={`${iconLink} lg:hidden`}>
            <SearchIcon />
            <span className="sr-only">Search</span>
          </Link>
          <Link href="/account" className={`${iconLink} max-lg:hidden`}>
            <AccountIcon />
            <span className="sr-only">Account</span>
          </Link>
          <Link href="/bag" className={iconLink}>
            <BagIcon />
            <span className="sr-only">Shopping bag</span>
          </Link>
        </div>
      </div>

      <nav aria-label="Primary" className="max-lg:hidden">
        <ul className="shell flex h-11 items-center justify-center gap-10">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="link-nav">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
