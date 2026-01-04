export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: 'Satılık' | 'Kiralık';
  rooms: string;
  area: number;
  imageUrl: string;
  images: string[];
  features: string[];
  description: string;
  agent: {
    name: string;
    phone: string;
    image: string;
  };
}
