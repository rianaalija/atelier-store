import type { Metadata } from "next";
import { CategoryListing } from "@/components/category-listing";

export const metadata: Metadata = {
  title: "Bags",
};

export default function BagsPage() {
  return <CategoryListing slug="bags" />;
}
