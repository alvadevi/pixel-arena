import { describe, expect, it } from "vitest";

import { MENU } from "@/lib/club";

describe("Pixel Arena menu", () => {
  it("is grouped into Drinks, Snacks and Combos", () => {
    expect(MENU.map((c) => c.name)).toEqual(["Drinks", "Snacks", "Combos"]);
  });

  it("gives every item a price, and every combo a drink + snack description", () => {
    for (const category of MENU) {
      expect(category.items.length).toBeGreaterThan(0);
      for (const item of category.items) expect(item.price).toBeGreaterThan(0);
    }
    const combos = MENU.find((c) => c.id === "combos")?.items ?? [];
    expect(combos.length).toBeGreaterThan(0);
    for (const combo of combos) expect(combo.note).toMatch(/\+/);
  });
});
