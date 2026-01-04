import { Search } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative h-[500px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&auto=format&fit=crop&q=80" 
          alt="Luxury Home" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-950/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Hayalinizdeki Evi Bulun
        </h1>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          En geniş portföy ve güvenilir hizmet ile aradığınız satılık veya kiralık gayrimenkule hemen ulaşın.
        </p>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-xl shadow-2xl flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-grow w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Şehir, ilçe veya mahalle ara..." 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            />
          </div>
          
          <div className="w-full md:w-1/4">
            <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 appearance-none cursor-pointer">
              <option value="">Tüm Tipler</option>
              <option value="satilik">Satılık</option>
              <option value="kiralik">Kiralık</option>
            </select>
          </div>

          <div className="w-full md:w-1/4">
             <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 cursor-pointer">
              <option value="">Fiyat Aralığı</option>
              <option value="0-5000000">0 - 5 Milyon TL</option>
              <option value="5000000-10000000">5 - 10 Milyon TL</option>
              <option value="10000000+">10 Milyon TL +</option>
            </select>
          </div>

          <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all flex items-center justify-center">
            <Search className="w-5 h-5 mr-2" />
            Ara
          </button>
        </div>
      </div>
    </div>
  );
}
