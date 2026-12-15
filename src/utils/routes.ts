export type AppRoute =
  | "/"
  | "/about"
  | "/treatments"
  | "/home-care"
  | "/reviews"
  | "/faqs"
  | "/visit";

export interface NavItem {
  label: string;
  path: AppRoute;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Treatments", path: "/treatments" },
  { label: "Home Care", path: "/home-care" },
  { label: "Reviews", path: "/reviews" },
  { label: "FAQs", path: "/faqs" },
  { label: "Visit", path: "/visit" },
];

export const ROUTE_TITLES: Record<AppRoute, string> = {
  "/": "Dr Nilpa's Cosmetic Clinic — Doctor-Led Skin & Hair Care, Alkapuri, Vadodara",
  "/about": "About Dr. Nilpa Patel — Dr Nilpa's Cosmetic Clinic",
  "/treatments": "In-Clinic Treatments — Dr Nilpa's Cosmetic Clinic",
  "/home-care": "Home-Care Rituals & Kits — Dr Nilpa's Cosmetic Clinic",
  "/reviews": "Patient Testimonials & Google Reviews — Dr Nilpa's Cosmetic Clinic",
  "/faqs": "Common Questions & Visit Guide — Dr Nilpa's Cosmetic Clinic",
  "/visit": "Location, Hours & Appointments — Dr Nilpa's Cosmetic Clinic",
};

const HASH_TO_ROUTE: Record<string, AppRoute> = {
  "#top": "/",
  "#about": "/about",
  "#treatments": "/treatments",
  "#home-care": "/home-care",
  "#reviews": "/reviews",
  "#faqs": "/faqs",
  "#visit": "/visit",
};

const VALID_ROUTES = new Set<string>(Object.keys(ROUTE_TITLES));

export function resolveRouteFromLocation(pathname: string, hash: string): AppRoute {
  if (hash && HASH_TO_ROUTE[hash.toLowerCase()]) {
    return HASH_TO_ROUTE[hash.toLowerCase()];
  }
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  if (VALID_ROUTES.has(cleaned)) {
    return cleaned as AppRoute;
  }
  return "/";
}
