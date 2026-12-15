import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, MessageCircle, Phone, X } from "lucide-react";
import { buildWhatsAppUrl, CLINIC_INFO, ENQUIRY_TOPICS } from "../data/clinicData";
import { LINEN_EASE } from "./MotionPrimitives";

interface AppointmentDrawerProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

export const AppointmentDrawer: React.FC<AppointmentDrawerProps> = ({
  isOpen,
  initialTopic,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(initialTopic || ENQUIRY_TOPICS[0]);
  const [mode, setMode] = useState<"In-Clinic Visit (Alkapuri)" | "Video Consultation Enquiry">(
    "In-Clinic Visit (Alkapuri)"
  );
  const [preferredDay, setPreferredDay] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTopic(ENQUIRY_TOPICS.includes(initialTopic) ? initialTopic : ENQUIRY_TOPICS[0]);
      setMode(
        initialTopic === "Video Consultation"
          ? "Video Consultation Enquiry"
          : "In-Clinic Visit (Alkapuri)"
      );
      setReady(false);
      setError("");
    }
  }, [isOpen, initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    setReady(true);
  };

  const whatsappUrl = buildWhatsAppUrl({ name, phone, topic, mode, preferredDay, notes });
  const mailtoUrl = `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(
    `Appointment Enquiry: ${topic}`
  )}&body=${encodeURIComponent(
    `Hello Dr Nilpa's Cosmetic Clinic,\n\nName: ${name}\nPhone: ${phone}\nConcern/Service: ${topic}\nFormat: ${mode}\nPreferred day/time: ${
      preferredDay || "Flexible"
    }\nNotes: ${notes || "-"}\n\nPlease share upcoming appointment availability.`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#181B18]/60 backdrop-blur-[2px]"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.46, ease: LINEN_EASE }}
            className="relative w-full max-w-lg bg-[#F6F2EC] text-[#222623] h-full overflow-y-auto shadow-2xl border-l border-[#DDD4C8] flex flex-col"
          >
            <div className="sticky top-0 z-10 bg-[#F6F2EC]/95 backdrop-blur-sm border-b border-[#DDD4C8] px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C6B5B]">
                  {CLINIC_INFO.name}
                </p>
                <h2 id="drawer-title" className="font-serif text-2xl sm:text-3xl font-light mt-1">
                  Request an Appointment
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appointment drawer"
                className="p-2 text-[#5B5A55] hover:text-[#222623] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.6]" />
              </button>
            </div>

            <div className="p-6 sm:p-8 flex-1 space-y-6">
              <div className="bg-[#EFE9DF] border border-[#DDD4C8] px-4 py-3 text-xs leading-relaxed text-[#55544E] flex items-center justify-between gap-3">
                <span>Mon–Fri 11 AM–6 PM · Sat 11 AM–3 PM</span>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-medium text-[#222623] tabular-nums shrink-0 hover:text-[#7E5244]"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>

              {ready ? (
                <div className="space-y-5 pt-2">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#586A5B] text-white flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 stroke-[2]" />
                    </span>
                    <div>
                      <p className="font-serif text-2xl text-[#222623] leading-tight">
                        Your enquiry is prepared
                      </p>
                      <p className="text-xs text-[#66645E]">
                        Forward directly to the clinic to check slot availability.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#EFE9DF] border border-[#DDD4C8] p-5 text-[13.5px] space-y-2 text-[#333633]">
                    <div>
                      <span className="text-[#78746C]">Name:</span> {name}
                    </div>
                    <div className="tabular-nums">
                      <span className="text-[#78746C]">Phone:</span> {phone}
                    </div>
                    <div>
                      <span className="text-[#78746C]">Topic:</span> {topic}
                    </div>
                    <div>
                      <span className="text-[#78746C]">Format:</span> {mode}
                    </div>
                    {preferredDay && (
                      <div>
                        <span className="text-[#78746C]">Preferred day:</span> {preferredDay}
                      </div>
                    )}
                    {notes && (
                      <div>
                        <span className="text-[#78746C]">Notes:</span> {notes}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 bg-[#252A26] text-[#F6F2EC] text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#3A413B] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="w-full py-3.5 border border-[#252A26] text-[#222623] text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-[#EFE9DF] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {CLINIC_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="w-full py-3 border border-[#D4C9BA] text-[#4E4E49] text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-2 hover:border-[#252A26] hover:text-[#222623] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReady(false)}
                    className="text-xs text-[#7E5244] underline underline-offset-4 cursor-pointer"
                  >
                    Edit enquiry details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="drawer-topic"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5E5C56] mb-1.5"
                    >
                      Service or Concern
                    </label>
                    <select
                      id="drawer-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm focus:border-[#9C6B5B] focus:outline-none"
                    >
                      {ENQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5E5C56] mb-1.5">
                      Consultation Format
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(
                        ["In-Clinic Visit (Alkapuri)", "Video Consultation Enquiry"] as const
                      ).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setMode(opt)}
                          className={`px-3 py-2.5 text-xs border text-left transition-colors cursor-pointer ${
                            mode === opt
                              ? "bg-[#252A26] text-[#F6F2EC] border-[#252A26]"
                              : "bg-[#FAF7F2] text-[#4A4B46] border-[#D4C9BA] hover:border-[#9C6B5B]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-name"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5E5C56] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="drawer-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm placeholder:text-[#A39B90] focus:border-[#9C6B5B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-phone"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5E5C56] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="drawer-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm tabular-nums placeholder:text-[#A39B90] focus:border-[#9C6B5B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-day"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5E5C56] mb-1.5"
                    >
                      Preferred Day / Window
                    </label>
                    <input
                      id="drawer-day"
                      type="text"
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value)}
                      placeholder="e.g., Saturday morning"
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm placeholder:text-[#A39B90] focus:border-[#9C6B5B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-notes"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5E5C56] mb-1.5"
                    >
                      Notes (Optional)
                    </label>
                    <textarea
                      id="drawer-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any brief questions or context..."
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm placeholder:text-[#A39B90] focus:border-[#9C6B5B] focus:outline-none resize-none"
                    />
                  </div>

                  {error && <p className="text-xs text-[#9C3D2E]">{error}</p>}

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#252A26] text-[#F6F2EC] text-[11.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#3A413B] transition-colors cursor-pointer"
                  >
                    Continue to Send Enquiry
                  </button>
                </form>
              )}
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-[#DDD4C8] bg-[#EFE9DF]/70 text-[11px] leading-relaxed text-[#716D65]">
              Shop 303, GJ Buildcon LLP, RC Dutt Road, Opposite Hotel Express, Alkapuri, Vadodara
              390007. Fees and exact slot availability are confirmed directly by the clinic.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
