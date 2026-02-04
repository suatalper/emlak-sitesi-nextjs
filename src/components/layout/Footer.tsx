import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-red-700 text-white mt-24">
      {/* Wave Divider at the top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 transform -translate-y-full">
        <svg
          className="relative block w-[calc(110%+1.3px)] h-[60px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-red-700"
          ></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 pt-10 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Info */}
          <div>
            <h2 className="text-3xl font-bold mb-4">SİTE EMLAK</h2>
            <p className="text-blue-50/80 mb-6">
              Profesyonel hizmet, güvenilir çözüm ortağınız. Hayalinizdeki
              gayrimenkulü bulmanız için buradayız.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b border-red-600 pb-2 inline-block">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="hover:text-red-200 transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-red-300 rounded-full mr-2"></span>{" "}
                  Anasayfa
                </Link>
              </li>
              <li>
                <Link
                  href="/ilanlar"
                  className="hover:text-red-200 transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-red-300 rounded-full mr-2"></span>{" "}
                  Tüm İlanlar
                </Link>
              </li>
              <li>
                <Link
                  href="/hakkimizda"
                  className="hover:text-red-200 transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-red-300 rounded-full mr-2"></span>{" "}
                  Kurumsal
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="hover:text-red-200 transition-colors flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-red-300 rounded-full mr-2"></span>{" "}
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b border-red-600 pb-2 inline-block">
              İletişim
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-6 h-6 mr-3 mt-1 text-red-300" />
                <span>
                  Atatürk Mahallesi, Cumhuriyet Caddesi No: 123
                  <br />
                  Şişli / İstanbul
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-red-300" />
                <span>0212 123 45 67</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-red-300" />
                <span>info@siteemlak.com.tr</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-600 mt-12 pt-8 text-center text-sm text-red-200">
          <p>
            &copy; {new Date().getFullYear()} SİTE EMLAK. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
