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
import { WhatsappIcon, WhatsappIconWhite } from "@/components/icon";
import img from "../data/images/iphone/iphone16promax-white1.jpg";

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
            Delhi&apos;s #1 Premium Mobile Store
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-[96px] font-bold text-[#1d1d1f] tracking-tighter leading-none mb-6">
            Mobile
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#1d1d1f] via-[#555] to-[#1d1d1f] pr-1">
              Store
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-[#6e6e73] font-light tracking-wide mb-4">
            Premium Phones. Trusted Deals.
          </p>
          <p className="text-base text-[#86868b] mb-10 max-w-lg mx-auto leading-relaxed">
            Discover the latest iPhones, top Android flagships, certified
            refurbished devices, and premium accessories — all at the best
            prices in Delhi.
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
              <WhatsappIcon />
              Ask on WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto">
            {[
              { num: "10,000+", label: "Happy Customers" },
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
              Why Mobile Store
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
              The Mobile Store difference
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
                  <div className="flex gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full text-sm font-medium hover:bg-[#1ebe59] transition-all duration-300 hover:scale-105">
                    <WhatsappIconWhite />
                    <Link
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=I want to buy iPhone 16 Pro Max`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=""
                    >
                      Buy on WhatsApp
                    </Link>
                  </div>
                </div>
              </div>
              <div className="relative h-72 md:h-full min-h-85">
                <Image
                  src={img.src}
                  alt="iPhone 16 Pro Max"
                  fill
                  className="object-contain"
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
              <WhatsappIconWhite />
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
