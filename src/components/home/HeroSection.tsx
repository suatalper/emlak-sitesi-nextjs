import { Search } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-e36cb29fb161?w=1600&auto=format&fit=crop&q=80"
          alt="Luxury Home"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for general readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Curved Red Gradient Overlay - The "Red Wave" */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Left Side Red Curve */}
        <div className="absolute top-0 left-0 h-full w-2/3 bg-linear-to-r from-red-900/95 via-red-800/80 to-transparent transform -skew-x-12 -translate-x-20 mix-blend-multiply opacity-90" />

        {/* Decorative Organic Wave SVG */}
        <svg
          className="absolute bottom-0 left-0 w-full h-32 text-white fill-current opacity-10"
          viewBox="0 0 1440 320"
        >
          <path
            fillOpacity="1"
            d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,192C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">
          Hayalinizdeki Evi <span className="text-red-200">Keşfedin</span>
        </h1>
        <p className="text-xl text-gray-100 mb-10 max-w-2xl mx-auto font-medium drop-shadow-md">
          En geniş portföy ve güvenilir hizmet ile aradığınız satılık veya
          kiralık gayrimenkule hemen ulaşın.
        </p>

        {/* Search Bar */}
        <div className="bg-white/95 backdrop-blur-sm p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 items-center max-w-4xl mx-auto border-4 border-white/20">
          <div className="grow w-full md:w-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Şehir, ilçe veya mahalle ara..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border-transparent rounded-xl focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-200 text-gray-800 font-medium transition-all outline-none"
            />
          </div>

          <div className="w-full md:w-1/4">
            <select className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-200 text-gray-800 font-medium cursor-pointer transition-all outline-none">
              <option value="">Tüm Tipler</option>
              <option value="satilik">Satılık</option>
              <option value="kiralik">Kiralık</option>
            </select>
          </div>

          <div className="w-full md:w-1/3 flex gap-2">
            <input
              type="number"
              placeholder="Min Fiyat (TL)"
              className="w-1/2 px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-200 text-gray-800 font-medium transition-all outline-none"
            />
            <input
              type="number"
              placeholder="Max Fiyat (TL)"
              className="w-1/2 px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-200 text-gray-800 font-medium transition-all outline-none"
            />
          </div>

          <button className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-xl transition-all shine-effect flex items-center justify-center shadow-lg hover:shadow-red-500/40 transform hover:-translate-y-0.5">
            Ara
          </button>
        </div>
      </div>
    </div>
  );
}
