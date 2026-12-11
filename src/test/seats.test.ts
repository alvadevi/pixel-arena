import { describe, expect, it } from "vitest";

import { SEATS, SESSION_DURATIONS, ZONES, formatTime, sessionEnd, visitPrice } from "@/lib/club";

const count = (zoneId: string) => SEATS.filter((s) => s.zoneId === zoneId).length;
const zone = (id: string) => {
  const z = ZONES.find((x) => x.id === id);
  if (!z) throw new Error(`missing zone ${id}`);
  return z;
};

describe("Pixel Arena seat map", () => {
  it("has 24 PCs: 12 Basic, 8 Premium, 4 VIP", () => {
    expect(SEATS).toHaveLength(24);
    expect(count("basic")).toBe(12);
    expect(count("premium")).toBe(8);
    expect(count("vip")).toBe(4);
    expect(new Set(SEATS.map((s) => s.number)).size).toBe(24);
  });

  it("starts with a few seats booked, but most free", () => {
    const booked = SEATS.filter((s) => s.booked).length;
    expect(booked).toBeGreaterThanOrEqual(3);
    expect(booked).toBeLessThan(12);
  });

  it("offers sessions from 1 to 8 hours in 30 minute steps", () => {
    expect(SESSION_DURATIONS[0]).toBe(1);
    expect(SESSION_DURATIONS.at(-1)).toBe(8);
    expect(SESSION_DURATIONS).toHaveLength(15);
    expect(SESSION_DURATIONS[1]).toBe(1.5);
  });

  it("works out the end time, including past midnight", () => {
    expect(formatTime(sessionEnd(18 * 60 + 30, 2.5).minutes)).toBe("9:00 PM");
    expect(sessionEnd(23 * 60, 8)).toEqual({ minutes: 7 * 60, nextDay: true });
  });

  it("totals hourly rate x time, with package prices at 3, 5 and 8 hours", () => {
    expect(visitPrice(zone("premium"), 2.5)).toBe(8.75);
    expect(visitPrice(zone("vip"), 1.5)).toBe(7.5);
    expect(visitPrice(zone("basic"), 3)).toBe(5.4);
  });
});
