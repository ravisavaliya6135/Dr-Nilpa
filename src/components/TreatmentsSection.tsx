import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ADDITIONAL_OFFERINGS,
  CONCERN_SHORTCUTS,
  TREATMENT_FILTERS,
  TREATMENTS,
  type TreatmentFilter,
} from "../data/clinicData";
import { BotanicalHairline, LINEN_EASE, LinenReveal } from "./MotionPrimitives";

interface TreatmentsSectionProps {
  activeFilter: TreatmentFilter;
  onFilterChange: (filter: TreatmentFilter) => void;
  onOpenBooking: (topic?: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  activeFilter,
  onFilterChange,
  onOpenBooking,
}) => {
  const filtered =
    activeFilter === "all"
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeFilter);

  return (
    <section id="treatments" className="py-24 sm:py-28 lg:py-36 bg-[#EFE9DF] border-y border-[#DDD4C8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <LinenReveal>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
                In-Clinic Services
              </p>
            </LinenReveal>
            <LinenReveal delay={0.08}>
              <h2 className="mt-3.5 font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-light leading-[1.06] text-[#222623]">
                Curated cosmetic care for{" "}
                <span className="italic text-[#7E5244]">skin, hair &amp; occasions.</span>
              </h2>
            </LinenReveal>
          </div>

          <LinenReveal delay={0.14} className="max-w-sm text-sm leading-relaxed text-[#5D5C57]">
            Listed below are skin and hair care treatments associated with the clinic across public
            directories. Every plan is individualized following consultation.
          </LinenReveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#D5CABC]"
          role="tablist"
          aria-label="Filter clinic treatments"
        >
          {TREATMENT_FILTERS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`relative pb-4 text-[11.5px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#222623] font-medium"
                    : "text-[#6D6A64] hover:text-[#222623]"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="treatmentFilterRule"
                    transition={{ duration: 0.4, ease: LINEN_EASE }}
                    className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#9C6B5B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Editorial Services Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((service, index) => {
              const isFeatured = activeFilter === "all" && index === 0;
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.48,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: LINEN_EASE,
                  }}
                  className={`group bg-[#F6F2EC] border border-[#DDD4C8] transition-colors duration-300 hover:border-[#B9AA98] ${
                    isFeatured
                      ? "md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-12"
                      : "flex flex-col"
                  }`}
                >
                  <div
                    className={`overflow-hidden bg-[#E4DBD0] relative ${
                      isFeatured
                        ? "md:col-span-5 aspect-[4/4.6] md:aspect-auto md:min-h-[420px]"
                        : "aspect-[5/4]"
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        isFeatured ? "object-[50%_62%]" : service.imagePosition ?? "object-center"
                      }`}
                    />
                    <span className="absolute top-4 left-4 bg-[#F6F2EC]/92 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#353935]">
                      {service.categoryLabel}
                    </span>
                  </div>

                  <div
                    className={`flex flex-col flex-1 ${
                      isFeatured
                        ? "md:col-span-7 p-7 sm:p-10 lg:p-14 justify-center"
                        : "p-6 sm:p-7"
                    }`}
                  >
                    {isFeatured && (
                      <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#9C6B5B] mb-3">
                        Featured Service
                      </p>
                    )}
                    <h3
                      className={`font-serif leading-[1.12] font-normal text-[#222623] ${
                        isFeatured ? "text-3xl sm:text-4xl lg:text-[2.85rem] font-light" : "text-[1.75rem]"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs tracking-[0.05em] text-[#8A6153]">
                      {service.subtitle}
                    </p>
                    <p
                      className={`mt-4 leading-[1.78] text-[#4E4F4A] ${
                        isFeatured ? "text-[15px] max-w-xl" : "text-[14px] flex-1"
                      }`}
                    >
                      {service.description}
                    </p>

                    <div
                      className={`pt-5 border-t border-[#E3DBD0] flex items-center justify-between gap-4 ${
                        isFeatured ? "mt-9 max-w-xl" : "mt-6"
                      }`}
                    >
                      <div className="text-[11.5px] text-[#6B6861] leading-snug">
                        <span className="uppercase tracking-[0.14em] text-[9.5px] text-[#8A857C] block">
                          Commonly sought for
                        </span>
                        {service.suitedFor}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenBooking(service.title)}
                        className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer ${
                          isFeatured
                            ? "bg-[#252A26] text-[#F6F2EC] px-5 py-3 hover:bg-[#3A413B]"
                            : "text-[#222623] hover:text-[#7E5244]"
                        }`}
                      >
                        <span>{isFeatured ? "Enquire on Laser Care" : "Enquire"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>

                    {service.confirmationNote && (
                      <p className="mt-3 text-[11px] italic text-[#7B776E]">
                        Note: {service.confirmationNote}.
                      </p>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Additional Listed Offerings */}
        <div className="mt-20">
          <BotanicalHairline />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B]">
                Also Listed
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-[#222623]">
                Guidance &amp; support beyond the treatment room
              </h3>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ADDITIONAL_OFFERINGS.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#F6F2EC]/80 border border-[#DDD4C8] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <h4 className="font-serif text-xl text-[#222623]">{item.title}</h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#5C5B56]">{item.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(item.enquiryTopic)}
                    className="self-start inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-[#7E5244] hover:text-[#222623] font-medium transition-colors cursor-pointer"
                  >
                    <span>Check availability</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Who Visits Us — Concern Selector */}
        <LinenReveal className="mt-16 pt-12 border-t border-[#D5CABC]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#65635D]">
                Who Visits Us
              </p>
              <p className="font-serif text-2xl text-[#222623] mt-1">
                Unsure where to begin? Select a concern to enquire directly.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {CONCERN_SHORTCUTS.map((concern) => (
              <button
                key={concern.label}
                type="button"
                onClick={() => {
                  onFilterChange(concern.filter);
                  onOpenBooking(concern.topic);
                }}
                className="px-4 py-2.5 bg-[#F6F2EC] border border-[#D4C9BA] text-xs tracking-[0.04em] text-[#2F3330] hover:border-[#252A26] hover:bg-[#252A26] hover:text-[#F6F2EC] transition-colors duration-250 cursor-pointer"
              >
                {concern.label}
              </button>
            ))}
          </div>
          <p className="mt-5 text-[11.5px] text-[#737069]">
            Individual treatment menus, suitability, and charges should be confirmed directly with
            the clinic. Outcomes vary by individual skin and hair characteristics.
          </p>
        </LinenReveal>
      </div>
    </section>
  );
};
