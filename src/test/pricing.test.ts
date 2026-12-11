import { describe, expect, it } from "vitest";

import { PACKAGES, ZONES, packagePrice } from "@/lib/club";

const rate = (id: string) => ZONES.find((z) => z.id === id)?.hourly;

describe("Pixel Arena pricing", () => {
  it("charges $2 / $3.50 / $5 per hour for Basic / Premium / VIP", () => {
    expect(rate("basic")).toBe(2);
    expect(rate("premium")).toBe(3.5);
    expect(rate("vip")).toBe(5);
  });

  it("offers 3 hour, 5 hour and 8 hour all-night packages", () => {
    expect(PACKAGES.map((p) => p.hours)).toEqual([3, 5, 8]);
  });

  it("makes every package cheaper than paying by the hour", () => {
    for (const zone of ZONES) {
      for (const pkg of PACKAGES) {
        expect(packagePrice(zone, pkg)).toBeLessThan(zone.hourly * pkg.hours);
      }
    }
  });
});
