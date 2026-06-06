import React from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Arjun Sharma",
    location: "Khatima",
    text: "Got my iPhone 14 Pro in perfect condition. Genuine product and super fast delivery!",
    rating: 5,
  },
  {
    name: "Priya Singh",
    location: "Tanakpur",
    text: "Best mobile store in the area. The refurbished iPhone feels brand new. Very happy!",
    rating: 5,
  },
  {
    name: "Rahul Bisht",
    location: "Haldwani",
    text: "Excellent service and very competitive prices. WhatsApp response was instant. Highly recommend!",
    rating: 5,
  },
  {
    name: "Sneha Joshi",
    location: "Champawat",
    text: "My go-to store for all phone needs. Staff is knowledgeable and honest about products.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    location: "Pithoragarh",
    text: "Bought an Android flagship at a great price. Packaging was premium and delivery was quick.",
    rating: 5,
  },
  {
    name: "Kavya Negi",
    location: "Khatima",
    text: "The iPhone Hub team helped me choose the perfect phone within my budget. Amazing experience.",
    rating: 5,
  },
  {
    name: "Deepak Rawat",
    location: "Lohaghat",
    text: "Trustworthy store. Got a 6-month warranty on my refurbished iPhone 13. Zero issues so far.",
    rating: 5,
  },
  {
    name: "Meera Pandey",
    location: "Almora",
    text: "Clean store, genuine products, friendly staff. Will definitely come back for accessories too.",
    rating: 5,
  },
];

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div className="shrink-0 w-70 bg-white/80 backdrop-blur-sm border border-white/60 rounded-2xl p-5 shadow-sm mx-2.5">
      <div className="flex items-center gap-0.5 mb-3">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-sm text-[#3d3d3f] leading-relaxed mb-4">
        "{review.text}"
      </p>
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center text-xs font-bold text-[#1d1d1f]">
          {review.name[0]}
        </div>
        <div>
          <p className="text-xs font-semibold text-[#1d1d1f]">{review.name}</p>
          <p className="text-xs text-[#86868b]">{review.location}</p>
        </div>
      </div>
    </div>
  );
}

export default function ReviewsMarquee() {
  const doubled = [...reviews, ...reviews];

  return (
    <section className="py-20 bg-[#f5f5f7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 text-center">
        <p className="text-xs font-bold text-[#6e6e73] tracking-widest uppercase mb-3">
          Customer Love
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-[#1d1d1f] tracking-tight">
          What our customers say
        </h2>
      </div>

      {/* Row 1 — left */}
      <div className="scroll-track relative mb-4">
        <div
          className="scroll-inner flex animate-scroll-left"
          style={{ animationDuration: "38s", width: "max-content" }}
        >
          {doubled.map((r, i) => (
            <ReviewCard key={`row1-${i}`} review={r} />
          ))}
        </div>
      </div>

      {/* Row 2 — right */}
      <div className="scroll-track relative">
        <div
          className="scroll-inner flex animate-scroll-right"
          style={{ animationDuration: "34s", width: "max-content" }}
        >
          {[...doubled].reverse().map((r, i) => (
            <ReviewCard key={`row2-${i}`} review={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
