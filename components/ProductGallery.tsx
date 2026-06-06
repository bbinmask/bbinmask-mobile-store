"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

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
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const goTo = useCallback(
    (idx: number) => {
      if (idx === active || fading) return;
      setFading(true);
      setTimeout(() => {
        setActive(idx);
        setFading(false);
      }, 180);
    },
    [active, fading],
  );

  const prev = () => goTo((active - 1 + images.length) % images.length);
  const next = () => goTo((active + 1) % images.length);

  /* Keyboard navigation */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
        if (e.key === "Escape") setLightbox(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  /* Touch / drag swipe */
  const onPointerDown = (e: React.PointerEvent) => setDragStart(e.clientX);
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStart === null) return;
    const delta = e.clientX - dragStart;
    if (delta > 40) prev();
    if (delta < -40) next();
    setDragStart(null);
  };

  const handleMouseEnter = (i: number) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      goTo(i);
    }, 100);
  };
  return (
    <>
      <div className="space-y-2 select-none">
        {/* ── Main image ── */}
        <div
          className="relative aspect-square max-h-[calc(100vh-10rem)] min-h-48 rounded-3xl overflow-hidden bg-linear-to-b from-[#f9f9f9] to-[#efefef] cursor-zoom-in gallery-zoom-wrap"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onClick={() => setLightbox(true)}
        >
          <Image
            width={500}
            height={500}
            src={images[active]}
            alt={`${name} – view ${active + 1}`}
            className={`w-full h-full object-cover aspect-square transition-opacity duration-200 ${
              fading ? "opacity-0" : "opacity-100"
            }`}
            draggable={false}
          />

          {/* Badge */}
          {badge && (
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
              ✦ {badge}
            </div>
          )}

          {/* Expand icon */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(true);
            }}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity shadow-sm"
            aria-label="Fullscreen"
          >
            <Expand size={15} />
          </button>

          {/* Prev / Next arrows (only when >1 image) */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white hover:scale-105 transition-all"
                aria-label="Previous"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white hover:scale-105 transition-all"
                aria-label="Next"
              >
                <ChevronRight size={17} />
              </button>
            </>
          )}

          {/* Dot indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    goTo(i);
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    i === active
                      ? "w-5 h-1.5 bg-black"
                      : "w-1.5 h-1.5 bg-black/30"
                  }`}
                  aria-label={`View ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* ── Thumbnails ── */}
        {images.length > 1 && (
          <div className="flex gap-2.5 p-1.5 overflow-x-auto scrollbar-hide">
            {images.map((img, i) => (
              <button
                key={i}
                onMouseEnter={() => handleMouseEnter(i)}
                onClick={() => goTo(i)}
                className={`relative shrink-0 w-18 h-18 sm:w-14 sm:h-14 lg:w-18 lg:h-18 rounded-2xl overflow-hidden bg-[#f5f5f7] border-2 transition-all duration-200 ${
                  i === active
                    ? "border-black/60 shadow-md scale-105"
                    : "border-transparent hover:border-black/60 hover:scale-105"
                }`}
                aria-label={`View image ${i + 1}`}
              >
                <Image
                  width={500}
                  height={500}
                  src={img}
                  alt={`${name} thumbnail ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Lightbox ── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-200 bg-black/95 flex items-center justify-center animate-fade-in"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={() => setLightbox(false)}
            aria-label="Close"
          >
            <X size={20} />
          </button>

          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <Image
            width={500}
            height={500}
            src={images[active]}
            alt={name}
            className={`max-h-[85vh] max-w-[85vw] object-cover rounded-2xl transition-opacity duration-200 ${
              fading ? "opacity-0" : "opacity-100"
            }`}
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {active + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
