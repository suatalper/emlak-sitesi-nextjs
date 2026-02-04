import { properties } from "@/lib/data";
import PropertyCard from "@/components/property/PropertyCard";

export default function FeaturedListings() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight leading-relaxed py-4 z-10">
            Öne Çıkan İlanlar
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Portföyümüzdeki en yeni ve en çok talep gören satılık ve kiralık
            gayrimenkulleri inceleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
