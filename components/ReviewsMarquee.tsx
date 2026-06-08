import { Star } from "lucide-react";
import { reviews } from "@/data/products";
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
