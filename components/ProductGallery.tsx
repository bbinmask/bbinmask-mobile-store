"use client";
import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  name: string;
  badge?: string;
}

export default function ProductGallery({
  images,
  name,
  badge,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      {/* Main Image - Portrait 9:16 orientation for premium branding */}
      <div className="relative aspect-9/16 sm:aspect-4/5 max-h-150 rounded-3xl overflow-hidden bg-linear-to-b from-[#f9f9f9] to-[#f0f0f0] flex items-center justify-center">
        <Image
          src={activeImage}
          alt={name}
          fill
          className="object-contain p-4 transition-opacity duration-500"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {badge && (
          <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-sm text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
            ✦ {badge}
          </div>
        )}
      </div>

      {/* Thumbnail row */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(img)}
              className={`relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden bg-[#f5f5f7] border-2 transition-all ${
                activeImage === img
                  ? "border-black"
                  : "border-transparent hover:border-[#d2d2d7]"
              }`}
              aria-label={`View image ${i + 1} of ${name}`}
            >
              <Image
                src={img}
                alt={`${name} thumbnail ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
