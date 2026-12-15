import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { type AppRoute } from "../utils/routes";
import { ClinicMonogram } from "./MotionPrimitives";

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenBooking: (topic?: string) => void;
}

const FOOTER_EXPLORE_LINKS: { label: string; path: AppRoute }[] = [
  { label: "Home Overview", path: "/" },
  { label: "About Dr. Nilpa Patel", path: "/about" },
  { label: "In-Clinic Treatments", path: "/treatments" },
  { label: "Home-Care Kits & Products", path: "/home-care" },
  { label: "Patient Feedback", path: "/reviews" },
  { label: "FAQs", path: "/faqs" },
  { label: "Location & Hours", path: "/visit" },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  const handleRouteLink = (e: React.MouseEvent<HTMLAnchorElement>, path: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#1F2420] text-[#E6DED2] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#F4EFE8]/12">
          {/* Identity */}
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleRouteLink(e, "/")}
              className="inline-flex items-center gap-3 text-[#FAF7F2]"
            >
              <ClinicMonogram className="w-9 h-9 text-[#D5C4AE]" />
              <div className="leading-none">
                <div className="font-serif text-2xl tracking-[0.03em] font-normal">
                  {CLINIC_INFO.shortName}
                </div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#D5C4AE]/80 mt-1">
                  Cosmetic Clinic · Vadodara
                </div>
              </div>
            </a>
            <p className="mt-5 text-[13.5px] leading-[1.78] text-[#CBC2B4]/80 max-w-sm font-light">
              Doctor-led cosmetic skin and hair care clinic led by {CLINIC_INFO.specialist} in
              Alkapuri, Vadodara. Personalized consultations, in-clinic treatments, and curated
              home-care routines.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking("General Skin Consultation")}
              className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#D5C4AE] border-b border-[#D5C4AE]/60 pb-1 hover:text-white hover:border-white transition-colors cursor-pointer"
            >
              <span>Request Appointment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-[#D5C4AE]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#D5CCC0]/85 font-light">
              {FOOTER_EXPLORE_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleRouteLink(e, item.path)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-sans text-[10.5px] uppercase tracking-[0.22em] text-[#D5C4AE]">
              Clinic Desk
            </h3>
            <p className="text-[13.5px] leading-[1.7] text-[#D5CCC0]/85 font-light">
              3rd Floor, Shop 303, GJ Buildcon LLP, RC Dutt Road, Opposite Hotel Express, Vishwas
              Colony, Alkapuri, Vadodara, Gujarat 390007
            </p>
            <div className="space-y-1.5 text-[13.5px] font-light">
              <div>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-[#FAF7F2] tabular-nums hover:text-[#D5C4AE] transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="text-[#D5CCC0]/85 hover:text-white transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>
            <p className="text-xs text-[#BDB4A6]/75 tabular-nums pt-1">
              Mon – Fri: 11 AM – 6 PM · Sat: 11 AM – 3 PM
              <br />
              Sunday: Not listed · Advance appointment recommended
            </p>
          </div>
        </div>

        {/* Transparent editorial notice & copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-[11px] leading-relaxed text-[#B6ADA0]/70 max-w-4xl">
            Clinic information notice: Details on this site are compiled from publicly available
            business listings for {CLINIC_INFO.name}. Please confirm exact physician qualifications,
            current treatment availability, home-care catalogue items, consultation or procedure
            fees, payment options, parking, and opening hours directly with the clinic. Cosmetic
            skin and hair care outcomes vary by individual.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] text-[#BDB4A6]/70">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
            <p>Alkapuri, Vadodara, Gujarat · India</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
