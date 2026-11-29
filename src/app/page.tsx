import { Campaign } from "@/components/home/campaign";
import { CategoryRow } from "@/components/home/category-row";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { Hero } from "@/components/home/hero";
import { NewArrivals } from "@/components/home/new-arrivals";
import { ServicesStrip } from "@/components/home/services-strip";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <NewArrivals />
      <Campaign />
      <CategoryRow />
      <ServicesStrip />
    </>
  );
}
