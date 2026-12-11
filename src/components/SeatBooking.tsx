import { Check, Minus, Plus, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  MAX_SESSION_HOURS,
  MIN_SESSION_HOURS,
  SEATS,
  SESSION_STEP_HOURS,
  ZONES,
  formatDuration,
  formatPrice,
  formatTime,
  sessionEnd,
  visitPrice,
  type Seat,
  type Zone,
  type ZoneId,
} from "@/lib/club";
import { cn } from "@/lib/utils";

const zoneOf = (id: ZoneId): Zone | undefined => ZONES.find((z) => z.id === id);
const seatsIn = (id: ZoneId) => SEATS.filter((s) => s.zoneId === id);

interface Confirmation {
  seat: number;
  zone: string;
  name: string;
  start: string;
  end: string;
  total: string;
}

export function SeatBooking() {
  const [booked, setBooked] = useState<Set<number>>(
    () => new Set(SEATS.filter((s) => s.booked).map((s) => s.number)),
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [start, setStart] = useState(18 * 60);
  const [hours, setHours] = useState(2);
  const [done, setDone] = useState<Confirmation | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const seat = SEATS.find((s) => s.number === selected);
  const zone = seat ? zoneOf(seat.zoneId) : undefined;
  const end = sessionEnd(start, hours);
  const total = zone ? visitPrice(zone, hours) : 0;

  function pick(n: number) {
    setDone(null);
    setSelected((cur) => (cur === n ? null : n));
    // On narrow screens the panel sits under the map: bring it into view.
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() =>
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!seat || !zone) return;
    const data = new FormData(event.currentTarget);
    setBooked((prev) => new Set(prev).add(seat.number));
    setDone({
      seat: seat.number,
      zone: zone.name,
      name: String(data.get("name") ?? "").trim(),
      start: formatTime(start),
      end: formatTime(end.minutes) + (end.nextDay ? " (next day)" : ""),
      total: formatPrice(total),
    });
    setSelected(null);
  }

  const renderSeat = (s: Seat) => {
    const isBooked = booked.has(s.number);
    const isSelected = selected === s.number;
    const zoneName = zoneOf(s.zoneId)?.name ?? "";
    return (
      <button
        key={s.number}
        type="button"
        disabled={isBooked}
        aria-pressed={isSelected}
        aria-label={`Seat ${s.number}, ${zoneName}, ${isBooked ? "booked" : isSelected ? "selected" : "free"}`}
        onClick={() => pick(s.number)}
        className={cn(
          "grid size-11 place-items-center rounded-lg border-2 font-display text-sm font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-12",
          isBooked
            ? "cursor-not-allowed border-destructive/60 bg-destructive/20 text-destructive"
            : isSelected
              ? "scale-110 bg-neon text-neon-foreground glow-cyan"
              : "border-success/60 bg-success/15 text-success hover:scale-105 hover:bg-success/30",
        )}
      >
        {s.number}
      </button>
    );
  };

  const zoneLabel = (id: ZoneId, vip = false) => {
    const z = zoneOf(id);
    if (!z) return null;
    return (
      <p className="mb-3 flex items-baseline justify-between gap-3 font-display text-xs font-bold uppercase tracking-widest">
        <span className={vip ? "text-primary" : "text-neon"}>{z.name}</span>
        <span className="font-sans font-medium normal-case tracking-normal text-muted-foreground">
          {formatPrice(z.hourly)}/h
        </span>
      </p>
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
      {/* Seat map */}
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground" aria-label="Legend">
          <li className="flex items-center gap-2">
            <span className="size-4 rounded border-2 border-success/60 bg-success/15" aria-hidden /> Free
          </li>
          <li className="flex items-center gap-2">
            <span className="size-4 rounded border-2 border-destructive/60 bg-destructive/20" aria-hidden /> Booked
          </li>
          <li className="flex items-center gap-2">
            <span className="size-4 rounded bg-neon glow-cyan" aria-hidden /> Selected
          </li>
        </ul>

        <div className="mt-5 rounded-md border border-border bg-background/60 py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
          Entrance · Front desk
        </div>

        <div className="mt-6 flex flex-col items-center gap-6">
          <div>
            {zoneLabel("basic")}
            <div className="grid grid-cols-6 gap-2">{seatsIn("basic").map(renderSeat)}</div>
          </div>
          <div className="flex w-full flex-wrap items-end justify-center gap-x-8 gap-y-6">
            <div>
              {zoneLabel("premium")}
              <div className="grid grid-cols-4 gap-2">{seatsIn("premium").map(renderSeat)}</div>
            </div>
            <div className="rounded-xl border-2 bg-background/50 p-4 glow-purple">
              {zoneLabel("vip", true)}
              <div className="grid grid-cols-2 gap-2">{seatsIn("vip").map(renderSeat)}</div>
              <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Private booths
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Booking panel */}
      <div ref={panelRef} className="scroll-mt-20" aria-live="polite">
        {done ? (
          <div className="rounded-2xl border bg-card p-6 glow-cyan sm:p-8">
            <span className="grid size-12 place-items-center rounded-full bg-neon text-neon-foreground">
              <Check className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-bold uppercase">Seat {done.seat} booked</h3>
            <p className="mt-2 text-muted-foreground">
              Thanks, {done.name}. {done.zone} zone, {done.start} – {done.end}. {done.total} to pay at the desk.
            </p>
            <Button variant="neonOutline" className="mt-6 h-11" onClick={() => setDone(null)}>
              Book another seat
            </Button>
          </div>
        ) : seat && zone ? (
          <form onSubmit={onSubmit} className="rounded-2xl border bg-card p-5 glow-cyan sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {zone.name} zone
                </p>
                <h3 className="font-display text-3xl font-black uppercase">
                  Seat <span className="text-neon">{seat.number}</span>
                </h3>
              </div>
              <div className="flex items-start gap-2">
                <p className="text-right font-display text-2xl font-black text-neon">
                  {formatPrice(zone.hourly)}
                  <span className="block font-sans text-xs font-medium text-muted-foreground">per hour</span>
                </p>
                <Button type="button" variant="ghost" size="icon" aria-label="Close" onClick={() => setSelected(null)}>
                  <X />
                </Button>
              </div>
            </div>

            <dl className="mt-5 grid gap-x-6 gap-y-2 border-y border-border py-4 text-sm sm:grid-cols-2">
              {zone.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {spec.label}
                  </dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <StartDial value={start} onChange={setStart} />
              <DurationTimer value={hours} onChange={setHours} />
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-border bg-background/60 p-4 text-center">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Start</dt>
                <dd className="mt-1 font-display text-sm font-bold sm:text-base">{formatTime(start)}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">End</dt>
                <dd className="mt-1 font-display text-sm font-bold sm:text-base">
                  {formatTime(end.minutes)}
                  {end.nextDay && <span className="block text-[10px] font-medium text-muted-foreground">next day</span>}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Total</dt>
                <dd className="mt-1 font-display text-lg font-black text-neon sm:text-xl">{formatPrice(total)}</dd>
              </div>
            </dl>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="book-name">Name</Label>
                <Input id="book-name" name="name" required maxLength={80} placeholder="Player One" className="h-11" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="book-phone">Phone</Label>
                <Input
                  id="book-phone"
                  name="phone"
                  type="tel"
                  required
                  minLength={6}
                  maxLength={30}
                  pattern={String.raw`[0-9+\(\) .\-]{6,30}`}
                  title="Phone number"
                  placeholder="+1 555 010 2424"
                  className="h-11"
                />
              </div>
            </div>
            <Button type="submit" variant="neon" size="xl" className="mt-6 w-full">
              Book now
            </Button>
          </form>
        ) : (
          <div className="grid min-h-64 place-items-center rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center">
            <div>
              <p className="font-display text-xl font-bold uppercase">Pick a seat</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Tap any green seat on the map to see its PC, choose your time and book.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTE_STEPS = [0, 15, 30, 45];

/** Clock-face start time picker: tap an hour on the dial, then minutes and AM/PM. */
function StartDial({ value, onChange }: { value: number; onChange: (minutes: number) => void }) {
  const h24 = Math.floor(value / 60);
  const minute = value % 60;
  const pm = h24 >= 12;
  const h12 = h24 % 12 || 12;
  const set = (hour12: number, min: number, isPm: boolean) =>
    onChange(((hour12 % 12) + (isPm ? 12 : 0)) * 60 + min);

  return (
    <fieldset className="flex flex-col items-center">
      <legend className="mb-3 w-full text-center text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        Start time
      </legend>
      <div className="relative size-52 rounded-full border-2 bg-background/60 glow-purple">
        {HOURS_12.map((h, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const active = h === h12;
          return (
            <button
              key={h}
              type="button"
              aria-label={`${h} o'clock`}
              aria-pressed={active}
              onClick={() => set(h, minute, pm)}
              style={{
                left: `${(50 + 40 * Math.cos(angle)).toFixed(2)}%`,
                top: `${(50 + 40 * Math.sin(angle)).toFixed(2)}%`,
              }}
              className={cn(
                "absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "scale-110 bg-neon text-neon-foreground glow-cyan"
                  : "text-muted-foreground hover:bg-accent hover:text-neon",
              )}
            >
              {h}
            </button>
          );
        })}
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="pointer-events-auto text-center">
            <p className="font-display text-2xl font-black tabular-nums text-glow">
              {h12}:{String(minute).padStart(2, "0")}
            </p>
            <div className="mt-1 inline-flex overflow-hidden rounded-full border border-border text-[11px] font-bold">
              {(["AM", "PM"] as const).map((label) => {
                const on = (label === "PM") === pm;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={on}
                    onClick={() => set(h12, minute, label === "PM")}
                    className={cn("px-2.5 py-1 transition-colors", on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-neon")}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex gap-1.5" role="group" aria-label="Minutes">
        {MINUTE_STEPS.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={m === minute}
            onClick={() => set(h12, m, pm)}
            className={cn(
              "rounded-md border px-2.5 py-1.5 font-display text-xs font-bold tabular-nums transition-all",
              m === minute ? "bg-neon text-neon-foreground glow-cyan" : "border-border text-muted-foreground hover:text-neon",
            )}
          >
            :{String(m).padStart(2, "0")}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Timer-style duration picker: 1 to 8 hours in 30 minute steps. */
function DurationTimer({ value, onChange }: { value: number; onChange: (hours: number) => void }) {
  const clamp = (h: number) => Math.min(MAX_SESSION_HOURS, Math.max(MIN_SESSION_HOURS, h));
  return (
    <fieldset className="flex flex-col items-center">
      <legend className="mb-3 w-full text-center text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        Duration
      </legend>
      <div className="flex w-full flex-1 flex-col items-center justify-center rounded-2xl border-2 bg-background/60 px-4 py-6 glow-purple">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="neonOutline"
            size="icon"
            className="rounded-full"
            aria-label="30 minutes less"
            disabled={value <= MIN_SESSION_HOURS}
            onClick={() => onChange(clamp(value - SESSION_STEP_HOURS))}
          >
            <Minus />
          </Button>
          <p className="w-24 text-center font-display text-4xl font-black tabular-nums text-glow" aria-live="polite">
            {Math.floor(value)}:{value % 1 ? "30" : "00"}
          </p>
          <Button
            type="button"
            variant="neonOutline"
            size="icon"
            className="rounded-full"
            aria-label="30 minutes more"
            disabled={value >= MAX_SESSION_HOURS}
            onClick={() => onChange(clamp(value + SESSION_STEP_HOURS))}
          >
            <Plus />
          </Button>
        </div>
        <p className="mt-1 text-xs font-semibold text-muted-foreground">{formatDuration(value)}</p>
        <Slider
          className="mt-6 w-full"
          aria-label="Duration in hours"
          min={MIN_SESSION_HOURS}
          max={MAX_SESSION_HOURS}
          step={SESSION_STEP_HOURS}
          value={[value]}
          onValueChange={(v) => onChange(clamp(v[0] ?? value))}
        />
        <div className="mt-2 flex w-full justify-between text-[10px] font-bold text-muted-foreground">
          <span>1 h</span>
          <span>8 h</span>
        </div>
      </div>
    </fieldset>
  );
}
