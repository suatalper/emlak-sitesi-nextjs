import { properties } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import PropertyGallery from '@/components/property/PropertyGallery';
import { MapPin, BedDouble, Ruler, CheckCircle, Phone, MessageCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id);

  if (!property) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb / Back */}
        <Link href="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-6 font-medium transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Listeye Dön
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <PropertyGallery images={property.images} title={property.title} />

            {/* Title & Location */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
               <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                    <div className="flex items-center text-gray-500">
                      <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                      {property.location}
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-lg font-bold text-white ${
                    property.type === 'Kiralık' ? 'bg-green-600' : 'bg-blue-600'
                  }`}>
                    {property.type}
                  </span>
               </div>
               
               {/* Key Stats */}
               <div className="grid grid-cols-3 gap-4 mt-6 border-t pt-6">
                 <div className="flex flex-col items-center p-3 bg-blue-50 rounded-lg">
                    <BedDouble className="w-6 h-6 text-blue-600 mb-1" />
                    <span className="text-sm text-gray-500">Oda Sayısı</span>
                    <span className="font-bold text-gray-800">{property.rooms}</span>
                 </div>
                 <div className="flex flex-col items-center p-3 bg-blue-50 rounded-lg">
                    <Ruler className="w-6 h-6 text-blue-600 mb-1" />
                    <span className="text-sm text-gray-500">Alan</span>
                    <span className="font-bold text-gray-800">{property.area} m²</span>
                 </div>
                 <div className="flex flex-col items-center p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-blue-600 mb-1" />
                    <span className="text-sm text-gray-500">Durum</span>
                    <span className="font-bold text-gray-800">Müsait</span>
                 </div>
               </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Açıklama</h2>
              <p className="text-gray-600 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Özellikler</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {property.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar (Right) */}
          <div className="space-y-6">
            
            {/* Price Box */}
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600">
              <span className="block text-gray-500 text-sm mb-1">Satış Fiyatı</span>
              <div className="text-3xl font-extrabold text-blue-900">
                {property.price.toLocaleString('tr-TR')} ₺
              </div>
            </div>

            {/* Agent Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm sticky top-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Gayrimenkul Danışmanı</h3>
              
              <div className="flex items-center space-x-4 mb-6">
                <img 
                  src={property.agent.image} 
                  alt={property.agent.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-gray-100"
                />
                <div>
                  <div className="font-bold text-gray-900 text-lg">{property.agent.name}</div>
                  <div className="text-sm text-gray-500">Kıdemli Danışman</div>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center transition-colors">
                  <Phone className="w-5 h-5 mr-2" />
                  {property.agent.phone}
                </button>
                
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center transition-colors">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
