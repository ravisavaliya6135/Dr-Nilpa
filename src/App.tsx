import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Calendar, Phone } from "lucide-react";
import { AboutDoctorSection } from "./components/AboutDoctorSection";
import { AppointmentDrawer } from "./components/AppointmentDrawer";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HomeCareSection } from "./components/HomeCareSection";
import { HomeOverviewSection } from "./components/HomeOverviewSection";
import { LINEN_EASE, ReadingThread } from "./components/MotionPrimitives";
import { Navbar } from "./components/Navbar";
import {
  ConsultationJourneySection,
  ReviewsSection,
} from "./components/ReviewsAndJourneySection";
import { TreatmentsSection } from "./components/TreatmentsSection";
import { VisitAndBookingSection } from "./components/VisitAndBookingSection";
import { CLINIC_INFO, type TreatmentFilter } from "./data/clinicData";
import {
  type AppRoute,
  resolveRouteFromLocation,
  ROUTE_TITLES,
} from "./utils/routes";

export function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    resolveRouteFromLocation(window.location.pathname, window.location.hash)
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState("General Skin Consultation");
  const [treatmentFilter, setTreatmentFilter] = useState<TreatmentFilter>("all");
  const [showMobileBar, setShowMobileBar] = useState(false);

  const handleOpenBooking = (topic = "General Skin Consultation") => {
    setBookingTopic(topic);
    setBookingOpen(true);
  };

  const handleNavigate = useCallback(
    (nextRoute: AppRoute) => {
      if (nextRoute === currentRoute && window.location.pathname === nextRoute) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      window.history.pushState({}, "", nextRoute);
      setCurrentRoute(nextRoute);
      window.scrollTo(0, 0);
    },
    [currentRoute]
  );

  useEffect(() => {
    // Normalize legacy hash URLs (e.g., /#reviews -> /reviews) on initial load
    const resolved = resolveRouteFromLocation(
      window.location.pathname,
      window.location.hash
    );
    if (window.location.hash && window.location.pathname !== resolved) {
      window.history.replaceState({}, "", resolved);
      setCurrentRoute(resolved);
    }

    const onLocationChange = () => {
      setCurrentRoute(
        resolveRouteFromLocation(window.location.pathname, window.location.hash)
      );
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", onLocationChange);
    window.addEventListener("hashchange", onLocationChange);
    return () => {
      window.removeEventListener("popstate", onLocationChange);
      window.removeEventListener("hashchange", onLocationChange);
    };
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const threshold = currentRoute === "/" ? 520 : 180;
    const onScroll = () => setShowMobileBar(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [currentRoute]);

  const renderRouteView = () => {
    switch (currentRoute) {
      case "/about":
        return (
          <>
            <AboutDoctorSection onOpenBooking={handleOpenBooking} />
            <ConsultationJourneySection />
          </>
        );
      case "/treatments":
        return (
          <TreatmentsSection
            activeFilter={treatmentFilter}
            onFilterChange={setTreatmentFilter}
            onOpenBooking={handleOpenBooking}
          />
        );
      case "/home-care":
        return <HomeCareSection onOpenBooking={handleOpenBooking} />;
      case "/reviews":
        return <ReviewsSection />;
      case "/faqs":
        return <FaqSection onOpenBooking={handleOpenBooking} />;
      case "/visit":
        return <VisitAndBookingSection />;
      case "/":
      default:
        return (
          <>
            <HeroSection
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenBooking}
            />
            <HomeOverviewSection
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenBooking}
            />
          </>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F2EC] text-[#222623] overflow-x-clip">
        <ReadingThread />
        <Navbar
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          onOpenBooking={handleOpenBooking}
        />

        <main className={`flex-1 ${currentRoute === "/" ? "" : "pt-6 sm:pt-8"}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: LINEN_EASE }}
            >
              {renderRouteView()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />

        {/* Subtle mobile sticky call/book action strip */}
        <AnimatePresence>
          {showMobileBar && !bookingOpen && (
            <motion.div
              initial={{ y: 72, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 72, opacity: 0 }}
              transition={{ duration: 0.35, ease: LINEN_EASE }}
              className="fixed bottom-4 inset-x-4 z-30 md:hidden flex items-center gap-2 bg-[#252A26]/95 backdrop-blur-md border border-[#F4EFE8]/15 p-2 shadow-xl"
            >
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex-1 py-2.5 px-3 text-[#F4EFE8] border border-[#F4EFE8]/25 text-[11px] uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
              <button
                type="button"
                onClick={() => handleOpenBooking("General Skin Consultation")}
                className="flex-[1.5] py-2.5 px-3 bg-[#F6F2EC] text-[#222623] text-[11px] uppercase tracking-[0.16em] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Visit</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AppointmentDrawer
          isOpen={bookingOpen}
          initialTopic={bookingTopic}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
