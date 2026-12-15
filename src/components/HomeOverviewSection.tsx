import React from "react";
import { ArrowUpRight, Clock, HelpCircle, MapPin, Sparkles } from "lucide-react";
import { CLINIC_INFO, TREATMENTS } from "../data/clinicData";
import { type AppRoute } from "../utils/routes";
import { GoogleReviewsRoller } from "./GoogleReviewsRoller";
import { BotanicalHairline, LinenReveal } from "./MotionPrimitives";

interface HomeOverviewSectionProps {
  onNavigate: (route: AppRoute) => void;
  onOpenBooking: (topic?: string) => void;
}

export const HomeOverviewSection: React.FC<HomeOverviewSectionProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const featuredTreatments = TREATMENTS.slice(0, 3);

  const quickDestinations: {
    route: AppRoute;
    eyebrow: string;
    title: string;
    detail: string;
    cta: string;
    icon: React.ReactNode;
  }[] = [
    {
      route: "/home-care",
      eyebrow: "Daily Maintenance",
      title: "Home-Care Kits & Products",
      detail: "Sunscreen lotion, facial care sets, and daily or monthly skin & hair routines.",
      cta: "View 06 categories",
      icon: <Sparkles className="w-4 h-4 text-[#D5C4AE] stroke-[1.5]" />,
    },
    {
      route: "/faqs",
      eyebrow: "Before Your Visit",
      title: "Common Questions",
      detail: "Booking steps, laser & hair fall guidance, bridal timelines, and clinic hours.",
      cta: "Browse FAQs",
      icon: <HelpCircle className="w-4 h-4 text-[#D5C4AE] stroke-[1.5]" />,
    },
    {
      route: "/visit",
      eyebrow: "RC Dutt Road · Alkapuri",
      title: "Visit, Map & Enquiry",
      detail: "Mon–Fri 11 AM–6 PM, Sat 11 AM–3 PM. View directions or prepare an enquiry.",
      cta: "Hours & enquiry",
      icon: <MapPin className="w-4 h-4 text-[#D5C4AE] stroke-[1.5]" />,
    },
  ];

  return (
    <>
      {/* Concise Doctor & Practice Snapshot */}
      <section className="py-20 sm:py-24 bg-[#F6F2EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <LinenReveal className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
                Doctor-Led Practice
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light leading-[1.08] text-[#222623]">
                Unhurried consultations with{" "}
                <span className="italic text-[#7E5244]">{CLINIC_INFO.specialist}.</span>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#4B4C47]">
                Serving patients across Vadodara from {CLINIC_INFO.streetShort}, Alkapuri,{" "}
                {CLINIC_INFO.name} pairs calm, one-on-one evaluation with tailored cosmetic care
                and practical home-care regimens.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate("/about")}
                  className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.2em] text-[#222623] font-medium border-b border-[#222623] pb-1 hover:text-[#7E5244] hover:border-[#7E5244] transition-colors cursor-pointer"
                >
                  <span>About Dr. Nilpa Patel</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("/visit")}
                  className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.2em] text-[#65635D] hover:text-[#222623] transition-colors cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5 text-[#9C6B5B]" />
                  <span>Hours &amp; Directions</span>
                </button>
              </div>
            </LinenReveal>

            <LinenReveal delay={0.1} className="lg:col-span-6">
              <div className="bg-[#EFE9DF] border border-[#DDD4C8] p-7 sm:p-9 grid grid-cols-3 gap-6">
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-light text-[#222623] leading-none tabular-nums">
                    {CLINIC_INFO.generalPracticeYears}
                    <span className="text-lg text-[#9C6B5B] align-top ml-0.5">yrs*</span>
                  </div>
                  <p className="mt-2.5 text-[11.5px] leading-snug text-[#65635D]">
                    General medical practice
                  </p>
                </div>
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-light text-[#222623] leading-none tabular-nums">
                    {CLINIC_INFO.cosmeticPracticeYears}
                    <span className="text-lg text-[#9C6B5B] align-top ml-0.5">yrs*</span>
                  </div>
                  <p className="mt-2.5 text-[11.5px] leading-snug text-[#65635D]">
                    Cosmetic physician practice
                  </p>
                </div>
                <div>
                  <div className="font-serif text-3xl sm:text-4xl font-light text-[#222623] leading-none tabular-nums">
                    {CLINIC_INFO.rating}
                    <span className="text-lg text-[#9C6B5B] ml-1">/5</span>
                  </div>
                  <p className="mt-2.5 text-[11.5px] leading-snug text-[#65635D]">
                    Google ({CLINIC_INFO.reviewCount} reviews)
                  </p>
                </div>
              </div>
            </LinenReveal>
          </div>
        </div>
      </section>

      {/* Featured Treatments Preview */}
      <section className="py-20 sm:py-24 bg-[#EFE9DF] border-y border-[#DDD4C8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <LinenReveal>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
                Signature Care
              </p>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-5xl font-light text-[#222623] leading-[1.08]">
                Selected in-clinic <span className="italic text-[#7E5244]">treatments.</span>
              </h2>
            </LinenReveal>

            <button
              type="button"
              onClick={() => onNavigate("/treatments")}
              className="self-start md:self-auto inline-flex items-center gap-2 bg-[#252A26] text-[#F6F2EC] px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#3A413B] transition-colors cursor-pointer"
            >
              <span>View All 7 Treatments</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredTreatments.map((service, idx) => (
              <LinenReveal
                key={service.id}
                delay={idx * 0.08}
                className="group bg-[#F6F2EC] border border-[#DDD4C8] flex flex-col hover:border-[#B9AA98] transition-colors"
              >
                <div className="aspect-[5/4] overflow-hidden bg-[#E4DBD0] relative">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                      service.imagePosition ?? "object-center"
                    }`}
                  />
                  <span className="absolute top-4 left-4 bg-[#F6F2EC]/92 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#353935]">
                    {service.categoryLabel}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#222623]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#8A6153]">{service.subtitle}</p>
                    <p className="mt-3 text-[13.5px] leading-[1.7] text-[#4E4F4A]">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E3DBD0] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate("/treatments")}
                      className="text-[11px] uppercase tracking-[0.16em] text-[#65635D] hover:text-[#222623] cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(service.title)}
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium text-[#222623] hover:text-[#7E5244] cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </LinenReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Google Reviews + Quick Directory */}
      <section className="py-20 sm:py-24 bg-[#252A26] text-[#F4EFE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <LinenReveal>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D5C4AE]">
                Patient Testimonials · {CLINIC_INFO.rating}★ on Google
              </p>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-5xl font-light text-[#FAF7F2] leading-[1.08]">
                Recent words from <span className="italic text-[#D5C4AE]">visiting patients.</span>
              </h2>
            </LinenReveal>

            <button
              type="button"
              onClick={() => onNavigate("/reviews")}
              className="self-start md:self-auto inline-flex items-center gap-2 border border-[#D5C4AE]/50 text-[#FAF7F2] px-6 py-3 text-[11px] uppercase tracking-[0.18em] hover:bg-[#FAF7F2]/10 transition-colors cursor-pointer"
            >
              <span>Read All Testimonials</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <GoogleReviewsRoller visibleCount={2} />

          <BotanicalHairline light className="my-12" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickDestinations.map((dest, idx) => (
              <LinenReveal
                key={dest.route}
                delay={idx * 0.06}
                className="border border-[#F4EFE8]/14 p-6 flex flex-col justify-between hover:border-[#D5C4AE]/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D5C4AE]/85">
                      {dest.eyebrow}
                    </span>
                    {dest.icon}
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-light text-[#FAF7F2]">
                    {dest.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#DCD3C6]/80 font-light">
                    {dest.detail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(dest.route)}
                  className="mt-6 self-start inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D5C4AE] hover:text-white transition-colors cursor-pointer"
                >
                  <span>{dest.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </LinenReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
