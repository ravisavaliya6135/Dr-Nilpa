import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import {
  CLINIC_INFO,
  CONSULTATION_STEPS,
  FEEDBACK_THEMES,
} from "../data/clinicData";
import { GoogleReviewsRoller } from "./GoogleReviewsRoller";
import { BotanicalHairline, LinenReveal } from "./MotionPrimitives";

export const ConsultationJourneySection: React.FC = () => (
  <section className="py-20 sm:py-24 bg-[#EFE9DF] border-t border-b border-[#DDD4C8]">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <LinenReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
            First-Visit Rhythm
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#222623]">
            What a consultation feels like
          </h2>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#6B6861]">
          Doctor-led · Unhurried · Personalized
        </p>
      </LinenReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {CONSULTATION_STEPS.map((stage, idx) => (
          <LinenReveal
            key={stage.step}
            delay={idx * 0.08}
            className="relative border-t border-[#C9BCAC] pt-6"
          >
            <span className="font-serif text-3xl italic text-[#9C6B5B] leading-none">
              {stage.step}
            </span>
            <h3 className="mt-4 font-serif text-2xl text-[#222623] font-normal">
              {stage.title}
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.75] text-[#53544E]">
              {stage.description}
            </p>
          </LinenReveal>
        ))}
      </div>
    </div>
  </section>
);

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 sm:py-28 lg:py-36 bg-[#252A26] text-[#F4EFE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <LinenReveal>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D5C4AE]">
                  Patient Experience &amp; Feedback
                </p>
                <h2 className="mt-3.5 font-serif text-3xl sm:text-5xl lg:text-[3.45rem] font-light leading-[1.07] text-[#FAF7F2]">
                  What visitors consistently value{" "}
                  <span className="italic text-[#D5C4AE]">about their visit.</span>
                </h2>
              </LinenReveal>
            </div>

            <LinenReveal
              delay={0.12}
              className="lg:col-span-5 lg:text-right flex flex-col lg:items-end justify-end"
            >
              <div className="inline-flex items-center gap-3">
                <span className="font-serif text-5xl sm:text-6xl font-light leading-none tabular-nums text-[#FAF7F2]">
                  {CLINIC_INFO.rating}
                </span>
                <div className="text-left">
                  <div className="flex items-center gap-1" aria-label="4.7 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= 4
                            ? "fill-[#D5C4AE] text-[#D5C4AE]"
                            : "fill-[#D5C4AE]/55 text-[#D5C4AE]"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#DFD6C9]/80 mt-1 tabular-nums">
                    Google listing · {CLINIC_INFO.reviewCount} reviews
                  </p>
                </div>
              </div>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D5C4AE] hover:text-white transition-colors"
              >
                <span>View listing on Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </LinenReveal>
          </div>

          <BotanicalHairline light className="my-12 lg:my-14" delay={0.15} />

          {/* Real Google Maps Client Testimonials */}
          <div>
            <LinenReveal
              delay={0.14}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8"
            >
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D5C4AE]/85">
                  Client Testimonials · Google Reviews
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-[#FAF7F2]">
                  Stories shared by visiting patients
                </h3>
              </div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#CFC6B8]/75">
                5.0 ★ Selected Public Reviews
              </span>
            </LinenReveal>

            <GoogleReviewsRoller visibleCount={3} />
          </div>

          <BotanicalHairline light className="my-14 lg:my-16" delay={0.18} />

          {/* Six recurring themes */}
          <LinenReveal delay={0.16} className="mb-8">
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D5C4AE]/85">
              Recurring Feedback Themes
            </p>
          </LinenReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {FEEDBACK_THEMES.map((item, idx) => (
              <LinenReveal
                key={item.id}
                delay={Math.min(idx * 0.06, 0.3)}
                className="border-t border-[#F4EFE8]/16 pt-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.2em] text-[#D5C4AE]/80">
                    <span>{item.context}</span>
                    <span className="tabular-nums opacity-70">{item.number}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-light text-[#FAF7F2] leading-snug">
                    {item.theme}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.76] text-[#DCD3C6]/82 font-light">
                    {item.reflection}
                  </p>
                </div>
              </LinenReveal>
            ))}
          </div>

          <LinenReveal delay={0.22} className="mt-14 pt-6 border-t border-[#F4EFE8]/12">
            <p className="text-[11.5px] leading-relaxed text-[#CFC6B8]/70 max-w-2xl">
              Client testimonials above are reproduced from publicly posted Google Maps reviews for{" "}
              {CLINIC_INFO.name}, and the themes summarize recurring feedback across the clinic&apos;s
              49-review listing. They reflect individual visitor impressions and do not represent
              guaranteed treatment outcomes.
            </p>
          </LinenReveal>
        </div>
      </section>
  );
};

export const ReviewsAndJourneySection: React.FC = () => {
  return (
    <>
      <ReviewsSection />
      <ConsultationJourneySection />
    </>
  );
};
