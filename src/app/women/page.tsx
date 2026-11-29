import type { Metadata } from "next";
import { CategoryListing } from "@/components/category-listing";

export const metadata: Metadata = {
  title: "Women",
};

export default function WomenPage() {
  return <CategoryListing slug="women" />;
}
