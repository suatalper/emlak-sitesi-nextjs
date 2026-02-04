import { Property } from "@/types";
import { properties } from "@/lib/data";
import PropertyCard from "./PropertyCard";

interface SimilarListingsProps {
  currentProperty: Property;
}

export default function SimilarListings({
  currentProperty,
}: SimilarListingsProps) {
  // Logic: Same category, exclude current ID, take top 3
  const similarProperties = properties
    .filter(
      (p) =>
        p.category === currentProperty.category && p.id !== currentProperty.id,
    )
    .slice(0, 3);

  if (similarProperties.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 border-t border-gray-200 pt-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Benzer Fırsatlar
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {similarProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
