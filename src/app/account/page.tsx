import type { Metadata } from "next";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { formatPrice, type CurrencyCode } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Account",
};

type OrderStatus = "Processing" | "In transit" | "Delivered";

type Address = {
  id: string;
  label: string;
  isDefault: boolean;
  name: string;
  lines: string[];
};

type Order = {
  number: string;
  date: string;
  itemCount: number;
  totalCents: number;
  status: OrderStatus;
};

type AccountPreview = {
  profile: { name: string; email: string; phone: string; memberSince: string };
  addresses: Address[];
  currency: CurrencyCode;
  orders: Order[];
  preferences: { newsletter: string; sizes: string; categories: string };
};

// Placeholder until auth/orders exist. Dates are display strings on purpose:
// cacheComponents forbids reading the clock during render.
const ACCOUNT: AccountPreview = {
  profile: {
    name: "Clara Moretti",
    email: "clara.moretti@example.com",
    phone: "+39 02 1234 5678",
    memberSince: "March 2024",
  },
  addresses: [
    {
      id: "home",
      label: "Home",
      isDefault: true,
      name: "Clara Moretti",
      lines: ["Via della Spiga 12", "20121 Milano MI", "Italy"],
    },
    {
      id: "studio",
      label: "Studio",
      isDefault: false,
      name: "Clara Moretti",
      lines: ["Corso di Porta Ticinese 48", "20123 Milano MI", "Italy"],
    },
  ],
  currency: "EUR",
  orders: [
    { number: "AT-10482", date: "12 November 2026", itemCount: 2, totalCents: 64000, status: "In transit" },
    { number: "AT-10317", date: "28 September 2026", itemCount: 1, totalCents: 89000, status: "Delivered" },
    { number: "AT-10105", date: "3 June 2026", itemCount: 3, totalCents: 41850, status: "Delivered" },
  ],
  preferences: {
    newsletter: "Subscribed, weekly edit",
    sizes: "Clothing IT 40, shoes EU 38",
    categories: "Women, knitwear, accessories",
  },
};

const sectionClass = "border-t border-border pt-6";

export default function AccountPage() {
  const { profile, addresses, currency, orders, preferences } = ACCOUNT;

  return (
    <div className="shell section-sm">
      <p className="eyebrow text-muted">Account</p>
      <h1 className="mt-3">Your account</h1>
      <p className="mt-3 text-muted">
        This is a preview. The details below are examples, not your saved information.
      </p>
      <SignOutButton />

      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
        <section aria-labelledby="profile-heading" className={sectionClass}>
          <h2 id="profile-heading" className="heading-3">
            Profile details
          </h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6">
            <DetailRow term="Name" value={profile.name} />
            <DetailRow term="Email" value={profile.email} />
            <DetailRow term="Phone" value={profile.phone} />
            <DetailRow term="Member since" value={profile.memberSince} />
          </dl>
        </section>

        <section aria-labelledby="addresses-heading" className={sectionClass}>
          <h2 id="addresses-heading" className="heading-3">
            Saved addresses
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {addresses.map((address) => (
              <li key={address.id} className="hairline p-5">
                <p className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium">{address.label}</span>
                  {address.isDefault && <span className="eyebrow text-accent">Default</span>}
                </p>
                <address className="mt-3 not-italic">
                  {address.name}
                  {address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="orders-heading" className={`${sectionClass} lg:col-span-2`}>
          <h2 id="orders-heading" className="heading-3">
            Order history
          </h2>
          <ol className="mt-6 border-t border-border">
            {orders.map((order) => (
              <li key={order.number} className="border-b border-border py-5">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-5">
                  <OrderCell term="Order" value={order.number} />
                  <OrderCell term="Date" value={order.date} />
                  <OrderCell
                    term="Items"
                    value={`${order.itemCount} ${order.itemCount === 1 ? "item" : "items"}`}
                  />
                  <OrderCell term="Total" value={formatPrice(order.totalCents, currency)} />
                  <OrderCell
                    term="Status"
                    value={order.status}
                    valueClassName={order.status === "Delivered" ? "text-success" : undefined}
                  />
                </dl>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="preferences-heading" className={sectionClass}>
          <h2 id="preferences-heading" className="heading-3">
            Preferences
          </h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6">
            <DetailRow term="Newsletter" value={preferences.newsletter} />
            <DetailRow term="Sizes" value={preferences.sizes} />
            <DetailRow term="Interests" value={preferences.categories} />
          </dl>
        </section>
      </div>
    </div>
  );
}

function DetailRow({ term, value }: { term: string; value: string }) {
  return (
    <div className="sm:contents">
      <dt className="text-muted">{term}</dt>
      <dd className="mt-1 break-words sm:mt-0">{value}</dd>
    </div>
  );
}

function OrderCell({
  term,
  value,
  valueClassName,
}: {
  term: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div>
      <dt className="eyebrow text-muted">{term}</dt>
      <dd className={`mt-1 ${valueClassName ?? ""}`}>{value}</dd>
    </div>
  );
}
