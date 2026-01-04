"use client";

import { useState } from 'react';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative h-[400px] md:h-[500px] w-full rounded-xl overflow-hidden shadow-lg">
        <img 
          src={activeImage} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((img, index) => (
          <button 
            key={index} 
            onClick={() => setActiveImage(img)}
            className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
              activeImage === img ? 'border-blue-600 opacity-100' : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img 
              src={img} 
              alt={`${title} - ${index + 1}`} 
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
