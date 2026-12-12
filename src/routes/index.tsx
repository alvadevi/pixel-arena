import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu as MenuIcon,
  Moon,
  Phone,
  Twitch,
  X,
  Youtube,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import galleryCity from "@/assets/gallery-city.jpg";
import galleryController from "@/assets/gallery-controller.jpg";
import galleryGamer from "@/assets/gallery-gamer.jpg";
import galleryKeyboard from "@/assets/gallery-keyboard.jpg";
import galleryRig from "@/assets/gallery-rig.jpg";
import gallerySquad from "@/assets/gallery-squad.jpg";
import decoGamers from "@/assets/deco-gamers.webp";
import decoHeadset from "@/assets/deco-headset.webp";
import decoSkyline from "@/assets/deco-skyline.webp";
import heroArt from "@/assets/hero-neon.jpg";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import { MenuTabs } from "@/components/MenuTabs";
import { SeatBooking } from "@/components/SeatBooking";
import { installAnchorScroll } from "@/lib/anchor-scroll";
import { installScrollReveal } from "@/lib/scroll-reveal";
import { PACKAGES, ZONES, formatPrice, packagePrice } from "@/lib/club";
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

const CONTACT = {
  address: "42 Neon Street, Downtown",
  phone: "+1 (555) 010-2424",
  phoneHref: "tel:+15550102424",
  email: "hello@pixelarena.example",
};

const SOCIALS = [
  { label: "Instagram", icon: Instagram, href: "https://instagram.com" },
  { label: "Facebook", icon: Facebook, href: "https://facebook.com" },
  { label: "YouTube", icon: Youtube, href: "https://youtube.com" },
  { label: "Twitch", icon: Twitch, href: "https://twitch.tv" },
];

function Index() {
  useEffect(() => installAnchorScroll(), []);
  useEffect(() => installScrollReveal(), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <Gallery />
        <ArtDivider src={decoSkyline} width={1600} height={580} />
        <Pcs />
        <Prices />
        <ArtDivider src={decoGamers} width={1600} height={375} />
        <Booking />
        <FoodMenu />
        <ArtDivider src={decoSkyline} width={1600} height={580} flip />
        <Hours />
        <Contact />
      </main>
      <SiteFooter />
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
      <div
        aria-hidden
        className="float-slow pointer-events-none absolute right-2 top-1/2 -z-10 -mt-36 hidden w-72 mix-blend-screen lg:block xl:right-[6%] xl:-mt-52 xl:w-[26rem]"
      >
        <img
          src={decoHeadset}
          alt=""
          width={640}
          height={640}
          className="size-full opacity-90"
        />
      </div>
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
      <div data-reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-neon">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight sm:text-5xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** Decorative illustration band between sections. Fixed height, so it never shifts the layout. */
function ArtDivider({
  src,
  width,
  height,
  flip,
}: {
  src: string;
  width: number;
  height: number;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden
      className="art-haze pointer-events-none relative h-32 overflow-hidden border-b border-neon/30 sm:h-48 lg:h-60"
    >
      <div data-reveal className="art-fade mx-auto h-full max-w-6xl">
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          width={width}
          height={height}
          className={cn(
            "art-drift size-full object-cover object-bottom opacity-80 mix-blend-screen",
            flip && "-scale-x-100",
          )}
        />
      </div>
    </div>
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

function Booking() {
  return (
    <Section id="book" eyebrow="Book a Seat" title="Pick your seat" className="bg-grid">
      <SeatBooking />
      <ul className="mt-8 grid gap-4 text-sm md:grid-cols-3">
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
    </Section>
  );
}

function FoodMenu() {
  return (
    <Section id="menu" eyebrow="Menu" title="Fuel up">
      <MenuTabs />
    </Section>
  );
}

function Hours() {
  const night = PACKAGES.find((p) => p.id === "night");
  const cheapest = ZONES[0];
  return (
    <Section id="hours" eyebrow="Hours" title="We never close" className="bg-grid">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col items-center justify-center rounded-2xl border bg-card p-10 text-center glow-purple">
          <p className="inline-flex items-center gap-2 rounded-full bg-neon px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-neon-foreground glow-cyan">
            <span className="size-2 animate-pulse rounded-full bg-neon-foreground" /> Open now
          </p>
          <p className="mt-5 font-display text-7xl font-black text-gradient-neon sm:text-8xl">24/7</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            <Clock className="size-4 text-neon" /> Every day, all year
          </p>
        </div>
        <div className="grid content-start gap-4">
          <dl className="divide-y divide-border rounded-2xl border border-border bg-card px-6 text-sm">
            {[
              ["Gaming floor", "Monday – Sunday, 24 hours"],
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
          {night && cheapest && (
            <p className="flex items-start gap-3 rounded-2xl border border-primary/50 bg-card/70 p-5 text-sm text-muted-foreground">
              <Moon className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>
                <span className="font-semibold text-foreground">Night rates:</span> play {night.hours} hours
                between 11:00 pm and 7:00 am with the {night.name} package and save{" "}
                {Math.round(night.discount * 100)}% — from {formatPrice(packagePrice(cheapest, night))}.
              </span>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const items = [
    { icon: MapPin, label: "Address", value: CONTACT.address, href: undefined },
    { icon: Phone, label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ];
  return (
    <Section id="contact" eyebrow="Contact" title="Find us">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="grid content-start gap-4">
          {items.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:glow-cyan">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border bg-background text-neon glow-purple">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
                {href ? (
                  <a href={href} className="block break-words font-semibold hover:text-neon">
                    {value}
                  </a>
                ) : (
                  <p className="font-semibold">{value}</p>
                )}
              </div>
            </div>
          ))}
          <SocialLinks className="pt-2" />
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}

function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-3", className)} aria-label="Social media">
      {SOCIALS.map(({ label, icon: Icon, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="grid size-11 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:text-neon hover:glow-cyan"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Open 24/7. Top PCs. Zero lag. Your seat is waiting.
          </p>
          <SocialLinks className="mt-5" />
        </div>
        <nav aria-label="Footer">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-neon">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted-foreground transition-colors hover:text-neon">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-neon">Visit</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>{CONTACT.address}</li>
            <li>
              <a href={CONTACT.phoneHref} className="hover:text-neon">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="break-words hover:text-neon">
                {CONTACT.email}
              </a>
            </li>
            <li className="font-semibold text-foreground">Open 24/7</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Pixel Arena. All rights reserved.
      </div>
    </footer>
  );
}
