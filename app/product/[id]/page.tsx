import { products, WHATSAPP_NUMBER } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import { ArrowLeft, CheckCircle, Shield, Truck } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

// 1. Generate Dynamic SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | iPhone Hub`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0] }],
    },
  };
}

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hi iPhone Hub! I want to buy ${product.name} (${product.price}). Please share more details.`,
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  const conditionColor = {
    New: "bg-black text-white",
    Refurbished: "bg-[#e8f4fd] text-[#0066cc]",
    Used: "bg-[#f5f5f7] text-[#6e6e73]",
  }[product.condition];

  // 2. JSON-LD for Google Rich Snippets (Products)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    offers: {
      "@type": "Offer",
      price: product.price.replace(/[^0-9]/g, ""),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `https://yourdomain.com/product/${product.id}`, // Update with actual domain
    },
  };

  return (
    <>
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="pt-20 pb-0 bg-white border-b border-[#f0f0f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-2 text-sm text-[#6e6e73]">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-black transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-[#1d1d1f] font-medium truncate">
            {product.name}
          </span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-[#6e6e73] hover:text-black transition-colors mb-8 group"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Interactive Image Gallery */}
            <div>
              <ProductGallery
                images={product.images}
                name={product.name}
                badge={product.badge}
              />

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[
                  { icon: Shield, label: "Genuine Product" },
                  { icon: CheckCircle, label: "Verified Quality" },
                  { icon: Truck, label: "Safe Delivery" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-1.5 bg-[#f5f5f7] rounded-2xl p-4 text-center border border-transparent hover:border-[#d2d2d7] transition-colors"
                  >
                    <item.icon size={20} className="text-[#1d1d1f]" />
                    <span className="text-xs text-[#6e6e73] font-medium leading-tight mt-1">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Info */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold text-[#6e6e73] bg-[#f5f5f7] px-3 py-1.5 rounded-full capitalize tracking-wide">
                  {product.category === "iphone"
                    ? "iPhone"
                    : product.category.charAt(0).toUpperCase() +
                      product.category.slice(1)}
                </span>
                <span
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full tracking-wide ${conditionColor}`}
                >
                  {product.condition}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-[#1d1d1f] tracking-tight leading-tight mb-4">
                {product.name}
              </h1>

              <p className="text-lg text-[#6e6e73] font-light leading-relaxed mb-6">
                {product.shortDescription}
              </p>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl font-bold text-[#1d1d1f]">
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-[#86868b] line-through">
                    {product.originalPrice}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-sm font-semibold text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded-full">
                    Save{" "}
                    {Math.round(
                      ((parseInt(product.originalPrice.replace(/[^0-9]/g, "")) -
                        parseInt(product.price.replace(/[^0-9]/g, ""))) /
                        parseInt(
                          product.originalPrice.replace(/[^0-9]/g, ""),
                        )) *
                        100,
                    )}
                    %
                  </span>
                )}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-8 py-4 bg-[#25D366] text-white rounded-full text-base font-semibold hover:bg-[#1ebe59] transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-green-200/50 flex-1"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 shrink-0"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Buy on WhatsApp
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20iPhone%20Hub!%20I%20want%20to%20enquire%20about%20${encodeURIComponent(product.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-[#f5f5f7] text-[#1d1d1f] border border-transparent rounded-full text-base font-medium hover:bg-white hover:border-[#d2d2d7] hover:shadow-sm transition-all duration-300"
                >
                  Ask a Question
                </a>
              </div>

              <div className="mb-10">
                <h3 className="text-sm font-semibold text-[#1d1d1f] tracking-widest uppercase mb-4">
                  About this product
                </h3>
                <p className="text-[#6e6e73] leading-relaxed text-[15px]">
                  {product.description}
                </p>
              </div>

              {/* Elevated Specs UI */}
              <div>
                <h3 className="text-sm font-semibold text-[#1d1d1f] tracking-widest uppercase mb-4">
                  Specifications
                </h3>
                <div className="border border-[#f0f0f0] rounded-2xl overflow-hidden bg-white shadow-sm">
                  {product.specs.map((spec, i) => (
                    <div
                      key={spec.label}
                      className={`flex items-center justify-between px-6 py-4 transition-colors hover:bg-[#f9f9f9] ${
                        i !== product.specs.length - 1
                          ? "border-b border-[#f0f0f0]"
                          : ""
                      }`}
                    >
                      <span className="text-[15px] text-[#6e6e73] font-medium">
                        {spec.label}
                      </span>
                      <span className="text-[15px] text-[#1d1d1f] font-semibold text-right ml-4">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Sticky CTA (mobile) ─── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/90 backdrop-blur-md border-t border-[#f0f0f0] px-4 py-3 pb-safe">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-[#25D366] text-white rounded-full text-base font-semibold shadow-lg shadow-green-200/50"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Buy on WhatsApp – {product.price}
        </a>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-20 bg-[#f5f5f7] pb-32 lg:pb-24 border-t border-[#f0f0f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-[#1d1d1f] tracking-tight mb-8">
              You might also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
