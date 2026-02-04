"use client";

import PrintButton from "@/components/ui/PrintButton";
import FavoriteButton from "@/components/ui/FavoriteButton";

interface ActionButtonsProps {
  propertyId: string;
}

export default function ActionButtons({ propertyId }: ActionButtonsProps) {
  return (
    <div className="flex items-center gap-3">
      <PrintButton />
      <FavoriteButton
        propertyId={propertyId}
        className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md"
      />
    </div>
  );
}
