import React, { useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Calendar, Clock, MapPin, Phone, Star } from "lucide-react";
import { CLINIC_INFO, getClinicStatusIST } from "../data/clinicData";
import { type AppRoute } from "../utils/routes";
import { LINEN_EASE } from "./MotionPrimitives";

interface HeroSectionProps {
  onNavigate: (route: AppRoute) => void;
  onOpenBooking: (topic?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenBooking }) => {
  const handleRouteLink = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const liveStatus = useMemo(() => getClinicStatusIST(), []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[92vh] lg:min-h-[96vh] w-full overflow-hidden flex flex-col justify-end bg-[#222623] text-[#F7F3ED]"
    >
      {/* Parallax architectural clinic backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src="/images/hero-clinic.jpg"
          alt="Sunlit interior of a serene doctor-led cosmetic skin and hair clinic with travertine stone and linen accents"
          className="w-full h-full object-cover object-center"
        />
        {/* Sculpted architectural reading gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1E1B]/82 via-[#1E221F]/54 to-[#1E221F]/22" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#191D1A]/85 via-transparent to-[#191D1A]/35" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: LINEN_EASE }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-[#E9DFD1] mb-6"
          >
            <span>Alkapuri · Vadodara</span>
            <span className="h-3 w-px bg-[#E9DFD1]/40" aria-hidden="true" />
            <a
              href="/reviews"
              onClick={(e) => handleRouteLink(e, "/reviews")}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Star className="w-3.5 h-3.5 fill-[#D5C4AE] text-[#D5C4AE]" />
              <span className="tabular-nums font-medium">{CLINIC_INFO.rating}</span>
              <span className="opacity-80 normal-case tracking-[0.04em]">
                ({CLINIC_INFO.reviewCount} reviews)
              </span>
            </a>
            <span className="hidden sm:inline-block h-3 w-px bg-[#E9DFD1]/40" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 normal-case tracking-[0.03em] text-[#EDE5D9]/90">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  liveStatus.isOpen ? "bg-[#9AC79F]" : "bg-[#D5C4AE]"
                }`}
              />
              {liveStatus.label}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: LINEN_EASE }}
            className="font-serif text-[2.85rem] sm:text-6xl lg:text-[4.55rem] font-light leading-[1.03] tracking-[-0.015em] text-[#FAF7F2]"
          >
            Doctor-led skin &amp; hair care,{" "}
            <span className="italic text-[#E2D3BF]">rooted in calm clarity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: LINEN_EASE }}
            className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#EBE3D8]/90 font-light max-w-xl"
          >
            Led by <span className="text-white font-normal">{CLINIC_INFO.specialist}</span> on RC
            Dutt Road, {CLINIC_INFO.name} brings together attentive consultations, in-clinic
            cosmetic treatments, and personalized daily home-care routines.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: LINEN_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenBooking("General Skin Consultation")}
              className="inline-flex items-center gap-2.5 bg-[#F6F2EC] text-[#1F2320] px-7 py-3.5 text-[11.5px] uppercase tracking-[0.18em] font-medium hover:bg-white transition-colors duration-300 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 stroke-[1.7]" />
              <span>Request Appointment</span>
            </button>

            <a
              href="/treatments"
              onClick={(e) => handleRouteLink(e, "/treatments")}
              className="inline-flex items-center gap-2 border border-[#F2EAE0]/50 text-[#FAF7F2] px-6 py-3.5 text-[11.5px] uppercase tracking-[0.18em] hover:border-[#F2EAE0] hover:bg-[#FAF7F2]/10 transition-all duration-300"
            >
              <span>Explore Treatments</span>
              <ArrowDownRight className="w-3.5 h-3.5 stroke-[1.6]" />
            </a>
          </motion.div>
        </div>

        {/* Quiet grounded info bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.54, ease: LINEN_EASE }}
          className="mt-14 lg:mt-20 pt-6 border-t border-[#F4EFE8]/20 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8 text-xs text-[#EAE2D6]/90"
        >
          <a
            href="/visit"
            onClick={(e) => handleRouteLink(e, "/visit")}
            className="flex items-start gap-3 group"
          >
            <MapPin className="w-4 h-4 text-[#D5C4AE] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#D5C4AE]/90">
                Location
              </div>
              <div className="mt-1 leading-snug group-hover:text-white transition-colors">
                Shop 303, GJ Buildcon LLP, RC Dutt Road, Opp. Hotel Express, Alkapuri
              </div>
            </div>
          </a>

          <a
            href="/visit"
            onClick={(e) => handleRouteLink(e, "/visit")}
            className="flex items-start gap-3 group"
          >
            <Clock className="w-4 h-4 text-[#D5C4AE] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#D5C4AE]/90">
                Listed Hours
              </div>
              <div className="mt-1 leading-snug tabular-nums group-hover:text-white transition-colors">
                Mon – Fri: 11 AM – 6 PM · Sat: 11 AM – 3 PM
              </div>
            </div>
          </a>

          <a href={CLINIC_INFO.phoneHref} className="flex items-start gap-3 group">
            <Phone className="w-4 h-4 text-[#D5C4AE] shrink-0 mt-0.5 stroke-[1.5]" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#D5C4AE]/90">
                Appointments Recommended
              </div>
              <div className="mt-1 leading-snug tabular-nums text-sm text-white group-hover:text-[#E2D3BF] transition-colors">
                {CLINIC_INFO.phoneDisplay}
              </div>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
