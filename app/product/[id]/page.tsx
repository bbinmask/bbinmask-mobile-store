"use client";

import { type Product } from "@/types/product.type";
import { products, WHATSAPP_NUMBER } from "@/data/products";
import { notFound, useParams } from "next/navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import {
  CheckCircle,
  Info,
  Shield,
  Truck,
  Star,
  Heart,
  Zap,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { formatPrice } from "@/utils/format";
import Link from "next/link";
import { WhatsappIconWhite } from "@/components/icon";

type Tab = "about" | "specs" | "delivery";

export default function ProductDetailPage() {
  const { id } = useParams();

  const product: Product | undefined = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const [selectedVariantId, setSelectedVariantId] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("about");
  const [liked, setLiked] = useState(false);
  const [priceKey, setPriceKey] = useState(0);
  const [showSticky, setShowSticky] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Initialise to first variant
  useEffect(() => {
    if (product?.variants?.length) {
      setSelectedVariantId(product.variants[0].id);
    }
  }, [product]);

  // Sticky CTA detection
  useEffect(() => {
    const onScroll = () => {
      if (!ctaRef.current) return;
      setShowSticky(ctaRef.current.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId,
  );

  const handleColorChange = (variantId: string) => {
    setSelectedVariantId(variantId);
    setPriceKey((k) => k + 1);
  };

  if (!product || !selectedVariant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Price comes directly from the selected variant
  const currentPrice = selectedVariant.price;
  const isAvailable = selectedVariant.inStock;
  const storageLabel = selectedVariant.storage;

  const conditionClasses = {
    New: "bg-black text-white",
    Refurbished: "bg-[#e8f4fd] text-[#0066cc]",
    Used: "bg-[#f5f5f7] text-[#6e6e73]",
  } as const;

  const conditionColor =
    conditionClasses[product.condition as keyof typeof conditionClasses] ||
    "bg-[#f5f5f7] text-[#6e6e73]";

  const waMsg = encodeURIComponent(
    `Hi Mobile Store! I want to buy the ${product.name} (${selectedVariant.color.name}, ${storageLabel}) for ${formatPrice(currentPrice)}. Please share more details.`,
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;

  return (
    <div className="min-h-screen pt-1 bg-white font-sans text-[#1d1d1f]">
      <section className="pb-12 bg-white">
        <div className="max-w-7xl py-2 mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-6 items-start">
            {/* ── LEFT ── */}
            <div className="animate-[fadeSlideLeft_.5s_.08s_cubic-bezier(.22,1,.36,1)_both] w-full overflow-x-hidden">
              <ProductGallery
                images={[...selectedVariant.color.images, ...product.images]}
                name={product.name}
                badge={product.badge}
              />

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2.5 mt-5">
                {[
                  { icon: Shield, label: "Genuine" },
                  { icon: CheckCircle, label: "Verified" },
                  { icon: Truck, label: "Safe Delivery" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-1.5 bg-[#f9f9f9] rounded-2xl p-3.5 border border-transparent hover:border-[#e0e0e0] hover:-translate-y-px hover:shadow-sm transition-all duration-200 text-center"
                  >
                    <item.icon size={18} />
                    <span className="text-[11px] text-[#6e6e73] font-medium leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT ── */}
            <div className="flex flex-col animate-[fadeSlideRight_.5s_.12s_cubic-bezier(.22,1,.36,1)_both]">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-[11px] font-semibold bg-[#f5f5f7] text-[#6e6e73] px-3 py-1.5 rounded-full capitalize tracking-wide">
                  {product.category === "iphone" ? "iPhone" : product.category}
                </span>
                <span
                  className={`text-[11px] font-semibold px-3 py-1.5 rounded-full tracking-wide ${conditionColor}`}
                >
                  {product.condition}
                </span>
                <span
                  className={`text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 ${
                    isAvailable
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isAvailable ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
                  />
                  {isAvailable ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <h1 className="text-[clamp(28px,5vw,38px)] font-bold text-[#1d1d1f] tracking-tight leading-[1.08] mb-3">
                {product.name}
              </h1>

              {/* Stars */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="text-[13px] text-[#86868b]">
                  {product.rating} · {product.reviews} reviews
                </span>
              </div>

              <p className="text-[15px] text-[#6e6e73] leading-relaxed font-light mb-5">
                {product.shortDescription}
              </p>

              {/* Price — animates on variant change */}
              <div
                key={priceKey}
                className="flex items-baseline gap-3 mb-6 animate-[priceFlip_.22s_ease_both]"
              >
                <span className="text-[34px] font-bold text-[#1d1d1f] tracking-tight">
                  {formatPrice(currentPrice)}
                </span>
              </div>

              {/* Color selector */}
              {product.variants.length > 1 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[11px] font-bold text-[#1d1d1f] tracking-[.08em] uppercase">
                      Color
                    </p>
                    <span className="text-[13px] text-[#86868b]">
                      {selectedVariant.color.name}
                    </span>
                  </div>
                  <div className="flex gap-2.5">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => handleColorChange(v.id)}
                        title={v.color.name}
                        className={`relative w-10 h-10 rounded-full p-0.5 border-[2.5px] transition-all duration-200 hover:scale-110 ${
                          selectedVariantId === v.id
                            ? "border-black scale-105"
                            : "border-transparent hover:border-[#ccc]"
                        }`}
                      >
                        <div
                          className="w-full h-full rounded-full shadow-inner border border-black/10"
                          style={{ background: v.color.hex }}
                        />
                        {selectedVariantId === v.id && (
                          <div className="absolute -inset-1 rounded-full ring-2 ring-black pointer-events-none" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Storage — read-only display (string per variant) */}
              <div className="mb-6">
                <p className="text-[11px] font-bold text-[#1d1d1f] tracking-[.08em] uppercase mb-3">
                  Storage
                </p>
                <div className="inline-flex items-center px-4 py-2.5 rounded-2xl border border-black bg-white shadow-[0_0_0_1px_black]">
                  <span className="text-[13px] font-semibold text-black">
                    {storageLabel}
                  </span>
                </div>
              </div>

              {/* CTA buttons */}
              <div ref={ctaRef} className="flex gap-2 mb-5">
                <Link
                  href={isAvailable ? whatsappUrl : "#"}
                  target={isAvailable ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[15px] font-semibold text-white transition-all duration-250 active:scale-[.97] ${
                    isAvailable
                      ? "bg-[#25D366] hover:bg-[#1ebe59] hover:-translate-y-0.5 shadow-lg shadow-green-200/60"
                      : "bg-[#d2d2d7] cursor-not-allowed"
                  }`}
                >
                  <WhatsappIconWhite />
                  {isAvailable ? "Buy on WhatsApp" : "Unavailable"}
                </Link>
                <Link
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20iPhone%20Hub!%20I%20want%20to%20enquire%20about%20${encodeURIComponent(product.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-[14px] font-medium hover:bg-[#e8e8ed] transition-colors"
                >
                  Ask
                </Link>
                <button
                  onClick={() => setLiked((l) => !l)}
                  className={`w-13 h-13 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 ${
                    liked
                      ? "bg-red-50 text-red-500"
                      : "bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e8e8ed]"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart size={18} className={liked ? "fill-red-500" : ""} />
                </button>
              </div>

              {/* Out-of-stock notice */}
              {!isAvailable && (
                <div className="flex items-start gap-2.5 p-3.5 mb-5 bg-red-50 text-red-700 rounded-2xl border border-red-100 text-[13px]">
                  <Info size={16} className="mt-0.5 shrink-0" />
                  This config ({selectedVariant.color.name}, {storageLabel}) is
                  out of stock. WhatsApp us for pre-orders.
                </div>
              )}

              {/* Delivery strip */}
              <div className="flex items-center gap-3 p-4 mb-6 rounded-2xl bg-[#f9f9f9] border border-[#f0f0f0]">
                <div className="w-9 h-9 rounded-xl bg-black flex items-center justify-center shrink-0">
                  <Zap size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#1d1d1f]">
                    Fast delivery — Delhi
                  </p>
                  <p className="text-[12px] text-[#86868b] mt-0.5">
                    Same-day or next-day. WhatsApp us to confirm.
                  </p>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-[#f0f0f0] mb-5">
                <div className="flex gap-0">
                  {(["about", "specs", "delivery"] as Tab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`relative pb-2.5 mr-6 text-[13px] font-medium transition-colors duration-200 capitalize
                        ${activeTab === tab ? "text-[#1d1d1f]" : "text-[#86868b] hover:text-[#555]"}
                        after:absolute after:-bottom-px after:left-0 after:right-0 after:h-0.5 after:bg-black after:rounded-full
                        after:transition-transform after:duration-250 after:origin-left
                        ${activeTab === tab ? "after:scale-x-100" : "after:scale-x-0"}`}
                    >
                      {tab === "delivery"
                        ? "Delivery & Warranty"
                        : tab === "specs"
                          ? "Specifications"
                          : "About"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab content */}
              <div
                key={activeTab}
                className="animate-[tabReveal_.2s_ease_both]"
              >
                {activeTab === "about" && (
                  <p className="text-[14px] text-[#6e6e73] leading-[1.75] font-light">
                    {product.description}
                  </p>
                )}

                {activeTab === "specs" && (
                  <div className="border border-[#f0f0f0] rounded-2xl overflow-hidden">
                    {product.specs.map((spec, i) => (
                      <div
                        key={spec.label}
                        className={`flex items-center justify-between px-5 py-3.5 text-[13px] hover:bg-[#f9f9f9] transition-colors ${
                          i < product.specs.length - 1
                            ? "border-b border-[#f5f5f7]"
                            : ""
                        }`}
                      >
                        <span className="text-[#86868b]">{spec.label}</span>
                        <span className="font-semibold text-[#1d1d1f]">
                          {spec.label === "Storage" ? storageLabel : spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "delivery" && (
                  <div className="space-y-3">
                    {[
                      {
                        icon: Truck,
                        title: "Local Delivery",
                        desc: "Same-day or next-day within Delhi. WhatsApp to confirm.",
                      },
                      {
                        icon: Shield,
                        title: "Genuine Products",
                        desc: "Every device verified before dispatch. Zero counterfeits.",
                      },
                      {
                        icon: CheckCircle,
                        title: "6-Month Warranty",
                        desc: "Refurbished devices carry our in-store warranty. New devices get brand warranty.",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex gap-3 p-4 bg-[#f9f9f9] rounded-2xl border border-[#f0f0f0]"
                      >
                        <div className="w-9 h-9 rounded-xl bg-white border border-[#e8e8ed] flex items-center justify-center shrink-0">
                          <item.icon size={16} className="text-[#1d1d1f]" />
                        </div>
                        <div>
                          <p className="text-[13px] font-semibold text-[#1d1d1f] mb-0.5">
                            {item.title}
                          </p>
                          <p className="text-[12px] text-[#86868b] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="py-16 bg-[#f5f5f7] border-t border-[#f0f0f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <p className="text-[11px] font-bold tracking-[.08em] uppercase text-[#86868b] mb-1.5">
              You might also like
            </p>
            <h2 className="text-[22px] md:text-[28px] font-semibold tracking-tight text-[#1d1d1f] mb-8">
              More from{" "}
              {product.category === "iphone" ? "iPhones" : product.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p, i) => (
                <div
                  key={p.id}
                  style={{ animationDelay: `${i * 80}ms` }}
                  className="animate-[fadeUp_.5s_ease_both]"
                >
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />

      {/* ── Sticky CTA ── */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 transition-transform duration-350 ease-[cubic-bezier(.22,1,.36,1)] ${
          showSticky ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="backdrop-blur-xl bg-white/85 border-t border-[#e0e0e0] shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            <div className="hidden sm:block min-w-0">
              <p className="text-[14px] font-semibold text-[#1d1d1f] truncate">
                {product.name}
              </p>
              <p className="text-[12px] text-[#86868b] truncate">
                {selectedVariant.color.name} · {storageLabel}
              </p>
            </div>
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-[17px] font-bold text-[#1d1d1f]">
                {formatPrice(currentPrice)}
              </span>
              <Link
                href={isAvailable ? whatsappUrl : "#"}
                target={isAvailable ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold text-white transition-all duration-200 active:scale-95 ${
                  isAvailable
                    ? "bg-[#25D366] hover:bg-[#1ebe59]"
                    : "bg-[#d2d2d7] cursor-not-allowed"
                }`}
              >
                <WhatsappIconWhite />
                <span className="hidden sm:inline">Buy on WhatsApp</span>
                <span className="sm:hidden">Buy</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
