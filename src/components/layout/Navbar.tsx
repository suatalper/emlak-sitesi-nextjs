import Link from 'next/link';
import { Menu, Phone, Home } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2 text-2xl font-bold">
          <Home className="w-8 h-8 text-blue-400" />
          <span>EmlakOfisi</span>
        </Link>
        
        <div className="hidden md:flex space-x-8 items-center">
          <Link href="/" className="hover:text-blue-300 transition-colors">Anasayfa</Link>
          <Link href="/satilik" className="hover:text-blue-300 transition-colors">Satılık</Link>
          <Link href="/kiralik" className="hover:text-blue-300 transition-colors">Kiralık</Link>
          <Link href="/iletisim" className="hover:text-blue-300 transition-colors">İletişim</Link>
        </div>

        <div className="hidden md:flex items-center space-x-2 bg-blue-800 px-4 py-2 rounded-full hover:bg-blue-700 transition-colors cursor-pointer">
          <Phone className="w-4 h-4" />
          <span className="font-semibold">0532 123 45 67</span>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 hover:bg-blue-800 rounded">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
