import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Phone, Plus, Video } from "lucide-react";
import { CLINIC_INFO, FAQS } from "../data/clinicData";
import { LINEN_EASE, LinenReveal } from "./MotionPrimitives";

interface FaqSectionProps {
  onOpenBooking: (topic?: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenBooking }) => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section id="faqs" className="py-24 sm:py-28 lg:py-36 bg-[#F6F2EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left sticky summary column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <LinenReveal>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
                Common Questions
              </p>
              <h2 className="mt-3.5 font-serif text-3xl sm:text-5xl font-light leading-[1.08] text-[#222623]">
                Before your <span className="italic text-[#7E5244]">first visit.</span>
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.76] text-[#575751]">
                Practical details on location, appointments, listed treatments, and home-care kits.
                For fees, current availability, or personalized advice, please speak directly with
                the clinic desk.
              </p>
            </LinenReveal>

            <LinenReveal delay={0.14} className="mt-8 bg-[#EFE9DF] border border-[#DDD4C8] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#9C6B5B] mt-0.5 shrink-0 stroke-[1.6]" />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#6B6861]">
                    Clinic Desk
                  </p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-serif text-2xl text-[#222623] hover:text-[#7E5244] transition-colors tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#DDD4C8]" />

              <div className="flex items-start gap-3">
                <Video className="w-4 h-4 text-[#9C6B5B] mt-0.5 shrink-0 stroke-[1.6]" />
                <div>
                  <p className="text-xs leading-relaxed text-[#575751]">
                    Looking for a video consultation? Availability should be confirmed with the
                    clinic.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking("Video Consultation")}
                    className="mt-2.5 text-[11px] uppercase tracking-[0.18em] font-medium text-[#222623] border-b border-[#222623] pb-0.5 hover:text-[#7E5244] hover:border-[#7E5244] transition-colors cursor-pointer"
                  >
                    Enquire for Video Slot
                  </button>
                </div>
              </div>
            </LinenReveal>
          </div>

          {/* Right accordion list */}
          <div className="lg:col-span-8 border-t border-[#CFC4B5] divide-y divide-[#DDD4C8]">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-[1.65rem] font-normal leading-snug text-[#222623] group-hover:text-[#7E5244] transition-colors">
                      {faq.question}
                    </span>
                    <span className="mt-1.5 shrink-0 text-[#6A6760] group-hover:text-[#222623] transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[1.6]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[1.6]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: LINEN_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3.5 pr-8 space-y-2">
                          <p className="text-[14.5px] leading-[1.78] text-[#4E4F4A]">
                            {faq.answer}
                          </p>
                          {faq.note && (
                            <p className="text-[12px] italic leading-relaxed text-[#77736B]">
                              Note: {faq.note}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
