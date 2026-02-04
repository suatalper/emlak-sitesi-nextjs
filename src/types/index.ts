export type PropertyCategory =
  | "Ada Dükkanı"
  | "Plaza Katı"
  | "Depo"
  | "Komple Bina";

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: "Satılık" | "Kiralık";
  category: PropertyCategory;
  area: number;
  ceilingHeight: number; // in meters
  islandNumber: string; // e.g., "14. Ada"
  truckAccess: boolean;
  freightElevator: boolean;
  heating: string;
  dues: number; // Aidat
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
