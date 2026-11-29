// Design-system specimen: tokens and primitives from globals.css.

const colors = [
  { name: "background", className: "bg-background" },
  { name: "foreground", className: "bg-foreground" },
  { name: "surface", className: "bg-surface" },
  { name: "surface-strong", className: "bg-surface-strong" },
  { name: "muted", className: "bg-muted" },
  { name: "border", className: "bg-border" },
  { name: "accent", className: "bg-accent" },
  { name: "danger", className: "bg-danger" },
  { name: "success", className: "bg-success" },
];

const tiles = Array.from({ length: 8 }, (_, i) => i + 1);

export default function DesignSystemPage() {
  return (
    <div>
      <section className="shell section-lg">
        <p className="eyebrow text-muted">Design system</p>
        <h1 className="heading-display mt-4 max-w-4xl">
          Quiet type, square edges, room to breathe
        </h1>
        <p className="mt-6 max-w-prose text-lead text-muted">
          A specimen of the Atelier tokens and primitives: type scale, colour,
          buttons, links, borders and the responsive product grid.
        </p>
      </section>

      <hr className="divider" />

      <section className="shell section">
        <p className="eyebrow text-muted">Type scale</p>
        <div className="mt-8 space-y-6">
          <p className="heading-1">Heading 1, serif</p>
          <p className="heading-2">Heading 2, serif</p>
          <p className="heading-3">Heading 3, serif</p>
          <p className="eyebrow">Eyebrow / label, sans uppercase</p>
          <p className="text-lead max-w-prose">
            Lead text sets up a section in a calm, readable measure.
          </p>
          <p className="max-w-prose">
            Body text is a 14px grotesque with open leading. It carries
            descriptions, care notes and every functional message.
          </p>
          <p className="text-caption text-muted">Caption and small print</p>
        </div>
      </section>

      <hr className="divider" />

      <section className="shell section">
        <p className="eyebrow text-muted">Colour</p>
        <ul className="mt-8 grid grid-cols-3 gap-4 md:grid-cols-5 lg:grid-cols-9">
          {colors.map((c) => (
            <li key={c.name}>
              <div className={`${c.className} hairline aspect-square`} />
              <p className="mt-2 text-caption">{c.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <hr className="divider" />

      <section className="shell section">
        <p className="eyebrow text-muted">Buttons</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button type="button" className="btn btn-primary">
            Add to bag
          </button>
          <button type="button" className="btn btn-secondary">
            Save for later
          </button>
          <button type="button" className="btn btn-ghost">
            View details
          </button>
          <button type="button" className="btn btn-primary" disabled>
            Sold out
          </button>
          <button type="button" className="btn btn-secondary btn-sm">
            Small
          </button>
          <button type="button" className="btn btn-primary btn-lg">
            Large
          </button>
        </div>
        <div className="mt-8 max-w-sm">
          <button type="button" className="btn btn-primary btn-block">
            Full-width checkout
          </button>
        </div>
        <div className="mt-8 bg-foreground p-8">
          <button type="button" className="btn btn-inverse">
            On imagery
          </button>
        </div>
      </section>

      <hr className="divider" />

      <section className="shell section">
        <p className="eyebrow text-muted">Links</p>
        <p className="mt-8 max-w-prose">
          An <a href="#" className="link">inline text link</a> keeps its
          underline so it never relies on colour alone.
        </p>
        <nav aria-label="Specimen" className="mt-6 flex flex-wrap gap-6">
          <a href="#" className="link-nav" aria-current="page">
            Current
          </a>
          <a href="#" className="link-nav">
            Women
          </a>
          <a href="#" className="link-nav">
            Men
          </a>
          <a href="#" className="link-nav">
            Home
          </a>
        </nav>
        <p className="mt-6 text-caption">
          <a href="#" className="link-muted">
            Muted footer link
          </a>
        </p>
      </section>

      <hr className="divider-strong" />

      <section className="shell section">
        <div className="flex items-baseline justify-between gap-4">
          <h2>Product grid</h2>
          <p className="eyebrow text-muted">8 items</p>
        </div>
        <ul className="product-grid mt-8">
          {tiles.map((n) => (
            <li key={n}>
              <div className="media-frame" aria-hidden="true" />
              <p className="mt-3">Product name {n}</p>
              <p className="text-caption text-muted">€890</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
