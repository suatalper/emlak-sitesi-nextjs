import Link from "next/link";
import { Menu, Phone, Home } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex flex-col">
          <div className="flex items-center space-x-2">
            {/* Simple house icon or logo placeholder */}
            <Home className="w-8 h-8 text-red-600" />
            <span className="text-3xl font-black text-red-600 tracking-tight">
              SİTE EMLAK
            </span>
          </div>
          <span className="text-[10px] text-gray-500 font-bold tracking-widest pl-10 -mt-1 uppercase">
            Alım - Satım - Kiralama
          </span>
        </Link>

        <div className="hidden md:flex space-x-8 items-center font-medium text-gray-700">
          <Link href="/" className="hover:text-red-600 transition-colors">
            Anasayfa
          </Link>
          <Link
            href="/ilanlar"
            className="hover:text-red-600 transition-colors"
          >
            Tüm İlanlar
          </Link>
          <Link
            href="/hakkimizda"
            className="hover:text-red-600 transition-colors"
          >
            Kurumsal
          </Link>

          <Link
            href="/iletisim"
            className="bg-red-600 text-white px-6 py-2.5 rounded-full hover:bg-red-700 transition-all shadow-lg hover:shadow-red-200 flex items-center"
          >
            İletişim
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
