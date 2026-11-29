import type { Metadata } from "next";
import Link from "next/link";
import { primaryNav } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Your bag",
};

export default function BagPage() {
  const categories = primaryNav.filter((item) => item.href !== "/new-in");

  return (
    <div className="shell section-sm">
      <p className="eyebrow text-muted">Shopping bag</p>
      <h1 className="mt-3">Your bag</h1>
      <p className="mt-6 text-lead text-muted">Your bag is empty.</p>

      <div className="mt-10">
        <Link href="/new-in" className="btn btn-primary">
          Shop new arrivals
        </Link>
      </div>

      <nav aria-label="Shop by category" className="mt-12">
        <h2 className="eyebrow">Or browse by category</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {categories.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="link-nav">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
