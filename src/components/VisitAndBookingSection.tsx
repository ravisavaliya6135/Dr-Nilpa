import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const InstagramGlyph: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  ENQUIRY_TOPICS,
  getClinicStatusIST,
  OPENING_HOURS,
} from "../data/clinicData";
import { LinenReveal } from "./MotionPrimitives";

export const VisitAndBookingSection: React.FC = () => {
  const liveStatus = useMemo(() => getClinicStatusIST(), []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [mode, setMode] = useState<"In-Clinic Visit (Alkapuri)" | "Video Consultation Enquiry">(
    "In-Clinic Visit (Alkapuri)"
  );
  const [preferredDay, setPreferredDay] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please share your full name.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit contact number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappHref = buildWhatsAppUrl({ name, phone, topic, mode, preferredDay, notes });

  const handleCopySummary = async () => {
    const text = `Appointment Enquiry — ${CLINIC_INFO.name}\nName: ${name}\nPhone: ${phone}\nTopic: ${topic}\nFormat: ${mode}${
      preferredDay ? `\nPreferred time: ${preferredDay}` : ""
    }${notes ? `\nNotes: ${notes}` : ""}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="visit"
      className="py-24 sm:py-28 lg:py-36 bg-[#EFE9DF] border-t border-[#DDD4C8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <LinenReveal className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9C6B5B] font-medium">
            Visit &amp; Appointments
          </p>
          <h2 className="mt-3.5 font-serif text-3xl sm:text-5xl lg:text-[3.45rem] font-light leading-[1.06] text-[#222623]">
            Find us on <span className="italic text-[#7E5244]">RC Dutt Road, Alkapuri.</span>
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.76] text-[#55554F]">
            Advance appointments are recommended so your consultation receives dedicated time. Reach
            the desk by phone, prepare a quick enquiry below, or open directions straight to the
            clinic.
          </p>
        </LinenReveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Address, Contact & Hours */}
          <div className="lg:col-span-6 space-y-8">
            <LinenReveal className="bg-[#F6F2EC] border border-[#DDD4C8] p-7 sm:p-8 space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#9C6B5B] shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#7A766E]">
                    Clinic Address
                  </p>
                  <address className="not-italic mt-2 text-[15px] leading-[1.7] text-[#222623]">
                    {CLINIC_INFO.addressFull}
                  </address>
                  <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#77736B]">
                    {CLINIC_INFO.addressNote}
                  </p>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium text-[#222623] border-b border-[#222623] pb-0.5 hover:text-[#7E5244] hover:border-[#7E5244] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#E2DAD0]" />

              {/* Direct contact channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-start gap-3 group"
                >
                  <Phone className="w-4 h-4 text-[#9C6B5B] mt-1 shrink-0 stroke-[1.6]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A766E]">
                      Phone
                    </p>
                    <p className="mt-1 text-[14.5px] text-[#222623] tabular-nums group-hover:text-[#7E5244] transition-colors">
                      {CLINIC_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl({})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <MessageCircle className="w-4 h-4 text-[#586A5B] mt-1 shrink-0 stroke-[1.6]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A766E]">
                      WhatsApp Enquiry
                    </p>
                    <p className="mt-1 text-[14.5px] text-[#222623] tabular-nums group-hover:text-[#586A5B] transition-colors">
                      {CLINIC_INFO.phoneDisplay}
                    </p>
                    <p className="text-[10.5px] text-[#7D7971]">Confirm if booking is active</p>
                  </div>
                </a>

                <a
                  href={CLINIC_INFO.emailHref}
                  className="flex items-start gap-3 group"
                >
                  <Mail className="w-4 h-4 text-[#9C6B5B] mt-1 shrink-0 stroke-[1.6]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A766E]">
                      Email
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#222623] break-all group-hover:text-[#7E5244] transition-colors">
                      {CLINIC_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <InstagramGlyph className="w-4 h-4 text-[#9C6B5B] mt-1 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A766E]">
                      Instagram
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#222623] inline-flex items-center gap-1 group-hover:text-[#7E5244] transition-colors">
                      <span>Clinic profile</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </p>
                  </div>
                </a>
              </div>
            </LinenReveal>

            {/* Opening Hours Card */}
            <LinenReveal delay={0.1} className="bg-[#F6F2EC] border border-[#DDD4C8] p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E2DAD0]">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#9C6B5B] stroke-[1.6]" />
                  <h3 className="font-serif text-2xl text-[#222623] font-normal">Opening Hours</h3>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.04em] px-3 py-1 bg-[#EFE9DF] border border-[#DDD4C8] text-[#353935]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      liveStatus.isOpen ? "bg-[#586A5B]" : "bg-[#9C6B5B]"
                    }`}
                  />
                  {liveStatus.label}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-[#EAE2D7] text-[13.5px]">
                {OPENING_HOURS.map((row) => {
                  const isToday = row.dayIndex === liveStatus.currentDayIndex;
                  return (
                    <div
                      key={row.day}
                      className={`py-2.5 flex items-center justify-between gap-4 ${
                        isToday ? "text-[#1D211E] font-medium" : "text-[#575650]"
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.day}</span>
                        {isToday && (
                          <span className="text-[9.5px] uppercase tracking-[0.18em] text-[#9C6B5B]">
                            Today
                          </span>
                        )}
                      </dt>
                      <dd className="tabular-nums text-right">{row.display}</dd>
                    </div>
                  );
                })}
              </dl>

              <p className="mt-4 text-[11.5px] text-[#7A766E] leading-relaxed">
                Listed schedule from the current public listing. Hours and parking availability
                should be reconfirmed with the clinic prior to travelling.
              </p>
            </LinenReveal>
          </div>

          {/* Right: Appointment Enquiry Form */}
          <LinenReveal delay={0.08} className="lg:col-span-6 bg-[#F6F2EC] border border-[#DDD4C8] p-7 sm:p-10">
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#9C6B5B]">
              Appointment Request
            </p>
            <h3 className="mt-2 font-serif text-3xl sm:text-[2.25rem] font-light text-[#222623] leading-tight">
              Prepare an appointment enquiry
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#5F5E58]">
              Fill in your preferences below to prepare your enquiry for the clinic team. Slots are
              confirmed directly by phone or WhatsApp.
            </p>

            {submitted ? (
              <div className="mt-8 bg-[#EFE9DF] border border-[#CFC4B5] p-6 sm:p-7 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#586A5B] text-[#FAF7F2] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[2]" />
                  </span>
                  <div>
                    <h4 className="font-serif text-2xl text-[#222623] leading-tight">
                      Enquiry ready to send
                    </h4>
                    <p className="text-xs text-[#615F59] mt-0.5">
                      Choose how you prefer to share it with the clinic desk.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F6F2EC] border border-[#DDD4C8] p-4 text-[13px] space-y-1.5 text-[#3B3E3B]">
                  <p>
                    <span className="text-[#78746C]">Name:</span> {name}
                  </p>
                  <p className="tabular-nums">
                    <span className="text-[#78746C]">Phone:</span> {phone}
                  </p>
                  <p>
                    <span className="text-[#78746C]">Topic:</span> {topic}
                  </p>
                  <p>
                    <span className="text-[#78746C]">Format:</span> {mode}
                  </p>
                  {preferredDay && (
                    <p>
                      <span className="text-[#78746C]">Preferred day/time:</span> {preferredDay}
                    </p>
                  )}
                  {notes && (
                    <p>
                      <span className="text-[#78746C]">Notes:</span> {notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#252A26] text-[#F6F2EC] px-5 py-3 text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#3A413B] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-[#252A26] text-[#222623] px-5 py-3 text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#252A26] hover:text-[#F6F2EC] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Clinic Now</span>
                  </a>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 text-[#5D5B55] hover:text-[#222623] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#586A5B]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Details copied" : "Copy enquiry text"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-[#7E5244] underline underline-offset-4 hover:text-[#222623] cursor-pointer"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="visit-name"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5D5B55] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="visit-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm text-[#222623] placeholder:text-[#A39B90] focus:border-[#9C6B5B] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="visit-phone"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5D5B55] mb-2"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="visit-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm text-[#222623] placeholder:text-[#A39B90] tabular-nums focus:border-[#9C6B5B] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5D5B55] mb-2">
                    Preferred Format
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(["In-Clinic Visit (Alkapuri)", "Video Consultation Enquiry"] as const).map(
                      (option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setMode(option)}
                          className={`px-3.5 py-2.5 text-xs tracking-[0.03em] border text-left transition-colors cursor-pointer ${
                            mode === option
                              ? "border-[#252A26] bg-[#252A26] text-[#F6F2EC]"
                              : "border-[#D4C9BA] bg-[#FAF7F2] text-[#454743] hover:border-[#9C6B5B]"
                          }`}
                        >
                          {option}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="visit-topic"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5D5B55] mb-2"
                    >
                      Concern / Service
                    </label>
                    <select
                      id="visit-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm text-[#222623] focus:border-[#9C6B5B] focus:outline-none transition-colors"
                    >
                      {ENQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="visit-day"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5D5B55] mb-2"
                    >
                      Preferred Day / Time
                    </label>
                    <input
                      id="visit-day"
                      type="text"
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value)}
                      placeholder="e.g., Thursday afternoon"
                      className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm text-[#222623] placeholder:text-[#A39B90] focus:border-[#9C6B5B] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="visit-notes"
                    className="block text-[10.5px] uppercase tracking-[0.18em] text-[#5D5B55] mb-2"
                  >
                    Brief Notes (Optional)
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your concern briefly or any question on availability, bridal timeline, or kits..."
                    className="w-full bg-[#FAF7F2] border border-[#D4C9BA] px-3.5 py-2.5 text-sm text-[#222623] placeholder:text-[#A39B90] focus:border-[#9C6B5B] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {error && <p className="text-xs text-[#9C3D2E]">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#252A26] text-[#F6F2EC] text-[11.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#3A413B] transition-colors cursor-pointer"
                >
                  Prepare Enquiry Summary
                </button>

                <p className="text-[11px] leading-relaxed text-[#7B776F]">
                  {CLINIC_INFO.feesNote} Submitting prepares your details so you can message via
                  WhatsApp or call directly without retyping.
                </p>
              </form>
            )}
          </LinenReveal>
        </div>

        {/* Full-width Architectural Map Panel */}
        <LinenReveal delay={0.14} className="mt-10 bg-[#F6F2EC] border border-[#DDD4C8] p-3">
          <div className="aspect-[16/9] sm:aspect-[21/8] w-full overflow-hidden bg-[#E3DBD0]">
            <iframe
              title="Map showing GJ Buildcon LLP, RC Dutt Road, Opposite Hotel Express, Alkapuri, Vadodara"
              src={CLINIC_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 clinic-map-frame"
            />
          </div>
          <div className="px-2 pt-3 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#66635C]">
            <span>
              3rd Floor, Shop 303, GJ Buildcon LLP · RC Dutt Road, Opposite Hotel Express, Alkapuri,
              Vadodara 390007
            </span>
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#222623] font-medium hover:text-[#7E5244] transition-colors shrink-0"
            >
              <span>Get directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </LinenReveal>
      </div>
    </section>
  );
};
