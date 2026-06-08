"use client";
import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { Search, SlidersHorizontal } from "lucide-react";

const categoryOptions = [
  { id: "all", label: "All Products" },
  { id: "iphone", label: "iPhones" },
  { id: "android", label: "Android" },
  { id: "refurbished", label: "Refurbished" },
  { id: "accessories", label: "Accessories" },
];

const conditionOptions = [
  { id: "all", label: "All Conditions" },
  { id: "New", label: "New" },
  { id: "Refurbished", label: "Refurbished" },
  { id: "Used", label: "Used" },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "all";

  const [condition, setCondition] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filtered = useMemo(() => {
    let result = [...products];
    if (category !== "all")
      result = result.filter((p) => p.category === category);
    if (condition !== "all")
      result = result.filter((p) => p.condition === condition);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q),
      );
    }
    if (sortBy === "price-asc") {
      result = result.sort((a, b) => {
        const aPrice = parseInt(a.basePrice.toString().replace(/[^0-9]/g, ""));
        const bPrice = parseInt(b.basePrice.toString().replace(/[^0-9]/g, ""));
        return aPrice - bPrice;
      });
    } else if (sortBy === "price-desc") {
      result = result.sort((a, b) => {
        const aPrice = parseInt(a.basePrice.toString().replace(/[^0-9]/g, ""));
        const bPrice = parseInt(b.basePrice.toString().replace(/[^0-9]/g, ""));
        return bPrice - aPrice;
      });
    }
    return result;
  }, [condition, search, sortBy, searchParams]);

  const handleCategoryClick = (catId: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (catId === "all") {
      params.delete("category");
    } else {
      params.set("category", catId);
    }

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, "", newUrl);
  };

  return (
    <>
      {/* Header */}
      <section className="pt-8 bg-white border-b border-[#f0f0f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-[#6e6e73] tracking-widest uppercase mb-2">
            Our Collection
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-[#1d1d1f] tracking-tight mb-4">
            All Products
          </h1>
          <p className="text-[#6e6e73] text-lg font-light">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}{" "}
            available
          </p>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-10">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]"
              />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#f5f5f7] rounded-2xl text-sm text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:ring-2 focus:ring-black/20 transition-all"
              />
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 flex-wrap">
              {categoryOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleCategoryClick(opt.id)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    category === opt.id
                      ? "bg-black text-white shadow-md"
                      : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={15} className="text-[#86868b]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm bg-[#f5f5f7] rounded-xl px-3 py-2.5 text-[#1d1d1f] focus:outline-none"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Condition filter */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {conditionOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setCondition(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                  condition === opt.id
                    ? "bg-black text-white border-black"
                    : "bg-white text-[#6e6e73] border-[#d2d2d7] hover:border-black hover:text-black"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-5xl mb-4">🔍</p>
              <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2">
                No products found
              </h3>
              <p className="text-[#6e6e73]">
                Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
