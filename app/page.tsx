import RentalHome, { type RentalListing } from "@/components/rental-home";
import { cms } from "@/lib/cms";

async function getListings() {
  "use cache";

  const entries = await cms.getEntries("listings");
  const listings: RentalListing[] = entries
    .filter((entry) => entry.data.status === "published")
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      description: entry.data.description ?? "",
      district: entry.data.district,
      neighborhood: entry.data.neighborhood,
      monthlyRent: entry.data.monthlyRent,
      bedrooms: entry.data.bedrooms,
      bathrooms: entry.data.bathrooms,
      area: entry.data.area,
      homeType: entry.data.homeType,
      image: entry.data.image || "/images/kadikoy-apartment.png",
      tags: entry.data.tags,
    }));

  return listings;
}

export default async function Home() {
  const listings = await getListings();
  return <RentalHome listings={listings} />;
}
