import type { Metadata } from "next";
import { CategoryListing } from "@/components/category-listing";

export const metadata: Metadata = {
  title: "Men",
};

export default function MenPage() {
  return <CategoryListing slug="men" />;
}
