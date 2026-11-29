import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/product-card";
import { searchProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Search",
};

// Static shell: heading plus an empty, usable form. Only the part that reads
// `searchParams` (a runtime API) streams in behind the Suspense boundary.
export default function SearchPage(props: PageProps<"/search">) {
  return (
    <div className="shell section-sm">
      <p className="eyebrow text-muted">Shop</p>
      <h1 className="mt-3">Search</h1>

      <Suspense fallback={<SearchForm query="" />}>
        <SearchResults searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function SearchResults({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const { q } = await searchParams;
  const raw = Array.isArray(q) ? (q[0] ?? "") : (q ?? "");
  const query = raw.trim();
  const products = await searchProducts(query);

  return (
    <>
      <SearchForm query={raw} />

      {!query ? (
        <p className="mt-10 text-muted lg:mt-14">
          Search by piece, fabric or colour, for example &ldquo;silk&rdquo; or &ldquo;jacket&rdquo;.
        </p>
      ) : products.length > 0 ? (
        <>
          <p className="mt-10 text-muted lg:mt-14" aria-live="polite">
            {products.length} {products.length === 1 ? "piece" : "pieces"} for &ldquo;{query}&rdquo;
          </p>
          <ul className="product-grid mt-6">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="mt-10 lg:mt-14">
          <p aria-live="polite">
            No pieces match &ldquo;{query}&rdquo;. Try another word, or take a look at what has just
            landed.
          </p>
          <Link href="/new-in" className="link-nav mt-6 inline-block">
            Shop new arrivals
          </Link>
        </div>
      )}
    </>
  );
}

function SearchForm({ query }: { query: string }) {
  return (
    <Form action="/search" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor="search-query" className="eyebrow block">
          Search the collection
        </label>
        {/* key remounts the uncontrolled input when the query changes on
            client navigation (back/forward), so defaultValue stays in sync. */}
        <input
          key={query}
          id="search-query"
          name="q"
          type="search"
          defaultValue={query}
          autoComplete="off"
          enterKeyHint="search"
          className="mt-2 h-12 w-full appearance-none border border-border-strong bg-background px-4 text-body"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </Form>
  );
}
