export type ZoneId = "basic" | "premium" | "vip";

export interface Zone {
  id: ZoneId;
  name: string;
  tagline: string;
  hourly: number;
  specs: { label: string; value: string }[];
  perks: string[];
}

export const ZONES: Zone[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Solid rigs for everyday grinding.",
    hourly: 2,
    specs: [
      { label: "CPU", value: "AMD Ryzen 5 7600" },
      { label: "GPU", value: "GeForce RTX 4060 8GB" },
      { label: "RAM", value: "16GB DDR5" },
      { label: "Monitor", value: '24" Full HD, 144Hz' },
      { label: "Keyboard", value: "Membrane gaming keyboard, RGB" },
      { label: "Mouse", value: "Wired gaming mouse, 12K DPI" },
      { label: "Headset", value: "Basic wired gaming headset" },
      { label: "Chair", value: "Standard gaming chair" },
    ],
    perks: ["Open floor seating"],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Faster frames, sharper screens.",
    hourly: 3.5,
    specs: [
      { label: "CPU", value: "AMD Ryzen 7 7800X3D" },
      { label: "GPU", value: "GeForce RTX 4070 12GB" },
      { label: "RAM", value: "32GB DDR5" },
      { label: "Monitor", value: '27" QHD, 240Hz' },
      { label: "Keyboard", value: "Mechanical keyboard, linear switches" },
      { label: "Mouse", value: "Lightweight wired mouse, 26K DPI" },
      { label: "Headset", value: "Wireless gaming headset" },
      { label: "Chair", value: "Padded gaming chair with lumbar support" },
    ],
    perks: ["Quieter zone", "Extra-large mousepads"],
  },
  {
    id: "vip",
    name: "VIP",
    tagline: "The best seat in the house.",
    hourly: 5,
    specs: [
      { label: "CPU", value: "AMD Ryzen 9 7950X3D" },
      { label: "GPU", value: "GeForce RTX 4080 16GB" },
      { label: "RAM", value: "64GB DDR5" },
      { label: "Monitor", value: '32" QHD OLED, 360Hz' },
      { label: "Keyboard", value: "Hot-swap mechanical keyboard, optical switches" },
      { label: "Mouse", value: "Ultralight wireless mouse, 30K DPI" },
      { label: "Headset", value: "Premium wireless headset, spatial audio" },
      { label: "Chair", value: "Ergonomic mesh chair" },
    ],
    perks: ["Private booth", "Priority service to your desk"],
  },
];

export interface Package {
  id: string;
  name: string;
  hours: number;
  /** Fraction off the hourly total, e.g. 0.1 = 10% off. */
  discount: number;
  note: string;
}

export const PACKAGES: Package[] = [
  { id: "3h", name: "3 Hours", hours: 3, discount: 0.1, note: "Any time" },
  { id: "5h", name: "5 Hours", hours: 5, discount: 0.15, note: "Any time" },
  { id: "night", name: "All-Night", hours: 8, discount: 0.25, note: "8 hours, 11pm – 7am" },
];

const round2 = (n: number) => Math.round(n * 100) / 100;

export function packagePrice(zone: Zone, pkg: Package): number {
  return round2(zone.hourly * pkg.hours * (1 - pkg.discount));
}

/** Price for a visit: a matching package if one exists, otherwise hourly. */
export function visitPrice(zone: Zone, hours: number): number {
  const pkg = PACKAGES.find((p) => p.hours === hours);
  return pkg ? packagePrice(zone, pkg) : round2(zone.hourly * hours);
}

export function formatPrice(n: number): string {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

/* ---------- Seat map & session times ---------- */

export interface Seat {
  number: number;
  zoneId: ZoneId;
  /** Already taken when the page loads (placeholder data). */
  booked: boolean;
}

/** How many PCs each zone has; seats are numbered in this order. */
export const ZONE_SEAT_COUNT: Record<ZoneId, number> = { basic: 12, premium: 8, vip: 4 };

const INITIALLY_BOOKED = new Set([3, 7, 8, 15, 18, 22]);

export const SEATS: Seat[] = ZONES.flatMap((zone) =>
  Array.from({ length: ZONE_SEAT_COUNT[zone.id] }, () => zone.id),
).map((zoneId, i) => ({ number: i + 1, zoneId, booked: INITIALLY_BOOKED.has(i + 1) }));

export const MIN_SESSION_HOURS = 1;
export const MAX_SESSION_HOURS = 8;
export const SESSION_STEP_HOURS = 0.5;

/** Allowed session lengths: 1 to 8 hours in 30 minute steps. */
export const SESSION_DURATIONS: number[] = Array.from(
  { length: (MAX_SESSION_HOURS - MIN_SESSION_HOURS) / SESSION_STEP_HOURS + 1 },
  (_, i) => MIN_SESSION_HOURS + i * SESSION_STEP_HOURS,
);

const DAY_MINUTES = 24 * 60;

/** End of a session as minutes after midnight, plus whether it runs into the next day. */
export function sessionEnd(startMinutes: number, hours: number): { minutes: number; nextDay: boolean } {
  const end = startMinutes + Math.round(hours * 60);
  return { minutes: end % DAY_MINUTES, nextDay: end >= DAY_MINUTES };
}

/** Minutes after midnight -> "6:30 PM". */
export function formatTime(minutes: number): string {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${h24 % 12 || 12}:${String(m).padStart(2, "0")} ${h24 >= 12 ? "PM" : "AM"}`;
}

/** 2.5 -> "2 h 30 min". */
export function formatDuration(hours: number): string {
  const whole = Math.floor(hours);
  return hours % 1 ? `${whole} h 30 min` : `${whole} h`;
}

/* ---------- Food & drinks menu (placeholder items and prices) ---------- */

export type MenuIcon =
  | "energy" | "soda" | "coffee" | "water"
  | "chips" | "sandwich" | "pizza" | "noodles"
  | "gamer" | "duo" | "night";

export interface MenuItem {
  name: string;
  price: number;
  icon: MenuIcon;
  /** What's inside, for combos. */
  note?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export const MENU: MenuCategory[] = [
  {
    id: "drinks",
    name: "Drinks",
    items: [
      { name: "Energy drink", price: 3, icon: "energy" },
      { name: "Soda", price: 2, icon: "soda" },
      { name: "Iced coffee", price: 3.5, icon: "coffee" },
      { name: "Water", price: 1.5, icon: "water" },
    ],
  },
  {
    id: "snacks",
    name: "Snacks",
    items: [
      { name: "Chips", price: 2.5, icon: "chips" },
      { name: "Toasted sandwich", price: 5, icon: "sandwich" },
      { name: "Pizza slice", price: 4, icon: "pizza" },
      { name: "Cup noodles", price: 4.5, icon: "noodles" },
    ],
  },
  {
    id: "combos",
    name: "Combos",
    items: [
      { name: "Gamer Set", price: 5, icon: "gamer", note: "Energy drink + chips" },
      { name: "Pizza Break", price: 5.5, icon: "duo", note: "Soda + pizza slice" },
      { name: "Night Owl", price: 7.5, icon: "night", note: "Iced coffee + cup noodles" },
    ],
  },
];
