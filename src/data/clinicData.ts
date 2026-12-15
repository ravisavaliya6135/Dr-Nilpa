export interface TreatmentItem {
  id: string;
  title: string;
  category: "skin" | "laser" | "hair" | "bridal";
  categoryLabel: string;
  subtitle: string;
  description: string;
  suitedFor: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  confirmationNote?: string;
}

export interface HomeCareCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface GoogleTestimonial {
  id: string;
  reviewerName: string;
  rating: number;
  relativeDate: string;
  serviceHighlight: string;
  quote: string;
}

export interface FeedbackTheme {
  id: string;
  number: string;
  theme: string;
  reflection: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  note?: string;
}

export interface DayHours {
  day: string;
  dayIndex: number; // 0 = Sun, 1 = Mon, ... 6 = Sat
  openHour: number | null;
  closeHour: number | null;
  display: string;
}

export const CLINIC_INFO = {
  name: "Dr Nilpa's Cosmetic Clinic",
  shortName: "Dr Nilpa's",
  tagline: "Cosmetic Clinic · Skin & Hair Care",
  specialist: "Dr. Nilpa Patel",
  specialistRole: "Cosmetic Physician",
  rating: "4.7",
  reviewCount: 49,
  phoneDisplay: "+91 76009 91778",
  phoneHref: "tel:+917600991778",
  whatsappNumber: "917600991778",
  email: "drnilpapatel@gmail.com",
  emailHref: "mailto:drnilpapatel@gmail.com",
  areaShort: "Alkapuri, Vadodara",
  streetShort: "RC Dutt Road, Opposite Hotel Express",
  addressFull:
    "3rd Floor, Shop 303, GJ Buildcon LLP, RC Dutt Road, Opposite Hotel Express, Vishwas Colony, Alkapuri, Vadodara, Gujarat 390007, India",
  pinCode: "390007",
  googleMapsUrl:
    "https://www.google.com/maps/place/Dr+Nilpa's+Cosmetic+Clinic/@22.3105605,73.1700055,17z/data=!3m1!4b1!4m6!3m5!1s0x395fc98430f2d833:0xb7faf5b2fe562263!8m2!3d22.3105605!4d73.1700055!16s%2Fg%2F11fjzx7b5v",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=GJ+Buildcon+LLP,+RC+Dutt+Road,+Opposite+Hotel+Express,+Vishwas+Colony,+Alkapuri,+Vadodara,+Gujarat+390007&output=embed",
  instagramUrl: "https://www.instagram.com/",
  appointmentNote: "Advance appointment recommended",
  generalPracticeYears: "~23",
  cosmeticPracticeYears: "~7",
  addressNote:
    "Based on the current Google Maps and public business listing on RC Dutt Road (an older directory referenced Race Course Road). Please confirm directions when scheduling.",
  experienceNote:
    "Reported from public directory profiles; exact qualifications and experience figures may be confirmed directly with the clinic.",
  feesNote:
    "Consultation fees and individual treatment charges are shared directly upon enquiry.",
};

export const OPENING_HOURS: DayHours[] = [
  { day: "Monday", dayIndex: 1, openHour: 11, closeHour: 18, display: "11:00 AM – 6:00 PM" },
  { day: "Tuesday", dayIndex: 2, openHour: 11, closeHour: 18, display: "11:00 AM – 6:00 PM" },
  { day: "Wednesday", dayIndex: 3, openHour: 11, closeHour: 18, display: "11:00 AM – 6:00 PM" },
  { day: "Thursday", dayIndex: 4, openHour: 11, closeHour: 18, display: "11:00 AM – 6:00 PM" },
  { day: "Friday", dayIndex: 5, openHour: 11, closeHour: 18, display: "11:00 AM – 6:00 PM" },
  { day: "Saturday", dayIndex: 6, openHour: 11, closeHour: 15, display: "11:00 AM – 3:00 PM" },
  { day: "Sunday", dayIndex: 0, openHour: null, closeHour: null, display: "Not listed · Call to confirm" },
];

export interface ClinicLiveStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentDayIndex: number;
}

export function getClinicStatusIST(): ClinicLiveStatus {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);

    const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hourVal = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
    const minuteVal = Number(parts.find((p) => p.type === "minute")?.value ?? 0);

    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    const currentDayIndex = dayMap[weekdayStr] ?? 1;
    const today = OPENING_HOURS.find((h) => h.dayIndex === currentDayIndex) ?? OPENING_HOURS[0];
    const currentDecimal = hourVal + minuteVal / 60;

    if (today.openHour !== null && today.closeHour !== null) {
      if (currentDecimal >= today.openHour && currentDecimal < today.closeHour) {
        const closingFormatted = today.closeHour === 15 ? "3:00 PM" : "6:00 PM";
        return {
          isOpen: true,
          label: "Open now (IST)",
          detail: `Listed today until ${closingFormatted}`,
          currentDayIndex,
        };
      }
      if (currentDecimal < today.openHour) {
        return {
          isOpen: false,
          label: "Opens today at 11:00 AM",
          detail: `${today.day}: ${today.display}`,
          currentDayIndex,
        };
      }
    }

    const nextDay =
      currentDayIndex === 6 || currentDayIndex === 0
        ? "Monday at 11:00 AM"
        : "tomorrow at 11:00 AM";

    return {
      isOpen: false,
      label: "Currently closed",
      detail: `Next listed hours: ${nextDay}`,
      currentDayIndex,
    };
  } catch {
    return {
      isOpen: false,
      label: "Mon–Fri 11 AM–6 PM",
      detail: "Sat 11 AM–3 PM · Confirm hours by phone",
      currentDayIndex: 1,
    };
  }
}

export type TreatmentFilter = "all" | "skin" | "laser" | "hair";

export const TREATMENT_FILTERS: { id: TreatmentFilter; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "skin", label: "Skin & Facial" },
  { id: "laser", label: "Laser & Body" },
  { id: "hair", label: "Hair & Occasion" },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: "laser-hair-removal",
    title: "Laser Hair Removal",
    category: "laser",
    categoryLabel: "Laser Care",
    subtitle: "Targeted cosmetic reduction for face and body",
    description:
      "In-clinic cosmetic laser hair reduction sessions guided by an initial assessment of skin and hair characteristics, with clear explanations of expected sessions and aftercare.",
    suitedFor: "Unwanted facial hair & body hair reduction",
    image: "/images/service-laser.jpg",
    imageAlt: "Clean modern cosmetic laser hair removal treatment room in sunlit neutral tones",
    imagePosition: "object-[50%_72%]",
  },
  {
    id: "medifacials-medicleanups",
    title: "Medifacials & Medicleanups",
    category: "skin",
    categoryLabel: "Skin Maintenance",
    subtitle: "Clinical-grade facial cleansing and upkeep",
    description:
      "Doctor-guided facial and skin-cleaning treatments curated around your skin type to support day-to-day clarity, gentle exfoliation, hydration, and routine maintenance.",
    suitedFor: "Dullness, congestion & regular skin maintenance",
    image: "/images/service-medifacial.jpg",
    imageAlt: "Serene hydrating medifacial session inside a sunlit cosmetic skin care clinic",
  },
  {
    id: "hair-fall-treatment",
    title: "Hair Fall Treatment",
    category: "hair",
    categoryLabel: "Hair & Scalp",
    subtitle: "Structured consultation and ongoing care plans",
    description:
      "Detailed discussions exploring hair fall patterns, scalp condition, and daily routines—combining in-clinic care recommendations with personalized home hair-care guidance.",
    suitedFor: "Hair fall concerns & overall hair-quality support",
    image: "/images/service-haircare.jpg",
    imageAlt: "Gentle scalp serum evaluation during a hair-fall care consultation",
  },
  {
    id: "non-surgical-face-lift",
    title: "Non-Surgical Face Lift",
    category: "skin",
    categoryLabel: "Facial Rejuvenation",
    subtitle: "Thoughtful, non-invasive cosmetic facial care",
    description:
      "Consultation-led non-surgical cosmetic facial options designed for clients exploring subtle tone, firmness, and facial upkeep without surgical downtime.",
    suitedFor: "Mature skin & facial contour maintenance",
    image: "/images/service-facelift.jpg",
    imageAlt: "Calm portrait representing natural non-surgical cosmetic facial care",
    imagePosition: "object-[50%_20%]",
  },
  {
    id: "body-scrubbing-polishing",
    title: "Body Scrubbing & Polishing",
    category: "laser",
    categoryLabel: "Body Care",
    subtitle: "Restorative exfoliation and texture smoothing",
    description:
      "Full or focused body skin-care exfoliation and polishing sessions tailored for seasonal refresh, dryness relief, and smooth, well-cared-for skin ahead of special events.",
    suitedFor: "Uneven skin texture & seasonal skin care",
    image: "/images/service-bodypolish.jpg",
    imageAlt: "Minimalist stoneware bowl of botanical body polish with folded sand linen towels",
    imagePosition: "object-[50%_62%]",
  },
  {
    id: "bridal-groom-packages",
    title: "Bride & Groom Packages",
    category: "hair",
    categoryLabel: "Special Occasions",
    subtitle: "Planned pre-wedding skin & grooming timelines",
    description:
      "Coordinated skin-care preparation and grooming plans crafted in advance of weddings and family celebrations, aligned with your event calendar and personal comfort.",
    suitedFor: "Brides, grooms & milestone celebrations",
    image: "/images/service-bridal.jpg",
    imageAlt: "Serene Indian bride-to-be with fresh radiant natural skin surrounded by jasmine buds",
    imagePosition: "object-[50%_20%]",
    confirmationNote: "Confirm current package availability with the clinic",
  },
  {
    id: "wart-removal",
    title: "Wart Removal",
    category: "skin",
    categoryLabel: "Cosmetic Procedure",
    subtitle: "In-clinic cosmetic assessment and care",
    description:
      "Doctor-evaluated cosmetic treatment for unwanted warts, preceded by a clear discussion of the procedure, comfort considerations, and simple post-visit skin care.",
    suitedFor: "Unwanted cosmetic skin warts",
    image: "/images/service-consultation.jpg",
    imageAlt: "Minimalist cosmetic dermatology consultation desk with magnifying instrument",
  },
];

export const ADDITIONAL_OFFERINGS: {
  title: string;
  note: string;
  enquiryTopic: string;
}[] = [
  {
    title: "Video Consultations",
    note: "Listed across public directories for remote skin & hair guidance. Please call to confirm current availability.",
    enquiryTopic: "Video Consultation",
  },
  {
    title: "Personalized Skin & Hair Routines",
    note: "Step-by-step daily regimens tailored to your climate, schedule, and specific concerns.",
    enquiryTopic: "Personalized Skin / Hair Routine",
  },
  {
    title: "Daily & Monthly Care Kits",
    note: "Structured home-care skin and hair combinations designed to complement clinic visits.",
    enquiryTopic: "Daily / Monthly Home-Care Kits",
  },
  {
    title: "Hair Extensions Enquiry",
    note: "Mentioned in an older directory listing as an exclusive dealership—contact the clinic to verify availability.",
    enquiryTopic: "Hair Extensions Enquiry",
  },
];

export const CONCERN_SHORTCUTS: {
  label: string;
  filter: TreatmentFilter;
  topic: string;
}[] = [
  { label: "Hair fall & thinning", filter: "hair", topic: "Hair Fall Treatment" },
  { label: "Unwanted facial hair", filter: "laser", topic: "Laser Hair Removal" },
  { label: "Routine skin upkeep", filter: "skin", topic: "Medifacials & Medicleanups" },
  { label: "Wedding skin preparation", filter: "hair", topic: "Bride & Groom Packages" },
  { label: "Non-surgical facial lift", filter: "skin", topic: "Non-Surgical Face Lift" },
  { label: "Cosmetic wart removal", filter: "skin", topic: "Wart Removal" },
  { label: "Personalized home routine", filter: "all", topic: "Personalized Skin / Hair Routine" },
];

export const HOME_CARE_CATEGORIES: HomeCareCategory[] = [
  {
    id: "sunscreen",
    number: "01",
    title: "Sunscreen Lotion",
    summary: "Daily sun-protection essentials suited to everyday Gujarat weather.",
    detail:
      "Recommended during consultation according to your skin type, outdoor exposure, and comfort with texture as a core step in every routine.",
  },
  {
    id: "facial-care-kits",
    number: "02",
    title: "Facial Care Kits",
    summary: "Coordinated facial upkeep sets between clinic visits.",
    detail:
      "Structured cleansers and supportive facial care combinations discussed alongside medifacials or individual skin consultations.",
  },
  {
    id: "daily-skin-kits",
    number: "03",
    title: "Daily Skin-Care Kits",
    summary: "Simple, sustainable morning and evening regimens.",
    detail:
      "Designed to keep everyday care practical and consistent without overwhelming multi-step shelves.",
  },
  {
    id: "monthly-skin-kits",
    number: "04",
    title: "Monthly Skin-Care Kits",
    summary: "Ongoing cycle support paired with seasonal skin changes.",
    detail:
      "Curated monthly replenishment options reviewed with the clinic as your skin needs evolve through the year.",
  },
  {
    id: "hair-care-products",
    number: "05",
    title: "Hair-Care Products & Kits",
    summary: "Scalp and strand care guided by hair-fall consultations.",
    detail:
      "Frequently appreciated in patient feedback for practical guidance accompanying hair-fall and hair-quality care plans.",
  },
  {
    id: "home-treatment",
    number: "06",
    title: "Home-Care Treatment Products",
    summary: "Targeted support selected after in-person evaluation.",
    detail:
      "Suggested selectively by Dr. Nilpa Patel based on your individual assessment and any in-clinic cosmetic procedures planned.",
  },
];

export const GOOGLE_TESTIMONIALS: GoogleTestimonial[] = [
  {
    id: "review-maitri-khakhar",
    reviewerName: "maitri khakhar",
    rating: 5,
    relativeDate: "2 weeks ago",
    serviceHighlight: "Pre-Wedding Body Polishing",
    quote:
      "Great treatments and got my body polishing before my wedding and it was a great experience ! Amazing staff and Dr. Nilpa makes sure everything is personalised and I highly recommend it.",
  },
  {
    id: "review-maitry-panchal",
    reviewerName: "Maitry Panchal",
    rating: 5,
    relativeDate: "9 months ago",
    serviceHighlight: "Skin Care & Home-Care Kits",
    quote:
      "Dr. Nilpa Patel is extremely good with her patients. She listens calmly and always gives enough time to understand every concern. I have been visiting her clinic for the past 15 years, and my experience has always been excellent.\nI highly recommend her sunscreen lotion and facial kit - both are very eftective and give great results. I am looking forward to trying her other products and services as well.\nI have seen her professional journey over the years. She is very hardworking and always focuses on researching and developing good, natural products suitable for all skin types.\nHer staff is also very well trained, polite, and supportive.\nHighly recommended.",
  },
  {
    id: "review-nilpa-patel",
    reviewerName: "nilpa patel",
    rating: 5,
    relativeDate: "11 months ago",
    serviceHighlight: "Facial Laser Hair Removal",
    quote:
      "I’ve been taking laser hair removal treatment for my face at Dr. Nilpa patel cosmetic clinic, and I’m extremely happy with the results. Dr. Nilpa patel is incredibly patient, friendly, and highly knowledgeable. She listens carefully to every concern and explains each step of the treatment in detail, which makes the whole process very comfortable. She is truly professional and ensures you understand everything clearly. I’ve seen amazing results. Thank you so much Dr. Nilpa patel",
  },
  {
    id: "review-kunjal-pandya",
    reviewerName: "Kunjal Pandya",
    rating: 5,
    relativeDate: "9 months ago",
    serviceHighlight: "12+ Years · Skin Products & Sunscreen",
    quote:
      "I am using her products since last 12 years... very happy with Dr Nilpa and her skin products... fan of her sunscreen actually\nAnd Last but not the least...Very friendly staff and environment... way to go Dr Nilpa",
  },
];

export const FEEDBACK_THEMES: FeedbackTheme[] = [
  {
    id: "attentive",
    number: "01",
    theme: "Patient & Attentive Consultation",
    reflection:
      "Visitors consistently appreciate taking unhurried time with Dr. Nilpa Patel, feeling heard before any treatment or product is suggested.",
    context: "Consultation Experience",
  },
  {
    id: "clarity",
    number: "02",
    theme: "Clear Treatment Explanations",
    reflection:
      "Public feedback notes that procedures, suitability, and everyday expectations are explained calmly in straightforward, accessible terms.",
    context: "Doctor Communication",
  },
  {
    id: "staff",
    number: "03",
    theme: "Polite & Supportive Staff",
    reflection:
      "Patients mention a courteous, reassuring clinic team that makes appointments, queries, and follow-up visits feel comfortable.",
    context: "Hospitality & Care",
  },
  {
    id: "environment",
    number: "04",
    theme: "Clean, Professional Setting",
    reflection:
      "The Alkapuri clinic is frequently recognized for maintaining a tidy, serene, and well-organized atmosphere during visits.",
    context: "Clinic Environment",
  },
  {
    id: "laser-feedback",
    number: "05",
    theme: "Laser Hair Removal Comfort",
    reflection:
      "Several client reviews share positive experiences with laser hair removal guidance and attentiveness across scheduled sessions.",
    context: "In-Clinic Procedures",
  },
  {
    id: "hair-routines",
    number: "06",
    theme: "Thoughtful Hair & Skin Routines",
    reflection:
      "Visitors highlight personalized recommendations—particularly practical hair-care guidance and supportive home-care products.",
    context: "Ongoing Maintenance",
  },
];

export const CONSULTATION_STEPS = [
  {
    step: "01",
    title: "Listen & Understand",
    description:
      "Every visit starts with a calm conversation around your skin or hair history, daily routine, lifestyle, and what you hope to maintain or address.",
  },
  {
    step: "02",
    title: "Clear Guidance & Options",
    description:
      "Dr. Nilpa Patel walks you through suitable cosmetic treatments, session timelines, and practical considerations so you can decide comfortably.",
  },
  {
    step: "03",
    title: "Clinic Care & Home Routine",
    description:
      "Selected in-clinic procedures are supported by uncomplicated daily or monthly home-care recommendations tailored to sustain everyday care.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "location",
    question: "Where is Dr Nilpa's Cosmetic Clinic located?",
    answer:
      "According to the current Google Maps and public business listing, the clinic is located at 3rd Floor, Shop 303, GJ Buildcon LLP, RC Dutt Road, Opposite Hotel Express, Vishwas Colony, Alkapuri, Vadodara, Gujarat 390007, India.",
    note: "An older directory mentions an address near Race Course; please confirm directions when booking.",
  },
  {
    id: "booking",
    question: "How can I book an appointment?",
    answer:
      "Advance appointments are recommended. You can call the clinic directly at +91 76009 91778, send an enquiry through the form on this website, or email drnilpapatel@gmail.com to check upcoming slot availability.",
    note: "If messaging on WhatsApp (+91 76009 91778), please confirm whether WhatsApp booking is currently monitored.",
  },
  {
    id: "laser",
    question: "Does the clinic provide laser hair removal?",
    answer:
      "Yes, cosmetic laser hair reduction for unwanted facial and body hair is among the clinic's publicly listed services. A prior consultation helps confirm suitability and an estimated session schedule.",
  },
  {
    id: "hair-fall",
    question: "Does the clinic provide hair fall treatment?",
    answer:
      "Yes, hair fall consultations, ongoing care plans, and hair-quality guidance are core listed offerings, combining doctor evaluation with recommended care routines.",
  },
  {
    id: "bridal",
    question: "Are bridal and groom skin-care packages available?",
    answer:
      "Bride and groom skin-care preparation and grooming packages are mentioned in an older public business directory. Because event plans vary, please contact the clinic directly to confirm current package availability and ideal lead time.",
  },
  {
    id: "products",
    question: "Does the clinic offer skin and hair home-care products?",
    answer:
      "The clinic is associated with curated home-care offerings including sunscreen lotion, facial care kits, daily and monthly skin-care kits, and hair-care products. Contact the clinic or ask during your consultation for current product availability.",
    note: "Specific ingredients, catalogue availability, and pricing are provided directly by the clinic.",
  },
  {
    id: "video",
    question: "Are online or video consultations available?",
    answer:
      "Video consultations are listed in an older public business directory. If you are travelling or unable to visit RC Dutt Road in person, please call +91 76009 91778 to confirm whether remote slots are currently open.",
  },
  {
    id: "fees-hours",
    question: "What are the clinic hours and consultation charges?",
    answer:
      "Listed hours are Monday to Friday from 11:00 AM to 6:00 PM, and Saturday from 11:00 AM to 3:00 PM (Sunday hours are not listed). Consultation fees, treatment charges, payment methods, and parking details are not published online—please verify directly when scheduling.",
  },
];

export const ENQUIRY_TOPICS = [
  "General Skin Consultation",
  "Laser Hair Removal",
  "Medifacials & Medicleanups",
  "Hair Fall Treatment",
  "Non-Surgical Face Lift",
  "Body Scrubbing & Polishing",
  "Wart Removal",
  "Bride & Groom Packages",
  "Home-Care Products / Kits",
  "Daily / Monthly Home-Care Kits",
  "Video Consultation",
  "Personalized Skin / Hair Routine",
  "Hair Extensions Enquiry",
];

export function buildWhatsAppUrl(params: {
  name?: string;
  phone?: string;
  topic?: string;
  mode?: string;
  preferredDay?: string;
  notes?: string;
}): string {
  const lines = ["Hello Dr Nilpa's Cosmetic Clinic,"];
  lines.push("I would like to enquire about an appointment.");
  if (params.topic) lines.push(`Area of interest: ${params.topic}`);
  if (params.mode) lines.push(`Preferred format: ${params.mode}`);
  if (params.preferredDay) lines.push(`Preferred day/time: ${params.preferredDay}`);
  if (params.name) lines.push(`Name: ${params.name}`);
  if (params.phone) lines.push(`Contact: ${params.phone}`);
  if (params.notes) lines.push(`Notes: ${params.notes}`);
  lines.push("Please let me know current availability and details. Thank you.");
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
