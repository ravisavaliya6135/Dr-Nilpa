import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { GOOGLE_TESTIMONIALS, type GoogleTestimonial } from "../data/clinicData";
import { LINEN_EASE } from "./MotionPrimitives";

interface GoogleReviewsRollerProps {
  reviews?: GoogleTestimonial[];
  visibleCount?: number;
}

export const GoogleReviewsRoller: React.FC<GoogleReviewsRollerProps> = ({
  reviews = GOOGLE_TESTIMONIALS,
  visibleCount = 3,
}) => {
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = reviews.length;
  const count = Math.min(visibleCount, total);

  if (total === 0) return null;

  const visibleReviews = Array.from({ length: count }, (_, offset) => {
    const idx = (startIndex + offset) % total;
    return {
      review: reviews[idx],
      displayNumber: idx + 1,
    };
  });

  const handleNext = () => {
    setDirection(1);
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleJumpTo = (targetIndex: number) => {
    if (targetIndex === startIndex) return;
    setDirection(targetIndex > startIndex ? 1 : -1);
    setStartIndex(targetIndex);
  };

  const gridColsClass =
    count >= 3
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : count === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1";

  return (
    <div
      className="space-y-6"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }}
    >
      {/* Horizontal rolling review viewport */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={startIndex}
            custom={direction}
            initial={{ opacity: 0, x: direction === 1 ? 42 : -42 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction === 1 ? -36 : 36 }}
            transition={{ duration: 0.36, ease: LINEN_EASE }}
            className={`grid ${gridColsClass} gap-6 items-stretch`}
          >
            {visibleReviews.map(({ review, displayNumber }) => (
              <article
                key={`${review.id}-${displayNumber}`}
                className="bg-[#2D332E]/90 border border-[#F4EFE8]/15 p-6 sm:p-7 flex flex-col justify-between min-h-[320px] md:h-[360px] transition-colors hover:border-[#D5C4AE]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10.5px] font-mono tabular-nums text-[#D5C4AE]/80 border border-[#D5C4AE]/30 px-2 py-0.5">
                        {String(displayNumber).padStart(2, "0")} / {String(total).padStart(2, "0")}
                      </span>
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-3.5 h-3.5 ${
                              starIdx < review.rating
                                ? "fill-[#D5C4AE] text-[#D5C4AE]"
                                : "text-[#D5C4AE]/30"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <Quote
                      className="w-4 h-4 text-[#D5C4AE]/45 shrink-0 stroke-[1.5]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 text-[10.5px] uppercase tracking-[0.18em] text-[#D5C4AE]/85">
                    {review.serviceHighlight}
                  </p>

                  <blockquote className="mt-3.5 text-[14px] leading-[1.76] text-[#EFE8DC]/92 font-light line-clamp-6">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 pt-4 border-t border-[#F4EFE8]/12 flex items-center justify-between gap-3">
                  <div>
                    <cite className="not-italic font-serif text-lg text-[#FAF7F2] capitalize block leading-snug">
                      {review.reviewerName}
                    </cite>
                    <span className="text-[11px] text-[#CFC6B8]/70">
                      Google Maps · {review.relativeDate}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#D5C4AE]/80 border border-[#D5C4AE]/30 px-2.5 py-0.5 shrink-0">
                    Google
                  </span>
                </footer>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Horizontal Infinite Roller Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2" role="tablist" aria-label="Select starting review">
          {reviews.map((item, idx) => {
            const isCurrent = idx === startIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Show review ${idx + 1} by ${item.reviewerName}`}
                onClick={() => handleJumpTo(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "w-7 bg-[#D5C4AE]"
                    : "w-2 bg-[#F4EFE8]/25 hover:bg-[#F4EFE8]/50"
                }`}
              />
            );
          })}
          <span className="ml-2 text-[11px] uppercase tracking-[0.16em] text-[#CFC6B8]/75 tabular-nums">
            {startIndex + 1} of {total} · Loops infinitely
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous review (horizontal infinite loop)"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#F4EFE8]/25 text-[#FAF7F2] hover:border-[#D5C4AE] hover:bg-[#FAF7F2]/10 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.7]" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next review (horizontal infinite loop)"
            className="inline-flex items-center gap-2.5 bg-[#F6F2EC] text-[#222623] px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-white transition-colors cursor-pointer"
          >
            <span>Next Review</span>
            <ArrowRight className="w-4 h-4 stroke-[1.8]" />
          </button>
        </div>
      </div>
    </div>
  );
};
