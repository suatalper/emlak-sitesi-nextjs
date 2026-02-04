"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/property/PropertyCard";
import FilterSidebar, { FilterState } from "@/components/FilterSidebar";
import { properties } from "@/lib/data";
import { Filter, Frown } from "lucide-react";

export default function ListingsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    keyword: "",
    location: "",
    minPrice: "",
    maxPrice: "",
    type: "",
    category: "",
    minCeilingHeight: "",
    truckAccess: false,
    freightElevator: false,
  });

  // Extract unique locations for the dropdown
  const locations = useMemo(() => {
    // Basic extraction from the string "City, District,..."
    const cities = new Set(
      properties.map((p) => p.location.split(",")[0].trim()),
    );
    return Array.from(cities);
  }, []);

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      keyword: "",
      location: "",
      minPrice: "",
      maxPrice: "",
      type: "",
      category: "",
      minCeilingHeight: "",
      truckAccess: false,
      freightElevator: false,
    });
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Keyword
      if (
        filters.keyword &&
        !property.title.toLowerCase().includes(filters.keyword.toLowerCase()) &&
        !property.description
          .toLowerCase()
          .includes(filters.keyword.toLowerCase())
      ) {
        return false;
      }
      // Location
      if (filters.location && !property.location.includes(filters.location)) {
        return false;
      }
      // Type
      if (filters.type && property.type !== filters.type) {
        return false;
      }
      // Category
      if (filters.category && property.category !== filters.category) {
        return false;
      }
      // Min Ceiling Height
      if (
        filters.minCeilingHeight &&
        property.ceilingHeight < Number(filters.minCeilingHeight)
      ) {
        return false;
      }
      // Truck Access
      if (filters.truckAccess && !property.truckAccess) {
        return false;
      }
      // Freight Elevator
      if (filters.freightElevator && !property.freightElevator) {
        return false;
      }

      // Price
      const price = property.price;
      if (filters.minPrice && price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && price > Number(filters.maxPrice)) return false;

      return true;
    });
  }, [filters]);

  return (
    <main className="min-h-[100dvh] bg-gray-50 flex flex-col">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-grow">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6 sticky top-20 z-30">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="w-full bg-red-600 text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
          >
            <Filter className="w-5 h-5" />
            Sonuçları Filtrele
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
            locations={locations}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Listings Grid */}
          <div className="flex-1 w-full">
            <div className="mb-6 flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                {filters.location ? `${filters.location} ` : ""}
                İlanları
              </h1>
              <span className="text-gray-500 font-medium">
                {filteredProperties.length} Sonuç Bulundu
              </span>
            </div>

            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100 mt-8">
                <div className="inline-flex p-4 bg-red-50 rounded-full mb-6">
                  <Frown className="w-12 h-12 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Sonuç Bulunamadı
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Aradığınız kriterlere uygun ilan maalesef bulunmamaktadır.
                  Filtreleri temizleyerek veya değiştirerek tekrar
                  deneyebilirsiniz.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-6 px-8 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors shadow-lg hover:shadow-red-200"
                >
                  Filtreleri Temizle
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
