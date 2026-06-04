"use client";
import { reviews } from "../data/products";
import { Star } from "lucide-react";

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div className="shrink-0 w-72 bg-white rounded-2xl p-5 border border-[#f0f0f0] shadow-sm mx-3">
      <div className="flex items-center gap-0.5 mb-3">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-[14px] text-[#1d1d1f] leading-relaxed line-clamp-3">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="mt-4 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
          {review.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-[#1d1d1f]">{review.name}</p>
          <p className="text-xs text-[#86868b]">{review.location}</p>
        </div>
      </div>
    </div>
  );
}

export default function ReviewsMarquee() {
  const doubled = [...reviews, ...reviews];

  return (
    <section className="py-24 overflow-hidden bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12 text-center">
        <p className="text-sm font-semibold text-[#6e6e73] tracking-widest uppercase mb-3">
          What Customers Say
        </p>
        <h2 className="text-3xl md:text-5xl font-semibold text-[#1d1d1f] tracking-tight">
          Trusted by thousands
        </h2>
        <p className="text-lg text-[#6e6e73] mt-3 font-light">
          Real customers, real experiences across Uttarakhand
        </p>
      </div>

      {/* Track 1 — left */}
      <div className="scroll-track flex overflow-hidden mb-4">
        <div className="scroll-inner flex animate-scroll-left">
          {doubled.map((review, i) => (
            <ReviewCard key={`a-${i}`} review={review} />
          ))}
        </div>
      </div>

      {/* Track 2 — right */}
      <div className="scroll-track flex overflow-hidden">
        <div className="scroll-inner flex animate-scroll-right">
          {[...doubled].reverse().map((review, i) => (
            <ReviewCard key={`b-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
