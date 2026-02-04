import { Property } from "@/types";

export const properties: Property[] = [
  {
    id: "1",
    title: "İSTOÇ 24. Ada Köşe Baş Tır Yanaşır Dükkan",
    location: "İstanbul, Bağcılar, İSTOÇ",
    price: 45000000,
    type: "Satılık",
    category: "Ada Dükkanı",
    area: 300,
    ceilingHeight: 6.5,
    islandNumber: "24. Ada",
    truckAccess: true,
    freightElevator: true,
    heating: "Doğalgaz",
    dues: 1500,
    imageUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=60",
    ],
    features: [
      "Köşe Baş",
      "Tır Yanaşır",
      "Vinç Kurulumuna Uygun",
      "Ofis Bölmeli",
    ],
    description:
      "İSTOÇ en işlek adasında, tır ve kamyon yanaşmasına uygun, yüksek tavanlı ve asma katlı satılık dükkan.",
    agent: {
      name: "Ahmet Yılmaz",
      phone: "+90 532 111 22 33",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60",
    },
  },
  {
    id: "2",
    title: "Oto Ticaret Merkezi Plaza Katı Yapılı Ofis",
    location: "İstanbul, Bağcılar, OTM",
    price: 45000,
    type: "Kiralık",
    category: "Plaza Katı",
    area: 120,
    ceilingHeight: 3.2,
    islandNumber: "OTM",
    truckAccess: false,
    freightElevator: true,
    heating: "VRF",
    dues: 2500,
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60",
    ],
    features: ["Full Eşyalı", "Sekreterya", "Toplantı Odası", "Kapalı Otopark"],
    description:
      "Oto Ticaret Merkezi'nde prestijli plaza katı. Tamamen yapılı ve mobilyalı kiralık ofis.",
    agent: {
      name: "Selin Demir",
      phone: "+90 555 444 33 22",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60",
    },
  },
  {
    id: "3",
    title: "Depolu, 6m Tavan Yüksekliği Olan Dükkan",
    location: "İstanbul, Bağcılar, İSTOÇ",
    price: 32000000,
    type: "Satılık",
    category: "Depo",
    area: 450,
    ceilingHeight: 6,
    islandNumber: "9. Ada",
    truckAccess: true,
    freightElevator: true,
    heating: "Klima",
    dues: 1200,
    imageUrl:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=60",
    ],
    features: ["Yüksek Tavan", "Tır Girişli", "Sanayi Elektriği", "Güvenlikli"],
    description:
      "Depolama ve sevkiyat için ideal, geniş metrekareli ve yüksek tavanlı depo dükkan.",
    agent: {
      name: "Mehmet Öz",
      phone: "+90 533 999 88 77",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=60",
    },
  },
  {
    id: "4",
    title: "Ana Cadde Üzeri Komple Bina",
    location: "İstanbul, Bağcılar, Mahmutbey",
    price: 125000000,
    type: "Satılık",
    category: "Komple Bina",
    area: 1200,
    ceilingHeight: 4,
    islandNumber: "-",
    truckAccess: false,
    freightElevator: true,
    heating: "Merkezi",
    dues: 0,
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=60",
    ],
    features: ["Ana Cadde Cepheli", "Asansörlü", "Otoparklı", "İskanlı"],
    description:
      "Şirket merkezi olmaya uygun, tabela değeri yüksek, metroya yakın komple satılık bina.",
    agent: {
      name: "Ayşe Yılmaz",
      phone: "+90 532 123 45 67",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60",
    },
  },
  {
    id: "5",
    title: "12. Ada Zemin Kat Dükkan",
    location: "İstanbul, Bağcılar, İSTOÇ",
    price: 25000,
    type: "Kiralık",
    category: "Ada Dükkanı",
    area: 90,
    ceilingHeight: 3.5,
    islandNumber: "12. Ada",
    truckAccess: true,
    freightElevator: false,
    heating: "Doğalgaz",
    dues: 750,
    imageUrl:
      "https://images.unsplash.com/photo-1519643381401-22c77e60520e?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1519643381401-22c77e60520e?w=800&auto=format&fit=crop&q=60",
    ],
    features: ["Zemin Kat", "Ön Kullanım Alanı", "WC & Mutfak", "Kepenk"],
    description:
      "Ticaretin kalbinde, her işe uygun, masrafsız kiralık zemin kat dükkan.",
    agent: {
      name: "Canan Öz",
      phone: "+90 555 321 65 43",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=60",
    },
  },
  {
    id: "6",
    title: "Lüks Yapılı Yönetim Ofisi",
    location: "İstanbul, Bağcılar, İSTOÇ",
    price: 65000,
    type: "Kiralık",
    category: "Plaza Katı",
    area: 150,
    ceilingHeight: 3,
    islandNumber: "Yönetim Binası",
    truckAccess: false,
    freightElevator: true,
    heating: "VRF",
    dues: 3000,
    imageUrl:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=60",
    ],
    features: ["prestijli", "Manzaralı", "7/24 Güvenlik", "Resepsiyon"],
    description:
      "İSTOÇ Ticaret Merkezi yönetim binasında, prestij arayan firmalar için ideal kiralık ofis.",
    agent: {
      name: "Deniz Arı",
      phone: "+90 544 666 77 88",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60",
    },
  },
  {
    id: "7",
    title: "35. Ada Teraslı Köşe Dükkan",
    location: "İstanbul, Bağcılar, İSTOÇ",
    price: 38000000,
    type: "Satılık",
    category: "Ada Dükkanı",
    area: 250,
    ceilingHeight: 4,
    islandNumber: "35. Ada",
    truckAccess: true,
    freightElevator: true,
    heating: "Doğalgaz",
    dues: 1000,
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=60",
    ],
    features: ["Teras Kullanımı", "Çift Cephe", "Asansör", "Yapılı"],
    description:
      "Hem ofis hem showroom olarak kullanılabilecek, teras keyfi sunan satılık köşe dükkan.",
    agent: {
      name: "Ahmet Yılmaz",
      phone: "+90 532 111 22 33",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60",
    },
  },
  {
    id: "8",
    title: "Lojistik Depo & Antrepo",
    location: "İstanbul, Başakşehir, İkitelli",
    price: 150000,
    type: "Kiralık",
    category: "Depo",
    area: 2000,
    ceilingHeight: 9,
    islandNumber: "-",
    truckAccess: true,
    freightElevator: true,
    heating: "Yok",
    dues: 5000,
    imageUrl:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&auto=format&fit=crop&q=60",
    ],
    features: ["Yüksek Tavan", "Tır Rampası", "Güvenlik", "Yangın Sistemi"],
    description:
      "Büyük ölçekli lojistik, depolama ve dağıtım operasyonları için uygun kiralık depo.",
    agent: {
      name: "Mehmet Demir",
      phone: "+90 533 987 65 43",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60",
    },
  },
];
