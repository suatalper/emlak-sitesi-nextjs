# 🏭 Site Emlak - İSTOÇ Ticari Gayrimenkul

![Project Status](https://img.shields.io/badge/Status-Active-success)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

**Site Emlak**, İstanbul İSTOÇ Ticaret Merkezi ve çevresindeki ticari gayrimenkuller (Dükkan, Ofis, Depo, Plaza) için geliştirilmiş modern, hızlı ve mobil uyumlu bir emlak listeleme platformudur.

## 🚀 Proje Hakkında

Bu proje, geleneksel konut emlak sitelerinden farklı olarak **Ticari Gayrimenkul** ihtiyaçlarına özel olarak tasarlanmıştır. Kullanıcılar, "Tır Yanaşabilir mi?", "Tavan Yüksekliği", "Yük Asansörü" gibi ticari filtrelerle aradıkları iş yerini kolayca bulabilirler.

### ✨ Öne Çıkan Özellikler

- **🏢 Ticari Odaklı Veri Yapısı:** İlanlar sadece m² ve oda sayısı ile değil; Tavan Yüksekliği (h), Tır Girişi, Vinç Kurulumu, Aidat Bilgisi gibi ticari metriklerle detaylandırılmıştır.
- **🔍 Gelişmiş Kenar Çubuğu Filtreleme:** Kullanıcılar Kategori (Ada Dükkanı, Plaza, Depo), Min. Tavan Yüksekliği ve teknik özelliklere göre anlık filtreleme yapabilir.
- **📱 Tam Mobil Uyumluluk:** iOS ve Android cihazlarda kusursuz çalışan, `100dvh` (Dynamic Viewport Height) teknolojisi ile optimize edilmiş responsive tasarım.
- **⚡ Yüksek Performans:** Next.js 14 App Router ve Server Components mimarisi ile ultra hızlı sayfa geçişleri.
- **❤️ Favoriler ve Bildirimler:** Kullanıcılar ilanları favorilerine ekleyebilir. `localStorage` tabanlı kalıcı favori sistemi ve modern "Toast" (kullanıcı bilgilendirme) balonları ile etkileşimli deneyim sunar.
- **🖨️ Akıllı Yazdırma / PDF:** İlan detay sayfaları, A4 kağıdına uygun çıktı alınacak şekilde (gereksiz buton ve menülerden arındırılarak) optimize edilmiştir.
- **🧭 Kolay Navigasyon (Breadcrumbs):** Kullanıcıların site içinde kaybolmadan gezinebilmesi için hiyerarşik menü yapısı.
- **🍏 Safari/iOS Uyumluluğu:** Eski iOS sürümleri için ES6 hedefli derleme ve WebKit uyumluluk yamaları içerir.

## 🛠️ Teknolojiler

- **Core:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [React Hot Toast](https://react-hot-toast.com/) (Notifications)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Deployment:** Vercel (Recommended)

## 📂 Proje Yapısı

```bash
src/
├── app/
│   ├── ilanlar/       # Filtrelemeli İlan Listeleme Sayfası
│   ├── property/[id]/ # Dinamik İlan Detay Sayfası
│   ├── iletisim/      # İletişim Formu ve Harita
│   └── page.tsx       # Anasayfa (Hero & Öne Çıkanlar)
├── components/
│   ├── layout/        # Navbar, Footer, FloatingWhatsApp, ScrollToTop
│   ├── property/      # PropertyCard (Ticari özellik badge'leri ile)
│   ├── contact/       # İletişim Bölümü
│   └── FilterSidebar.tsx # Gelişmiş Filtreleme Bileşeni
├── lib/
│   └── data.ts        # Mock Data (İSTOÇ Ticari İlanları)
└── types/             # TypeScript Arayüzleri
```

## 🏁 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Repoyu Klonlayın:**

    ```bash
    git clone https://github.com/kullaniciadi/emlak-sitesi.git
    cd emlak-sitesi
    ```

2.  **Bağımlılıkları Yükleyin:**

    ```bash
    npm install
    ```

3.  **Geliştirme Sunucusunu Başlatın:**

    ```bash
    npm run dev
    ```

4.  **Tarayıcıda Görüntüleyin:**
    `http://localhost:3000` adresine gidin.

## 🤝 Katkıda Bulunma

1.  Bu projeyi forklayın.
2.  Yeni bir özellik dalı oluşturun (`git checkout -b feature/yeni-ozellik`).
3.  Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`).
4.  Dalınızı pushlayın (`git push origin feature/yeni-ozellik`).
5.  Bir Pull Request oluşturun.

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakınız.
