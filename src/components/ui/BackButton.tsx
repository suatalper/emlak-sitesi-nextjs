"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center gap-2 text-white/90 hover:text-white bg-black/20 hover:bg-black/40 backdrop-blur-sm px-4 py-2 rounded-lg transition-all duration-300 mb-6 font-medium"
    >
      <ChevronLeft className="w-5 h-5" />
      <span>Listeye Dön</span>
    </button>
  );
}
