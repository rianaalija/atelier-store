import type { Metadata } from "next";
import { CategoryListing } from "@/components/category-listing";

export const metadata: Metadata = {
  title: "Jewellery",
};

export default function JewelleryPage() {
  return <CategoryListing slug="jewellery" />;
}
