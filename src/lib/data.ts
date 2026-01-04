import { Property } from '@/types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Lüks Daire',
    location: 'İstanbul, Kadıköy, Moda',
    price: 12500000,
    type: 'Satılık',
    rooms: '3+1',
    area: 145,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600596542815-22b5b1200127?w=800&auto=format&fit=crop&q=60'
    ],
    features: ['Deniz Manzaralı', 'Kapalı Otopark', 'Yerden Isıtma', 'Ebeveyn Banyolu', 'Akıllı Ev Sistemi'],
    description: 'Kadıköy Moda sahilinde, muhteşem deniz manzaralı, lüks ve konforu bir arada sunan özel tasarım daire. Birinci sınıf malzemelerle yenilenmiştir.',
    agent: {
      name: 'Ayşe Yılmaz',
      phone: '+90 532 123 45 67',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60'
    }
  },
  {
    id: '2',
    title: 'Bahçeli Müstakil Villa',
    location: 'İstanbul, Zekeriyaköy',
    price: 45000000,
    type: 'Satılık',
    rooms: '5+2',
    area: 350,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-22b5b1200127?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1600596542815-22b5b1200127?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60'
    ],
    features: ['Özel Havuz', 'Geniş Bahçe', '7/24 Güvenlik', 'Şömine', 'Sauna'],
    description: 'Doğa ile iç içe, sessiz ve sakin bir yaşam alanı sunan, özel havuzlu ve geniş bahçeli müstakil villa. Ailenizle huzurlu bir yaşam sizi bekliyor.',
    agent: {
      name: 'Mehmet Demir',
      phone: '+90 533 987 65 43',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60'
    }
  },
  {
    id: '3',
    title: 'Şehir Merkezinde Ofis',
    location: 'İstanbul, Şişli, Mecidiyeköy',
    price: 35000,
    type: 'Kiralık',
    rooms: '2+0',
    area: 85,
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=60'
    ],
    features: ['Metroya Yakın', 'Plaza İçi', 'Güvenlik', 'Sekreterya', 'Toplantı Odası'],
    description: 'Şişli merkezde, metro ve metrobüse yürüme mesafesinde, prestijli plaza katında kiralık ofis. İşiniz için ideal konum.',
    agent: {
      name: 'Canan Öz',
      phone: '+90 555 321 65 43',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=60'
    }
  },
   {
    id: '4',
    title: 'Deniz Sıfır Lüks Yalı Dairesi',
    location: 'İstanbul, Beşiktaş, Bebek',
    price: 150000000,
    type: 'Satılık',
    rooms: '4+1',
    area: 220,
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=60'
    ],
    features: ['Boğaz Manzarası', 'Tarihi Bina', 'Rıhtım Kullanımı', 'Yüksek Tavan'],
    description: 'İstanbul Boğazı\'nın en eşsiz noktasında, tarihe tanıklık edeceğiniz, büyüleyici manzaralı yalı dairesi.',
    agent: {
      name: 'Cemil Kaya',
      phone: '+90 530 111 22 33',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=60'
    }
  },
  {
    id: '5',
    title: 'Site İçi Aile Dairesi',
    location: 'Ankara, Çankaya',
    price: 5500000,
    type: 'Satılık',
    rooms: '3+1',
    area: 130,
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60'
    ],
    features: ['Çocuk Parkı', 'Otopark', 'Isı Yalıtımı', 'Merkezi Sistem'],
    description: 'Ankara\'nın nezih semti Çankaya\'da, okullara ve alışveriş merkezlerine yakın, geniş ve kullanışlı aile dairesi.',
    agent: {
      name: 'Selin Yurt',
      phone: '+90 505 555 44 33',
      image: 'https://images.unsplash.com/photo-1598550874175-4d7112eebc61?w=400&auto=format&fit=crop&q=60'
    }
  },
  {
    id: '6',
    title: 'Eşyalı Kiralık Stüdyo',
    location: 'İzmir, Alsancak',
    price: 18000,
    type: 'Kiralık',
    rooms: '1+0',
    area: 45,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=60'
    ],
    features: ['Full Eşyalı', 'Kordon\'a Yakın', 'Klima', 'Wi-Fi Dahil'],
    description: 'Alsancak Kordon\'a 2 dakika yürüme mesafesinde, tüm ihtiyaçlarınız düşünülerek tasarlanmış şık stüdyo daire.',
    agent: {
      name: 'Deniz Arı',
      phone: '+90 544 666 77 88',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60'
    }
  }
];
