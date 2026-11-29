export type NavLink = {
  label: string;
  href: string;
};

/** Primary categories, shared by the desktop nav and the mobile menu. */
export const primaryNav: NavLink[] = [
  { label: "New In", href: "/new-in" },
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "Bags", href: "/bags" },
  { label: "Shoes", href: "/shoes" },
  { label: "Jewellery", href: "/jewellery" },
];

/** Secondary links shown at the foot of the mobile menu. */
export const secondaryNav: NavLink[] = [
  { label: "Account", href: "/account" },
  { label: "Client services", href: "/client-services" },
  { label: "Store locator", href: "/stores" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Client services",
    links: [
      { label: "Contact us", href: "/client-services" },
      { label: "Shipping", href: "/client-services/shipping" },
      { label: "Returns & exchanges", href: "/client-services/returns" },
      { label: "Care & repairs", href: "/client-services/care" },
    ],
  },
  {
    heading: "The house",
    links: [
      { label: "About Atelier", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Craftsmanship", href: "/about/craftsmanship" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms of sale", href: "/legal/terms" },
      { label: "Cookie settings", href: "/legal/cookies" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];
