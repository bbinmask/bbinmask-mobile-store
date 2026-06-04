import Link from "next/link";
import Image from "next/image";
import { products, categories, WHATSAPP_NUMBER } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ReviewsMarquee from "@/components/ReviewsMarquee";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Shield,
  Zap,
  RefreshCw,
  Headphones,
  ChevronRight,
} from "lucide-react";

const featuredProducts = products.filter((p) => p.featured);

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-white pt-16">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Subtle gradient blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-60 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-60" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#f5f5f7] text-[#1d1d1f] text-xs font-semibold px-4 py-2 rounded-full mb-8 border border-[#d2d2d7]">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Khatima&apos;s #1 Premium Mobile Store
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-[96px] font-bold text-[#1d1d1f] tracking-tighter leading-none mb-6">
            iPhone
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#1d1d1f] via-[#555] to-[#1d1d1f] pr-1">
              Hub
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-[#6e6e73] font-light tracking-wide mb-4">
            Premium Phones. Trusted Deals.
          </p>
          <p className="text-base text-[#86868b] mb-10 max-w-lg mx-auto leading-relaxed">
            Discover the latest iPhones, top Android flagships, certified
            refurbished devices, and premium accessories — all at the best
            prices in Khatima.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full text-base font-medium hover:bg-gray-800 transition-all duration-300 hover:scale-105 shadow-xl shadow-black/20"
            >
              Browse Collection
              <ArrowRight size={18} />
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20iPhone%20Hub!%20I%20want%20to%20enquire%20about%20your%20products.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 bg-[#f5f5f7] text-[#1d1d1f] rounded-full text-base font-medium hover:bg-[#e8e8ed] transition-all duration-300 hover:scale-105"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 text-[#25D366]"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Ask on WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto">
            {[
              { num: "500+", label: "Happy Customers" },
              { num: "100%", label: "Genuine Products" },
              { num: "6 Mo.", label: "Warranty" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-[#1d1d1f]">{stat.num}</p>
                <p className="text-xs text-[#86868b] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-8 bg-linear-to-b from-transparent to-[#86868b]" />
          <div className="w-1.5 h-1.5 bg-[#86868b] rounded-full" />
        </div>
      </section>

      {/* ─── CATEGORIES ─── */}
      <section className="py-24 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-[#6e6e73] tracking-widest uppercase mb-3">
              Shop by Category
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-[#1d1d1f] tracking-tight">
              Find your perfect device
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group bg-white rounded-3xl p-6 border border-[#f0f0f0] hover:border-slate-400/30 hover:shadow-xl transition-all duration-400 hover:-translate-y-1"
              >
                <div className="text-3xl mb-4">
                  <Image
                    className="h-8 w-8"
                    width={500}
                    height={500}
                    src={cat.icon}
                    alt={cat.label}
                  />
                </div>
                <h3 className="font-semibold text-[#1d1d1f] text-base">
                  {cat.label}
                </h3>
                <p className="text-sm text-[#6e6e73] mt-1">{cat.subtitle}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-[#86868b]">
                    {cat.count} products
                  </span>
                  <ChevronRight
                    size={16}
                    className="text-[#86868b] group-hover:text-black group-hover:translate-x-1 transition-all duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-semibold text-[#6e6e73] tracking-widest uppercase mb-3">
                Featured
              </p>
              <h2 className="text-3xl md:text-5xl font-semibold text-[#1d1d1f] tracking-tight">
                Top picks for you
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden md:flex items-center gap-1.5 text-sm font-medium text-[#0066cc] hover:text-[#004fa3] transition-colors"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 border border-black text-black rounded-full text-sm font-medium hover:bg-black hover:text-white transition-all duration-300"
            >
              View all products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-24 bg-[#1d1d1f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-[#86868b] tracking-widest uppercase mb-3">
              Why iPhone Hub
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
              The iPhone Hub difference
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "100% Genuine",
                desc: "Every product verified for authenticity. Zero counterfeits, guaranteed.",
              },
              {
                icon: Zap,
                title: "Instant Response",
                desc: "WhatsApp us and get a reply within minutes. Fast, friendly service.",
              },
              {
                icon: RefreshCw,
                title: "6 Month Warranty",
                desc: "All refurbished devices come with our 6-month store warranty.",
              },
              {
                icon: Headphones,
                title: "Expert Guidance",
                desc: "Not sure what to buy? Our team will help you choose the perfect device.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5">
                  <item.icon size={22} className="text-white" />
                </div>
                <h3 className="font-semibold text-white text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#86868b] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HERO PRODUCT SPOTLIGHT ─── */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-[2.5rem] bg-[#f5f5f7] overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0 items-center">
              <div className="p-10 md:p-16">
                <span className="text-xs font-bold text-[#0066cc] tracking-widest uppercase">
                  Most Popular
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] tracking-tight mt-3 leading-tight">
                  iPhone 16
                  <br />
                  Pro Max
                </h2>
                <p className="text-[#6e6e73] mt-4 leading-relaxed">
                  Titanium. A18 Pro. The most powerful iPhone ever. Experience
                  the pinnacle of smartphone engineering.
                </p>
                <p className="text-3xl font-bold text-[#1d1d1f] mt-6">
                  ₹1,59,900
                </p>
                <div className="mt-8 flex gap-3">
                  <Link
                    href="/product/iphone-16-pro-max"
                    className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-all duration-300 hover:scale-105"
                  >
                    View Details
                  </Link>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=I want to buy iPhone 16 Pro Max`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#25D366] text-white rounded-full text-sm font-medium hover:bg-[#1ebe59] transition-all duration-300 hover:scale-105"
                  >
                    Buy on WhatsApp
                  </a>
                </div>
              </div>
              <div className="relative h-72 md:h-full min-h-85">
                <Image
                  src="https://images.unsplash.com/photo-1695048133142-1a20484429be?w=800&q=80"
                  alt="iPhone 16 Pro Max"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <ReviewsMarquee />

      {/* ─── CTA BANNER ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#1d1d1f] tracking-tight mb-4">
            Ready to upgrade?
          </h2>
          <p className="text-lg text-[#6e6e73] font-light mb-10">
            Chat with us on WhatsApp for the best price, fastest service, and
            expert advice — anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20iPhone%20Hub!%20I%27d%20like%20to%20enquire%20about%20your%20products.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-8 py-4 bg-[#25D366] text-white rounded-full text-base font-medium hover:bg-[#1ebe59] transition-all duration-300 hover:scale-105 shadow-xl shadow-green-200"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us Now
            </a>
            <Link
              href="/products"
              className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-black text-black rounded-full text-base font-medium hover:bg-black hover:text-white transition-all duration-300 hover:scale-105"
            >
              Browse Products
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
