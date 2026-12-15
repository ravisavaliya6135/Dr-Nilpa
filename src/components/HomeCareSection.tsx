import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { HOME_CARE_CATEGORIES } from "../data/clinicData";
import { LINEN_EASE, LinenReveal } from "./MotionPrimitives";

interface HomeCareSectionProps {
  onOpenBooking: (topic?: string) => void;
}

export const HomeCareSection: React.FC<HomeCareSectionProps> = ({ onOpenBooking }) => {
  const [openId, setOpenId] = useState<string>(HOME_CARE_CATEGORIES[0].id);

  return (
    <section id="home-care" className="py-24 sm:py-28 lg:py-36 bg-[#F6F2EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky editorial image side */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <LinenReveal>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
                Home-Care Rituals
              </p>
              <h2 className="mt-3.5 font-serif text-3xl sm:text-5xl font-light leading-[1.08] text-[#222623]">
                Consistent care{" "}
                <span className="italic text-[#7E5244]">between clinic visits.</span>
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.78] text-[#52534D]">
                Alongside in-clinic consultations and treatments, Dr Nilpa&apos;s Cosmetic Clinic is
                associated with curated skin and hair home-care products. A public directory also
                describes the clinic as developing organic skin and hair care offerings.
              </p>
            </LinenReveal>

            <LinenReveal delay={0.14} className="mt-8">
              <div className="bg-[#EFE9DF] p-3 border border-[#DDD4C8]">
                <div className="aspect-[4/4.3] overflow-hidden bg-[#E5DDD1]">
                  <img
                    src="/images/homecare-collection.jpg"
                    alt="Minimalist amber and frosted glass bottles representing daily and monthly home skin and hair care routines"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="pt-3 px-1 text-[10.5px] tracking-[0.06em] text-[#75716A]">
                  Illustrative apothecary imagery. Ask at reception for current product availability
                  and doctor-recommended pairings.
                </p>
              </div>
            </LinenReveal>
          </div>

          {/* Interactive index of listed product categories */}
          <div className="lg:col-span-7 lg:pt-4">
            <LinenReveal delay={0.08} className="flex items-center justify-between pb-4 border-b border-[#CFC4B5]">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-[#6A6760]">
                Publicly Mentioned Product Categories
              </span>
              <span className="text-[10.5px] uppercase tracking-[0.18em] text-[#9C6B5B] tabular-nums">
                06 Categories
              </span>
            </LinenReveal>

            <div className="divide-y divide-[#DDD4C8] border-b border-[#DDD4C8]">
              {HOME_CARE_CATEGORIES.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-6 sm:py-7">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-5 text-left group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-7">
                        <span className="text-[11px] tracking-[0.2em] text-[#9C6B5B] tabular-nums shrink-0">
                          {item.number}
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl sm:text-[1.9rem] font-normal text-[#222623] group-hover:text-[#7E5244] transition-colors leading-tight">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[13.5px] text-[#64625C] leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`mt-1.5 shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen
                            ? "border-[#252A26] bg-[#252A26] text-[#F6F2EC]"
                            : "border-[#CFC4B5] text-[#55544F] group-hover:border-[#252A26]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5 stroke-[1.7]" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 stroke-[1.7]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.36, ease: LINEN_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pl-10 sm:pl-12 pr-4 pt-4 space-y-4">
                            <p className="text-[14px] leading-[1.75] text-[#4C4D48]">
                              {item.detail}
                            </p>
                            <button
                              type="button"
                              onClick={() => onOpenBooking(`Home-Care Products / Kits`)}
                              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#7E5244] hover:text-[#222623] font-medium transition-colors cursor-pointer"
                            >
                              <span>Enquire about availability</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <LinenReveal delay={0.18} className="mt-9 bg-[#EFE9DF] border border-[#DDD4C8] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-md">
                <p className="font-serif text-xl text-[#222623]">
                  Guided selection—never guesswork
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#62605A]">
                  Specific product catalogue items, ingredients, suitability, and pricing are not
                  published online and should be confirmed directly with the clinic.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking("Home-Care Products / Kits")}
                className="shrink-0 px-5 py-3 bg-[#252A26] text-[#F6F2EC] text-[11px] uppercase tracking-[0.18em] hover:bg-[#3A413B] transition-colors cursor-pointer"
              >
                Enquire on Kits
              </button>
            </LinenReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
