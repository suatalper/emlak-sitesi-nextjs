import { Property } from '@/types';
import Link from 'next/link';
import { MapPin, BedDouble, Ruler, ArrowRight } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 flex space-x-2">
           <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
            property.type === 'Kiralık' ? 'bg-green-600' : 'bg-blue-600'
          }`}>
            {property.type}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 truncate" title={property.title}>
          {property.title}
        </h3>
        
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="truncate">{property.location}</span>
        </div>

        <div className="flex justify-between items-center border-t border-b border-gray-100 py-3 mb-4 text-sm text-gray-600">
           <div className="flex items-center">
             <BedDouble className="w-4 h-4 mr-2 text-blue-500" />
             <span>{property.rooms}</span>
           </div>
           <div className="flex items-center">
             <Ruler className="w-4 h-4 mr-2 text-blue-500" />
             <span>{property.area} m²</span>
           </div>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <span className="block text-xs text-gray-400">Fiyat</span>
            <span className="text-xl font-bold text-blue-900">
              {property.price.toLocaleString('tr-TR')} ₺
              {property.type === 'Kiralık' && <span className="text-sm font-normal text-gray-500">/ay</span>}
            </span>
          </div>
          
          <Link 
            href={`/property/${property.id}`} 
            className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors"
          >
            Detaylar <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
