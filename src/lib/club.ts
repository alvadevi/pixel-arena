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
