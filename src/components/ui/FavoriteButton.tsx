"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import { toast } from "react-hot-toast";

interface FavoriteButtonProps {
  propertyId: string;
  className?: string;
  size?: number;
}

export default function FavoriteButton({
  propertyId,
  className = "",
  size = 24,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites();
  const favorite = isFavorite(propertyId);

  // Avoid hydration mismatch or flash by not rendering until loaded (or render outline)
  // But purely client-side rendering is safer for local storage dependant UI
  if (!isLoaded) {
    return (
      <button
        className={`${className} p-2 rounded-full bg-white/80 hover:bg-white transition-all shadow-md`}
      >
        <Heart size={size} className="text-gray-400" />
      </button>
    );
  }

  return (
    <button
      onClick={(e) => {
        toggleFavorite(propertyId, e);
        if (favorite) {
          toast.success("Favorilerden Çıkarıldı ❌", {
            icon: "🗑️",
            style: {
              border: "1px solid #EF4444",
              padding: "16px",
              color: "#EF4444",
            },
          });
        } else {
          toast.success("Favorilere Eklendi ✅", {
            style: {
              border: "1px solid #22C55E",
              padding: "16px",
              color: "#15803D",
            },
          });
        }
      }}
      className={`${className} p-2 rounded-full transition-all shadow-md hover:scale-110 active:scale-95 group ${
        favorite ? "bg-red-50" : "bg-white/80 hover:bg-white"
      }`}
      aria-label={favorite ? "Favorilerden çıkar" : "Favorilere ekle"}
    >
      <Heart
        size={size}
        className={`transition-colors duration-300 ${
          favorite
            ? "fill-red-600 text-red-600"
            : "text-gray-500 group-hover:text-red-500"
        }`}
      />
    </button>
  );
}
