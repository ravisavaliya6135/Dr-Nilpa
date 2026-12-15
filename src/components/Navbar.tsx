import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { PRIMARY_NAV_ITEMS, type AppRoute } from "../utils/routes";
import { ClinicMonogram, LINEN_EASE } from "./MotionPrimitives";

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenBooking: (topic?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenBooking,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const useSolidSurface = currentRoute !== "/" || scrolled;

  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          useSolidSurface
            ? "bg-[#F6F2EC]/95 backdrop-blur-md border-b border-[#DDD4C8]/80 text-[#222623] py-3.5"
            : "bg-gradient-to-b from-[#1A1D1A]/60 via-[#1A1D1A]/25 to-transparent text-[#F7F3ED] py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => handleRouteClick(e, "/")}
            className="flex items-center gap-3 group focus-visible:outline-1 focus-visible:outline-offset-4"
            aria-label="Dr Nilpa's Cosmetic Clinic — Home"
          >
            <ClinicMonogram className="w-8 h-8 transition-transform duration-500 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl tracking-[0.04em] font-medium">
                Dr Nilpa&apos;s
              </span>
              <span
                className={`text-[9.5px] uppercase tracking-[0.22em] mt-1 transition-colors ${
                  useSolidSurface ? "text-[#65635D]" : "text-[#EAE2D6]/85"
                }`}
              >
                Cosmetic Clinic
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleRouteClick(e, item.path)}
                  className={`text-[12px] uppercase tracking-[0.16em] transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-px after:transition-all after:duration-300 ${
                    isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                  } ${
                    useSolidSurface
                      ? isActive
                        ? "text-[#1D211E] font-medium after:bg-[#9C6B5B]"
                        : "text-[#353935] hover:text-[#1D211E] after:bg-[#9C6B5B]"
                      : isActive
                        ? "text-white font-medium after:bg-[#D5C4AE]"
                        : "text-[#F2ECE3]/90 hover:text-white after:bg-[#D5C4AE]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a
              href={CLINIC_INFO.phoneHref}
              className={`hidden xl:inline-flex items-center gap-2 text-[12px] tracking-[0.06em] tabular-nums transition-colors ${
                useSolidSurface
                  ? "text-[#4D4D48] hover:text-[#222623]"
                  : "text-[#F2ECE3]/90 hover:text-white"
              }`}
            >
              <Phone className="w-3.5 h-3.5 stroke-[1.6]" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking("General Skin Consultation")}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer border ${
                useSolidSurface
                  ? "bg-[#252A26] text-[#F6F2EC] border-[#252A26] hover:bg-[#3A413B]"
                  : "bg-[#F6F2EC]/95 text-[#222623] border-[#F6F2EC] hover:bg-white"
              }`}
            >
              Book Appointment
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <a
              href={CLINIC_INFO.phoneHref}
              aria-label={`Call ${CLINIC_INFO.phoneDisplay}`}
              className={`p-2.5 transition-colors ${
                useSolidSurface ? "text-[#222623]" : "text-[#F7F3ED]"
              }`}
            >
              <Phone className="w-4 h-4 stroke-[1.7]" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`p-2.5 transition-colors cursor-pointer ${
                useSolidSurface ? "text-[#222623]" : "text-[#F7F3ED]"
              }`}
            >
              <Menu className="w-5 h-5 stroke-[1.6]" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 bg-[#252A26] text-[#F4EFE8] flex flex-col justify-between p-6 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex items-center justify-between border-b border-[#F4EFE8]/15 pb-5">
              <div className="flex items-center gap-3">
                <ClinicMonogram className="w-8 h-8 text-[#D5C4AE]" />
                <div className="leading-none">
                  <div className="font-serif text-xl tracking-[0.04em]">Dr Nilpa&apos;s</div>
                  <div className="text-[9.5px] uppercase tracking-[0.22em] text-[#D5C4AE]/80 mt-1">
                    Cosmetic Clinic · Alkapuri
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#F4EFE8]/85 hover:text-white cursor-pointer"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 my-auto py-6">
              {PRIMARY_NAV_ITEMS.map((item, idx) => {
                const isActive = currentRoute === item.path;
                return (
                  <motion.a
                    key={item.path}
                    href={item.path}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => handleRouteClick(e, item.path)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx + 0.08, duration: 0.45, ease: LINEN_EASE }}
                    className={`font-serif text-3xl sm:text-4xl font-light tracking-[0.01em] transition-colors flex items-baseline justify-between border-b border-[#F4EFE8]/10 pb-2.5 ${
                      isActive ? "text-[#D5C4AE]" : "text-[#F4EFE8]/92 hover:text-[#D5C4AE]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[10px] tracking-[0.2em] text-[#D5C4AE]/60">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-[#F4EFE8]/15 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking("General Skin Consultation");
                }}
                className="w-full py-3.5 bg-[#F6F2EC] text-[#222623] text-[11px] uppercase tracking-[0.2em] font-medium cursor-pointer hover:bg-white transition-colors"
              >
                Request an Appointment
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E4DCD0]/75">
                <a href={CLINIC_INFO.phoneHref} className="tabular-nums underline-offset-4 hover:underline">
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <span>Mon–Fri 11 AM – 6 PM · Sat 11 AM – 3 PM</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
