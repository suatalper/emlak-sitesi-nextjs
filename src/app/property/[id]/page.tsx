import { properties } from "@/lib/data";
import ActionButtons from "@/components/ActionButtons";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/contact/ContactSection";
import BackButton from "@/components/ui/BackButton";

import SimilarListings from "@/components/property/SimilarListings";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { MapPin, Ruler, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export async function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default async function PropertyPage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const property = properties.find((p) => p.id === params.id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-800">İlan Bulunamadı</h1>
      </div>
    );
  }

  return (
    <main className="min-h-dvh bg-gray-50">
      <Navbar />

      {/* Property Header/Gallery */}
      <section className="relative h-[60vh] bg-gray-900">
        <Image
          src={property.imageUrl}
          alt={property.title}
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />

        <div className="absolute top-24 left-0 w-full px-4 md:px-8 z-10">
          <div className="container mx-auto">
            <div className="mb-4 hidden md:block print:hidden">
              <Breadcrumbs
                items={[
                  { label: "İlanlar", href: "/ilanlar" },
                  {
                    label: property.category,
                    href: `/ilanlar?category=${property.category}`,
                  },
                  { label: property.title },
                ]}
              />
            </div>

            <div className="flex justify-between items-center">
              <BackButton />
              <ActionButtons propertyId={property.id} />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
          <div className="container mx-auto">
            <span
              className={`inline-block px-4 py-1.5 rounded-xl text-sm font-bold text-white mb-4 ${
                property.type === "Kiralık" ? "bg-orange-500" : "bg-red-600"
              }`}
            >
              {property.type}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              {property.title}
            </h1>
            <div className="flex flex-col md:flex-row md:items-center text-gray-200 gap-4 md:gap-8 text-lg">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-red-400" />
                {property.location}
              </div>
              <div className="font-bold text-2xl text-white">
                {property.price.toLocaleString("tr-TR")} ₺
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Key Features Bar */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-around">
            <div className="text-center">
              <div className="text-2xl font-black text-red-600 mb-1">
                {property.islandNumber}
              </div>
              <div className="text-sm text-gray-500 font-bold uppercase tracking-wider">
                Ada No
              </div>
            </div>
            <div className="text-center border-l border-gray-100 pl-8">
              <div className="text-2xl font-black text-gray-900 mb-1">
                {property.category}
              </div>
              <div className="text-sm text-gray-500 font-bold uppercase tracking-wider">
                Kategori
              </div>
            </div>
            <div className="text-center border-l border-gray-100 pl-8">
              <div className="text-2xl font-black text-gray-900 mb-1">
                {property.area} m²
              </div>
              <div className="text-sm text-gray-500 font-bold uppercase tracking-wider">
                Net Alan
              </div>
            </div>
          </div>

          {/* Commercial Features List */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-sm text-gray-400 font-bold uppercase mb-1">
                Tavan Yüksekliği
              </div>
              <div className="text-lg font-black text-gray-900">
                {property.ceilingHeight} Metre
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-sm text-gray-400 font-bold uppercase mb-1">
                Tır Yanaşabilir
              </div>
              <div
                className={`text-lg font-black ${property.truckAccess ? "text-green-600" : "text-red-500"}`}
              >
                {property.truckAccess ? "Evet" : "Hayır"}
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-sm text-gray-400 font-bold uppercase mb-1">
                Yük Asansörü
              </div>
              <div
                className={`text-lg font-black ${property.freightElevator ? "text-green-600" : "text-red-500"}`}
              >
                {property.freightElevator ? "Evet" : "Hayır"}
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="text-sm text-gray-400 font-bold uppercase mb-1">
                Aidat
              </div>
              <div className="text-lg font-black text-gray-900">
                {property.dues} TL
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Açıklama</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {property.description}
            </p>
          </div>

          {/* Features List */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Özellikler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {property.features.map((feature, index) => (
                <div key={index} className="flex items-center text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-red-600 mr-3" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Agent & Contact */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-red-50 sticky top-24">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-red-100">
                <Image
                  src={property.agent.image}
                  alt={property.agent.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">
                  {property.agent.name}
                </h3>
                <p className="text-sm text-gray-500">Gayrimenkul Danışmanı</p>
              </div>
            </div>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl transition-colors mb-3">
              {property.agent.phone}
            </button>
            <button className="w-full bg-white border-2 border-gray-200 hover:border-red-600 text-gray-800 hover:text-red-600 font-bold py-3 px-4 rounded-xl transition-all">
              Mesaj Gönder
            </button>
          </div>
        </div>
      </div>

      <ContactSection />
      <Footer />
    </main>
  );
}
