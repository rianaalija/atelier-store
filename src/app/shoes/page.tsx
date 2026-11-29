import type { Metadata } from "next";
import { CategoryListing } from "@/components/category-listing";

export const metadata: Metadata = {
  title: "Shoes",
};

export default function ShoesPage() {
  return <CategoryListing slug="shoes" />;
}
