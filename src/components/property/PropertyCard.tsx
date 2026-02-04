import { Property } from "@/types";
import Link from "next/link";
import {
  MapPin,
  Ruler,
  ArrowRight,
  Factory,
  Truck,
  ArrowUpFromLine,
} from "lucide-react";
import FavoriteButton from "@/components/ui/FavoriteButton";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-red-600">
      <Link href={`/property/${property.id}`} className="absolute inset-0 z-10">
        <span className="sr-only">Detayları Görüntüle</span>
      </Link>
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 flex space-x-2 z-20">
          <FavoriteButton propertyId={property.id} size={20} />
          <span
            className={`px-4 py-1.5 rounded-xl text-xs font-bold text-white uppercase tracking-wider ${
              property.type === "Kiralık" ? "bg-orange-500" : "bg-red-600"
            }`}
          >
            {property.type}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3
          className="text-xl font-bold text-gray-900 mb-2 truncate"
          title={property.title}
        >
          {property.title}
        </h3>

        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1 text-red-400" />
          <span className="truncate">{property.location}</span>
        </div>

        <div className="flex justify-between items-center border-t border-gray-100 py-3 mb-4 text-sm text-gray-600">
          <div className="flex items-center" title="Kategori">
            <Factory className="w-4 h-4 mr-2 text-red-500" />
            <span className="font-medium">{property.category}</span>
          </div>
          <div className="flex items-center" title="Net Alan">
            <Ruler className="w-4 h-4 mr-2 text-red-500" />
            <span className="font-medium">{property.area} m²</span>
          </div>
        </div>

        {/* Commercial Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {property.truckAccess && (
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-green-50 text-green-700 text-xs font-bold border border-green-100">
              <Truck className="w-3 h-3 mr-1" /> Tır Girişi
            </span>
          )}
          {property.freightElevator && (
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
              <ArrowUpFromLine className="w-3 h-3 mr-1" /> Yük Asansörü
            </span>
          )}
          <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-bold border border-gray-200">
            h: {property.ceilingHeight}m
          </span>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <span className="block text-xs text-gray-400 uppercase font-semibold">
              Fiyat
            </span>
            <span className="text-2xl font-black text-red-700">
              {property.price.toLocaleString("tr-TR")} ₺
              {property.type === "Kiralık" && (
                <span className="text-sm font-normal text-gray-500">/ay</span>
              )}
            </span>
          </div>

          <div className="w-10 h-10 bg-red-50 group-hover:bg-red-600 text-red-600 group-hover:text-white rounded-full flex items-center justify-center transition-all duration-300">
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
}
