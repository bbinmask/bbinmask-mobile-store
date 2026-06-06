import Link from "next/link";
import { Product } from "@/types/product.type";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { formatPrice } from "@/utils/format";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const conditionColors: Record<string, string> = {
  New: "bg-black text-white",
  Refurbished: "bg-[#e8f4fd] text-[#0066cc]",
  Used: "bg-[#f5f5f7] text-[#6e6e73]",
};

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const defaultVariant = product.variants?.[0];
  const imageSrc = product.banner;

  return (
    <Link href={`/product/${product.id}`} className="block group">
      <div
        className="bg-white rounded-3xl overflow-hidden border border-[#f0f0f0] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-[#e0e0e0] cursor-pointer"
        style={{ transitionDelay: `${index * 30}ms` }}
      >
        {/* Image */}
        <div className="relative aspect-4/3 bg-[#f5f5f7] overflow-hidden">
          <Image
            width={1000}
            height={1000}
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {product.badge && (
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm text-black text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
              <Sparkles size={10} />
              {product.badge}
            </div>
          )}

          <div
            className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
              conditionColors[product.condition] ||
              "bg-[#f5f5f7] text-[#6e6e73]"
            }`}
          >
            {product.condition}
          </div>

          {/* Hover shine overlay */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-[#1d1d1f] text-base leading-snug truncate">
                {product.name}
              </h3>
              <p className="text-sm text-[#6e6e73] mt-1 line-clamp-2 leading-relaxed">
                {product.shortDescription}
              </p>
            </div>
            <div className="shrink-0 w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300 mt-0.5">
              <ArrowUpRight size={15} />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-[#1d1d1f]">
                {formatPrice(product.variants[0].price)}
              </span>
              {product.basePrice > 0 && (
                <span className="text-sm text-[#86868b] line-through ml-2">
                  {formatPrice(product.basePrice)}
                </span>
              )}
            </div>
            <span className="text-xs text-[#6e6e73] bg-[#f5f5f7] px-2.5 py-1 rounded-full capitalize">
              {product.category === "iphone"
                ? "iPhone"
                : product.category.charAt(0).toUpperCase() +
                  product.category.slice(1)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
