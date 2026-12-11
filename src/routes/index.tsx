import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Mail, MapPin, Menu as MenuIcon, Phone, X } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";

import galleryCity from "@/assets/gallery-city.jpg";
import galleryController from "@/assets/gallery-controller.jpg";
import galleryGamer from "@/assets/gallery-gamer.jpg";
import galleryKeyboard from "@/assets/gallery-keyboard.jpg";
import galleryRig from "@/assets/gallery-rig.jpg";
import gallerySquad from "@/assets/gallery-squad.jpg";
import heroArt from "@/assets/hero-neon.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { installAnchorScroll } from "@/lib/anchor-scroll";
import { PACKAGES, ZONES, formatPrice, packagePrice, visitPrice, type ZoneId } from "@/lib/club";
import { cn } from "@/lib/utils";

const TITLE = "Pixel Arena — 24/7 Gaming Computer Club";
const DESCRIPTION =
  "Level up your night at Pixel Arena. Open 24/7 with Basic, Premium and VIP gaming PCs from $2 an hour. Book a seat online.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#pcs", label: "PCs" },
  { href: "#prices", label: "Prices" },
  { href: "#book", label: "Book a Seat" },
  { href: "#menu", label: "Menu" },
  { href: "#hours", label: "Hours" },
  { href: "#contact", label: "Contact" },
];

const GALLERY = [
  { src: galleryGamer, alt: "Illustrated gamer in a glowing headset lit by a monitor" },
  { src: galleryKeyboard, alt: "Close-up of a keyboard glowing purple and cyan" },
  { src: galleryCity, alt: "Neon cyberpunk city street at night" },
  { src: galleryController, alt: "Abstract game controller drawn in neon lines" },
  { src: gallerySquad, alt: "Two gamers playing side by side in a dark club" },
  { src: galleryRig, alt: "Gaming PC tower with glowing cooling loops" },
];

const MENU = [
  {
    title: "Drinks",
    items: [
      { name: "Energy drink", price: 3 },
      { name: "Iced coffee", price: 3.5 },
      { name: "Soda / sparkling water", price: 2 },
      { name: "Bubble tea", price: 4.5 },
    ],
  },
  {
    title: "Snacks",
    items: [
      { name: "Loaded nachos", price: 6 },
      { name: "Chips & dip", price: 3 },
      { name: "Popcorn bucket", price: 3.5 },
      { name: "Chocolate bar", price: 1.5 },
    ],
  },
  {
    title: "Hot food",
    items: [
      { name: "Pizza slice", price: 4 },
      { name: "Chicken bites", price: 6.5 },
      { name: "Cheese toastie", price: 5 },
      { name: "Ramen cup", price: 4.5 },
    ],
  },
];

const HOUR_OPTIONS = [1, 2, 3, 4, 5, 8];

function Index() {
  useEffect(() => installAnchorScroll(), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <Gallery />
        <Pcs />
        <Prices />
        <Booking />
        <FoodMenu />
        <Hours />
        <Contact />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Pixel Arena. Open 24/7.
      </footer>
    </div>
  );
}

function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2 font-display text-base font-bold tracking-tight">
      <span className="grid size-7 grid-cols-2 gap-0.5" aria-hidden>
        <span className="rounded-[2px] bg-primary" />
        <span className="rounded-[2px] bg-neon" />
        <span className="rounded-[2px] bg-neon" />
        <span className="rounded-[2px] bg-primary" />
      </span>
      PIXEL <span className="text-neon">ARENA</span>
    </a>
  );
}

function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-neon"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="neon" size="sm" className="hidden lg:inline-flex">
          <a href="#book">Book</a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <MenuIcon />}
        </Button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 lg:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-3 font-display text-sm font-medium uppercase tracking-wider text-foreground hover:bg-accent hover:text-neon"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <img
        src={heroArt}
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover"
        width={1792}
        height={1008}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/75 to-background/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6">
        <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-neon/50 bg-background/60 px-3 py-1 text-xs font-bold uppercase tracking-widest text-neon glow-cyan">
          <span className="size-2 animate-pulse rounded-full bg-neon" /> Open now · 24/7
        </p>
        <h1 className="max-w-3xl font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-glow sm:text-7xl lg:text-8xl">
          Level up <span className="text-gradient-neon">your night</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg font-medium text-foreground/85 sm:text-xl">
          Open 24/7. Top PCs. Zero lag.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button asChild variant="neon" size="xl">
            <a href="#book">Book a Seat</a>
          </Button>
          <Button asChild variant="neonOutline" size="xl">
            <a href="#pcs">See the PCs</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-neon">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight sm:text-5xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <Section eyebrow="Gallery" title="Inside the arena">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {GALLERY.map((img) => (
          <div
            key={img.src}
            className="group overflow-hidden rounded-xl border border-border transition-all duration-300 hover:glow-cyan"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              width={1472}
              height={1104}
              className="aspect-[4/3] size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}

function Pcs() {
  return (
    <Section id="pcs" eyebrow="PCs" title="Pick your zone" className="bg-grid">
      <div className="grid gap-6 lg:grid-cols-3">
        {ZONES.map((zone) => {
          const vip = zone.id === "vip";
          const premium = zone.id === "premium";
          return (
            <article
              key={zone.id}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-card p-6 sm:p-7",
                vip ? "glow-purple" : premium ? "glow-cyan" : "border-border",
              )}
            >
              {vip && (
                <span className="absolute -top-3 right-6 rounded-full bg-gradient-neon px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-neon-foreground">
                  Top tier
                </span>
              )}
              <h3 className="font-display text-2xl font-bold uppercase">{zone.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{zone.tagline}</p>
              <p className="mt-5 font-display text-4xl font-black">
                <span className={vip ? "text-primary" : "text-neon"}>{formatPrice(zone.hourly)}</span>
                <span className="ml-1 font-sans text-sm font-medium text-muted-foreground">/ hour</span>
              </p>
              <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
                {zone.specs.map((spec) => (
                  <div key={spec.label} className="flex gap-4 py-2.5">
                    <dt className="w-20 shrink-0 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {spec.label}
                    </dt>
                    <dd className="font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 space-y-2 text-sm">
                {zone.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <Check className="size-4 text-neon" /> {perk}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                <Button asChild variant={vip ? "neon" : "neonOutline"} className="h-11 w-full">
                  <a href="#book">Book {zone.name}</a>
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Prices() {
  return (
    <Section id="prices" eyebrow="Prices" title="Simple rates">
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border font-display text-xs uppercase tracking-wider">
              <th scope="col" className="p-3 font-medium text-muted-foreground sm:p-5">
                Plan
              </th>
              {ZONES.map((zone) => (
                <th
                  key={zone.id}
                  scope="col"
                  className={cn("p-3 text-right text-[10px] font-bold sm:p-5 sm:text-xs", zone.id === "vip" ? "text-primary" : "text-neon")}
                >
                  {zone.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <tr>
              <th scope="row" className="p-3 font-semibold sm:p-5">
                Per hour
                <span className="block text-xs font-normal text-muted-foreground">Pay as you play</span>
              </th>
              {ZONES.map((zone) => (
                <td key={zone.id} className="p-3 text-right font-display text-sm font-bold sm:p-5 sm:text-lg">
                  {formatPrice(zone.hourly)}
                </td>
              ))}
            </tr>
            {PACKAGES.map((pkg) => (
              <tr key={pkg.id}>
                <th scope="row" className="p-3 font-semibold sm:p-5">
                  <span className="flex flex-wrap items-center gap-2">
                    {pkg.name}
                    <span className="rounded-full border border-neon/50 px-2 py-0.5 text-[11px] font-bold text-neon">
                      −{Math.round(pkg.discount * 100)}%
                    </span>
                  </span>
                  <span className="block text-xs font-normal text-muted-foreground">{pkg.note}</span>
                </th>
                {ZONES.map((zone) => (
                  <td key={zone.id} className="p-3 text-right sm:p-5">
                    <span className="font-display text-sm font-bold sm:text-lg">
                      {formatPrice(packagePrice(zone, pkg))}
                    </span>
                    <span className="block text-xs text-muted-foreground line-through">
                      {formatPrice(zone.hourly * pkg.hours)}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

const fieldClass =
  "h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-shadow focus-visible:glow-cyan";

function Booking() {
  const [zoneId, setZoneId] = useState<ZoneId>("premium");
  const [hours, setHours] = useState(3);
  const [sent, setSent] = useState<{ name: string; date: string; time: string } | null>(null);

  const zone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0];
  const total = zone ? visitPrice(zone, hours) : 0;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent({
      name: String(data.get("name") ?? ""),
      date: String(data.get("date") ?? ""),
      time: String(data.get("time") ?? ""),
    });
  }

  return (
    <Section id="book" eyebrow="Book a Seat" title="Lock in your spot" className="bg-grid">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        {sent ? (
          <div className="flex flex-col items-start justify-center rounded-2xl border bg-card p-8 glow-cyan">
            <span className="grid size-12 place-items-center rounded-full bg-neon text-neon-foreground">
              <Check className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-bold uppercase">Seat requested</h3>
            <p className="mt-2 text-muted-foreground">
              Thanks, {sent.name}. {zone?.name} zone, {hours} {hours === 1 ? "hour" : "hours"} on{" "}
              {sent.date} at {sent.time} — {formatPrice(total)} to pay at the desk.
            </p>
            <Button variant="neonOutline" className="mt-6 h-11" onClick={() => setSent(null)}>
              Book another
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
            <div className="grid gap-2">
              <Label htmlFor="book-name">Name</Label>
              <Input id="book-name" name="name" required maxLength={80} placeholder="Player One" className={fieldClass} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="book-phone">Phone</Label>
              <Input id="book-phone" name="phone" type="tel" required maxLength={30} placeholder="+1 555 010 2424" className={fieldClass} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="book-zone">Zone</Label>
              <select id="book-zone" value={zoneId} onChange={(e) => setZoneId(e.target.value as ZoneId)} className={fieldClass}>
                {ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} — {formatPrice(z.hourly)}/hour
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="book-hours">How long</Label>
              <select id="book-hours" value={hours} onChange={(e) => setHours(Number(e.target.value))} className={fieldClass}>
                {HOUR_OPTIONS.map((h) => (
                  <option key={h} value={h}>
                    {h === 8 ? "All-night (8 hours)" : `${h} ${h === 1 ? "hour" : "hours"}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="book-date">Date</Label>
              <Input id="book-date" name="date" type="date" required className={fieldClass} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="book-time">Start time</Label>
              <Input id="book-time" name="time" type="time" required className={fieldClass} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 sm:col-span-2">
              <p className="text-sm text-muted-foreground">
                Estimated total
                <span className="ml-3 font-display text-2xl font-bold text-neon">{formatPrice(total)}</span>
              </p>
              <Button type="submit" variant="neon" size="xl">
                Book a Seat
              </Button>
            </div>
          </form>
        )}
        <ul className="grid content-start gap-4 text-sm">
          {[
            ["No deposit", "Pay at the desk when you arrive."],
            ["Seat held 15 minutes", "Running late? Call us and we'll keep it."],
            ["Packages applied automatically", "3, 5 and 8 hour visits get the deal price."],
          ].map(([title, text]) => (
            <li key={title} className="rounded-xl border border-border bg-card/70 p-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide">{title}</p>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function FoodMenu() {
  return (
    <Section id="menu" eyebrow="Menu" title="Fuel up">
      <div className="grid gap-6 md:grid-cols-3">
        {MENU.map((group) => (
          <div key={group.title} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-lg font-bold uppercase text-neon">{group.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-baseline gap-3">
                  <span className="font-medium">{item.name}</span>
                  <span className="flex-1 border-b border-dashed border-border" aria-hidden />
                  <span className="font-display font-bold">{formatPrice(item.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Hours() {
  return (
    <Section id="hours" eyebrow="Hours" title="We never close" className="bg-grid">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col items-center justify-center rounded-2xl border bg-card p-10 text-center glow-purple">
          <Clock className="size-8 text-neon" />
          <p className="mt-4 font-display text-7xl font-black text-gradient-neon sm:text-8xl">24/7</p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Every day, all year
          </p>
        </div>
        <dl className="divide-y divide-border rounded-2xl border border-border bg-card px-6 text-sm">
          {[
            ["Gaming floor", "Monday – Sunday, 24 hours"],
            ["All-night package", "11:00 pm – 7:00 am"],
            ["Hot food kitchen", "10:00 am – 2:00 am"],
            ["Drinks & snacks", "Always available"],
            ["Staff on site", "Around the clock"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-wrap items-center justify-between gap-2 py-4">
              <dt className="font-semibold">{label}</dt>
              <dd className="text-muted-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Contact() {
  const items = [
    { icon: MapPin, label: "Address", value: "42 Neon Street, Downtown", href: undefined },
    { icon: Phone, label: "Phone", value: "+1 (555) 010-2424", href: "tel:+15550102424" },
    { icon: Mail, label: "Email", value: "hello@pixelarena.example", href: "mailto:hello@pixelarena.example" },
  ];
  return (
    <Section id="contact" eyebrow="Contact" title="Find us">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-6 transition-all hover:glow-cyan">
            <Icon className="size-6 text-neon" />
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
            {href ? (
              <a href={href} className="mt-1 block break-words text-lg font-semibold hover:text-neon">
                {value}
              </a>
            ) : (
              <p className="mt-1 text-lg font-semibold">{value}</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
