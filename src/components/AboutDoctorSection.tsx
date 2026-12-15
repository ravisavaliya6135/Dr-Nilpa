import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { BotanicalHairline, LinenReveal } from "./MotionPrimitives";

interface AboutDoctorSectionProps {
  onOpenBooking: (topic?: string) => void;
}

export const AboutDoctorSection: React.FC<AboutDoctorSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-24 sm:py-28 lg:py-36 bg-[#F6F2EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait column */}
          <LinenReveal className="lg:col-span-5 relative">
            <div className="relative bg-[#EFE9DF] p-3 sm:p-4 border border-[#DDD4C8]">
              <div className="aspect-[4/5] overflow-hidden bg-[#E5DDD1]">
                <img
                  src="/images/dr-nilpa-portrait.jpg"
                  alt="Editorial representation of a doctor-led cosmetic consultation with Dr. Nilpa Patel"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="pt-4 pb-1 px-1 flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-xl text-[#222623] leading-tight">
                    {CLINIC_INFO.specialist}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#65635D] mt-1">
                    {CLINIC_INFO.specialistRole}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#9C6B5B]">
                  Illustrative portrait
                </span>
              </div>
            </div>
          </LinenReveal>

          {/* Editorial copy column */}
          <div className="lg:col-span-7 lg:pl-4">
            <LinenReveal delay={0.05}>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
                About the Clinic &amp; Specialist
              </p>
            </LinenReveal>

            <LinenReveal delay={0.12}>
              <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-light leading-[1.08] tracking-[-0.01em] text-[#222623]">
                Thoughtful consultations before{" "}
                <span className="italic text-[#7E5244]">every procedure.</span>
              </h2>
            </LinenReveal>

            <LinenReveal delay={0.18} className="mt-7 space-y-4 text-[15px] leading-[1.8] text-[#4B4C47]">
              <p>
                Situated in Alkapuri along RC Dutt Road,{" "}
                <strong className="font-medium text-[#222623]">{CLINIC_INFO.name}</strong> is a
                doctor-led cosmetic skin and hair care practice serving individuals across Vadodara
                seeking measured, attentive guidance—whether addressing hair fall, unwanted facial
                hair, routine skin upkeep, or preparing calmly for a wedding or milestone occasion.
              </p>
              <p>
                {CLINIC_INFO.specialist} approaches care by pairing attentive listening with clear
                explanations of each cosmetic option. Rather than relying on one-size-fits-all
                protocols, in-clinic procedures are coordinated alongside practical, tailored
                home-care skin and hair routines that fit everyday life.
              </p>
            </LinenReveal>

            <BotanicalHairline className="my-9" delay={0.22} />

            {/* Quiet key figures */}
            <LinenReveal delay={0.26} className="grid grid-cols-3 gap-6 sm:gap-10">
              <div>
                <div className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-light text-[#222623] leading-none tabular-nums">
                  {CLINIC_INFO.generalPracticeYears}
                  <span className="text-xl text-[#9C6B5B] align-top ml-0.5">yrs*</span>
                </div>
                <p className="mt-2.5 text-[11px] sm:text-xs leading-snug text-[#65635D]">
                  General medical practice
                </p>
              </div>

              <div>
                <div className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-light text-[#222623] leading-none tabular-nums">
                  {CLINIC_INFO.cosmeticPracticeYears}
                  <span className="text-xl text-[#9C6B5B] align-top ml-0.5">yrs*</span>
                </div>
                <p className="mt-2.5 text-[11px] sm:text-xs leading-snug text-[#65635D]">
                  Exclusive cosmetic physician practice
                </p>
              </div>

              <div>
                <div className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-light text-[#222623] leading-none tabular-nums">
                  {CLINIC_INFO.rating}
                  <span className="text-lg text-[#9C6B5B] ml-1">/5</span>
                </div>
                <p className="mt-2.5 text-[11px] sm:text-xs leading-snug text-[#65635D]">
                  Google rating ({CLINIC_INFO.reviewCount} reviews)
                </p>
              </div>
            </LinenReveal>

            <LinenReveal delay={0.32} className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <button
                type="button"
                onClick={() => onOpenBooking("General Skin Consultation")}
                className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.2em] text-[#222623] font-medium border-b border-[#222623] pb-1.5 hover:text-[#7E5244] hover:border-[#7E5244] transition-colors self-start cursor-pointer"
              >
                <span>Schedule a consultation with Dr. Nilpa Patel</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.7]" />
              </button>
            </LinenReveal>

            <LinenReveal delay={0.36}>
              <p className="mt-5 text-[11.5px] leading-relaxed text-[#7A7770]">
                *{CLINIC_INFO.experienceNote} Advance appointments are recommended.
              </p>
            </LinenReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
